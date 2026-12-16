'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Search,
  Users,
  Map as MapIcon,
  Shield,
  Trophy,
  Swords,
  Briefcase,
  Scale,
  HeartPulse,
  Wrench,
  Car,
  ArrowLeft,
  Ticket,
} from 'lucide-react';
import ApplyModal from '@/components/ApplyModal';
import { SectionHeading } from '@/components/ui';
import { faNum } from '@/lib/utils';

const DEPT_ICONS = { scale: Scale, shield: Shield, heart: HeartPulse, wrench: Wrench, car: Car };

const TABS = [
  { key: 'ads', href: '/recruitment', label: 'عضویت', icon: Users, active: true },
  { key: 'territories', href: '/territories', label: 'قلمرو', icon: MapIcon },
  { key: 'gangs', href: '/gangs', label: 'گروه‌ها', icon: Shield },
  { key: 'players', href: '/players', label: 'بازیکنان', icon: Trophy },
];

const TYPES = [
  { key: 'gang', label: 'گنگ', icon: Swords },
  { key: 'job', label: 'جاب', icon: Briefcase },
];

// stable reference so ApplyModal's reset effect doesn't re-run on every render
const NO_DEPARTMENTS = [];

function rgba(hex, alpha) {
  const h = (hex || '#75A7FF').replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  const n = parseInt(full, 16);
  if (Number.isNaN(n)) return `rgba(117, 167, 255, ${alpha})`;
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

export default function JoinAdsSection({ ads = [], user = null }) {
  const [term, setTerm] = useState('');
  const [type, setType] = useState('');
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    const needle = term.trim().toLowerCase();
    return ads.filter((ad) => {
      if (type && ad.type !== type) return false;
      if (!needle) return true;
      const haystack = [ad.title, ad.description, ad.gang_name, ad.department_name]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [ads, type, term]);

  const openTicket = (ad) => {
    setSelected(ad);
    setOpen(true);
  };

  return (
    <section className="relative border-y border-white/5 bg-white/[0.015] py-16 md:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(60%_100%_at_50%_0%,rgba(117,167,255,0.12),transparent_70%)]" />
      <div className="wrap relative">
        <SectionHeading
          center
          kicker={
            <>
              <Trophy size={12} /> برترین‌ها و عضویت‌گیری
            </>
          }
          title="آگهی‌های عضویت"
          desc="فرصت‌های عضویت در گنگ‌ها و جاب‌های مختلف شهر"
        />

        {/* tabs */}
        <div className="no-scrollbar mx-auto flex max-w-2xl gap-1.5 overflow-x-auto rounded-2xl border border-white/8 bg-white/[0.03] p-1.5 backdrop-blur">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            return (
              <Link
                key={tab.key}
                href={tab.href}
                className={`flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2.5 text-[12px] font-semibold transition-all ${
                  tab.active
                    ? 'bg-gradient-to-b from-cyan1/25 to-cyan1/5 text-cyan1 shadow-[inset_0_0_0_1px_rgba(117,167,255,0.4),0_10px_26px_-16px_rgba(117,167,255,0.9)]'
                    : 'text-muted hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon size={14} />
                {tab.label}
              </Link>
            );
          })}
        </div>

        {/* type filters */}
        <div className="mt-4 flex items-center justify-center gap-2.5">
          {TYPES.map((f) => {
            const Icon = f.icon;
            const isActive = type === f.key;
            return (
              <button
                key={f.key}
                type="button"
                aria-pressed={isActive}
                onClick={() => setType(isActive ? '' : f.key)}
                className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2 text-[12px] font-semibold transition-all ${
                  isActive
                    ? 'border-cyan1/45 bg-cyan1/12 text-cyan1 shadow-[0_10px_26px_-18px_rgba(117,167,255,0.9)]'
                    : 'border-white/10 bg-white/[0.03] text-muted hover:border-white/20 hover:text-white'
                }`}
              >
                <Icon size={14} />
                {f.label}
              </button>
            );
          })}
        </div>

        {/* search */}
        <div className="relative mx-auto mt-4 max-w-2xl">
          <Search
            size={16}
            className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-muted"
            aria-hidden
          />
          <input
            type="search"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="جستجو در گنگ‌ها و جاب‌ها..."
            aria-label="جستجو در آگهی‌های عضویت"
            className="field pr-10"
          />
        </div>

        {/* cards */}
        {filtered.length === 0 ? (
          <div className="glass mx-auto mt-8 max-w-xl p-8 text-center text-sm text-muted">
            آگهی‌ای با این جستجو پیدا نشد. عبارت دیگری را امتحان کن.
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-2 gap-3 md:mt-8 md:grid-cols-3 md:gap-4">
            {filtered.map((ad) => {
              const isGang = ad.type === 'gang';
              const color = (isGang ? ad.gang_color : ad.department_color) || '#75A7FF';
              const Icon = isGang ? Swords : DEPT_ICONS[ad.department_icon] || Shield;
              const title = (isGang ? ad.gang_name : ad.department_name) || ad.title;
              const subtitle = isGang
                ? ad.gang_tag
                  ? `Gang ${ad.gang_tag}`
                  : 'Gang Recruitment'
                : ad.department_name_en || 'Department';

              return (
                <article
                  key={ad.id}
                  className="glow-card flex flex-col p-4 text-center"
                  style={{
                    '--c': rgba(color, 0.55),
                    '--c-soft': rgba(color, 0.18),
                    '--c-glow': rgba(color, 0.5),
                  }}
                >
                  <span
                    className="mx-auto grid h-14 w-14 place-items-center rounded-2xl"
                    style={{
                      color,
                      background: rgba(color, 0.12),
                      border: `1px solid ${rgba(color, 0.38)}`,
                      boxShadow: `0 0 26px -8px ${rgba(color, 0.7)}, inset 0 0 20px -10px ${rgba(color, 0.8)}`,
                    }}
                  >
                    <Icon size={24} />
                  </span>

                  <h3 className="mt-3.5 text-[13px] font-extrabold leading-6 text-white">{title}</h3>
                  <p
                    className="mt-0.5 truncate text-[9.5px] font-semibold uppercase tracking-[0.14em]"
                    style={{ color: rgba(color, 0.85) }}
                  >
                    {subtitle}
                  </p>
                  <p className="mt-2 line-clamp-2 text-[11px] leading-6 text-muted">{ad.title}</p>

                  <div className="mt-3 flex items-center justify-center gap-2 text-[10px] text-muted">
                    <span className="inline-flex items-center gap-1">
                      <Users size={11} className="text-cyan1" />
                      {faNum(ad.filled)} / {faNum(ad.capacity)}
                    </span>
                    <span className="text-white/15">|</span>
                    <span>{isGang ? 'گنگ' : 'جاب'}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => openTicket(ad)}
                    className="mt-3.5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border py-2 text-[11px] font-semibold text-white transition-colors hover:bg-white/[0.06]"
                    style={{ borderColor: rgba(color, 0.4), background: rgba(color, 0.07) }}
                  >
                    <Ticket size={12} />
                    باز کردن تیکت
                  </button>
                </article>
              );
            })}
          </div>
        )}

        <div className="mt-8 flex justify-center">
          <Link href="/recruitment" className="btn btn-ghost btn-sm">
            همه آگهی‌ها <ArrowLeft size={14} />
          </Link>
        </div>
      </div>

      <ApplyModal
        open={open}
        onClose={() => setOpen(false)}
        ads={ads}
        departments={NO_DEPARTMENTS}
        defaultAdId={selected ? selected.id : null}
        user={user}
      />
    </section>
  );
}
