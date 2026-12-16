'use client';

import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, Trophy, Star, Clock, Coins, CalendarDays, X, Users } from 'lucide-react';
import { EmptyState } from '@/components/ui';
import { faNum, cn } from '@/lib/utils';

const SORTS = [
  { key: 'hours', label: 'ساعت بازی', icon: Clock },
  { key: 'level', label: 'سطح', icon: Star },
  { key: 'wealth', label: 'ثروت', icon: Coins },
  { key: 'events', label: 'ایونت‌ها', icon: CalendarDays },
];

const METRIC = {
  hours: { key: 'hours_played', label: 'ساعت بازی', suffix: ' ساعت' },
  level: { key: 'level', label: 'سطح', suffix: '' },
  wealth: { key: 'wealth', label: 'ثروت', suffix: ' $' },
  events: { key: 'events_joined', label: 'ایونت', suffix: ' ایونت' },
};

const PODIUM = [
  { rank: 1, color: '#F6D34D', orderClass: 'sm:order-2' },
  { rank: 2, color: '#929BAB', orderClass: 'sm:order-1' },
  { rank: 3, color: '#FF984D', orderClass: 'sm:order-3' },
];

export default function PlayersExplorer({
  rows = [],
  gangs = [],
  departments = [],
  search = '',
  sort = 'hours',
  gangId = '',
  departmentId = '',
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [term, setTerm] = useState(search);
  const debounceRef = useRef(null);

  const pushUrl = useCallback(
    (next) => {
      const params = new URLSearchParams();
      if (next.search) params.set('search', next.search);
      if (next.sort && next.sort !== 'hours') params.set('sort', next.sort);
      if (next.gangId) params.set('gang', next.gangId);
      if (next.departmentId) params.set('dept', next.departmentId);
      const qs = params.toString();
      startTransition(() => {
        router.replace(qs ? `/players?${qs}` : '/players', { scroll: false });
      });
    },
    [router]
  );

  // جست‌وجو با تاخیر کوتاه تا تعداد درخواست‌ها کم بماند
  useEffect(() => {
    if (term === search) return;
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      pushUrl({ search: term.trim(), sort, gangId, departmentId });
    }, 450);
    return () => clearTimeout(debounceRef.current);
  }, [term]); // eslint-disable-line react-hooks/exhaustive-deps

  const hasFilters = Boolean(search || sort !== 'hours' || gangId || departmentId);

  const metric = METRIC[sort] || METRIC.hours;

  const podium = useMemo(() => rows.slice(0, 3), [rows]);
  const rest = useMemo(() => rows.slice(3), [rows]);

  return (
    <div>
      {/* کنترل‌ها */}
      <div className="glass flex flex-col gap-3 p-3 md:flex-row md:items-center md:gap-4 md:p-4">
        <label className="relative flex-1">
          <span className="sr-only">جست‌وجوی بازیکن</span>
          <Search
            size={16}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            type="search"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="جست‌وجوی نام کاراکتر یا UID…"
            className="field pr-9"
          />
        </label>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:w-auto md:grid-cols-2">
          <label>
            <span className="sr-only">فیلتر گنگ</span>
            <select
              className="field md:min-w-[9rem]"
              value={gangId}
              onChange={(e) => pushUrl({ search, sort, gangId: e.target.value, departmentId })}
            >
              <option value="">همه گنگ‌ها</option>
              {gangs.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span className="sr-only">فیلتر ارگان</span>
            <select
              className="field md:min-w-[9rem]"
              value={departmentId}
              onChange={(e) => pushUrl({ search, sort, gangId, departmentId: e.target.value })}
            >
              <option value="">همه ارگان‌ها</option>
              {departments.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name_fa}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {/* چیپ‌های مرتب‌سازی */}
      <div className="no-scrollbar -mx-1 mt-3 flex gap-2 overflow-x-auto px-1 pb-1">
        {SORTS.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            aria-pressed={sort === key}
            onClick={() => pushUrl({ search, sort: key, gangId, departmentId })}
            className={cn(
              'inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-2 text-[12px] font-semibold transition-all',
              sort === key
                ? 'border-cyan1/60 bg-cyan1/15 text-cyan1 shadow-glowSm'
                : 'border-white/10 bg-white/[0.03] text-muted hover:text-white'
            )}
          >
            <Icon size={13} />
            {label}
          </button>
        ))}
        {hasFilters && (
          <button
            type="button"
            onClick={() => {
              setTerm('');
              pushUrl({ search: '', sort: 'hours', gangId: '', departmentId: '' });
            }}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 text-[11px] text-muted transition-colors hover:text-white"
          >
            <X size={13} /> حذف فیلترها
          </button>
        )}
      </div>

      {/* نتیجه‌ها */}
      <div
        className={cn(
          'mt-6 transition-opacity duration-200',
          isPending && 'pointer-events-none opacity-50'
        )}
      >
        {rows.length === 0 ? (
          <EmptyState
            icon={Search}
            title="بازیکنی با این مشخصات پیدا نشد"
            desc="عبارت جست‌وجو یا فیلترها را تغییر دهید؛ شاید بازیکن با UID دیگری ثبت شده باشد."
            action={
              <button
                type="button"
                onClick={() => {
                  setTerm('');
                  pushUrl({ search: '', sort: 'hours', gangId: '', departmentId: '' });
                }}
                className="btn btn-primary btn-sm"
              >
                نمایش همه بازیکنان
              </button>
            }
          />
        ) : (
          <>
            {/* سکوی برترین‌ها */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {podium.map((p, i) => {
                const meta = PODIUM[i];
                const accent = meta.color;
                return (
                  <Link
                    key={p.id}
                    href={`/players/${p.player_uid}`}
                    className={cn(
                      'glass relative flex items-center gap-3 overflow-hidden p-4 transition-transform hover:-translate-y-0.5',
                      meta.orderClass,
                      meta.rank === 1 && 'sm:-mt-2'
                    )}
                    style={{ borderColor: `${accent}55`, boxShadow: `0 0 28px -14px ${accent}99` }}
                  >
                    <div
                      aria-hidden
                      className="absolute inset-x-0 bottom-0 h-[3px]"
                      style={{ background: accent }}
                    />
                    <span
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-sm font-extrabold"
                      style={{
                        color: accent,
                        background: `${accent}1a`,
                        border: `1px solid ${accent}66`,
                      }}
                    >
                      {faNum(meta.rank)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-extrabold text-white">
                        {p.character_name}
                      </p>
                      <p className="mt-0.5 truncate text-[11px] text-muted">
                        {faNum(p[metric.key])}
                        {metric.suffix}
                      </p>
                      <p className="mt-0.5 truncate text-[10px] text-muted/70">
                        {p.gang_name || p.department_name || 'بازیکن مستقل'}
                      </p>
                    </div>
                    <Trophy size={16} style={{ color: accent }} className="shrink-0 opacity-80" />
                  </Link>
                );
              })}
            </div>

            {/* فهرست باقی بازیکنان */}
            <ul className="mt-3 flex flex-col gap-2">
              {rest.map((p, i) => (
                <PlayerRow key={p.id} rank={i + 4} player={p} metric={metric} />
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}

function PlayerRow({ rank, player: p, metric }) {
  const accent = p.gang_color || '#18D8F2';
  const chip = p.gang_name || p.department_name;

  return (
    <li>
      <Link
        href={`/players/${p.player_uid}`}
        className="glass-soft group flex items-center gap-3 p-3 transition-colors hover:border-cyan1/30 hover:bg-white/[0.05]"
      >
        <span className="w-7 shrink-0 text-center text-[12px] font-bold text-muted">
          {faNum(rank)}
        </span>
        <span
          className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-xl border text-xs font-bold"
          style={{ color: accent, background: `${accent}16`, borderColor: `${accent}35` }}
        >
          {p.avatar_url ? (
            <img
              src={p.avatar_url}
              alt={p.character_name}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          ) : (
            (p.character_name || '?').slice(0, 1)
          )}
        </span>

        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2">
            <span className="truncate text-[13px] font-bold text-white">{p.character_name}</span>
            <span dir="ltr" className="font-mono text-[10px] text-muted/80">
              {p.player_uid}
            </span>
          </span>
          <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-muted">
            <span className="truncate">{p.rank_title || 'بازیکن'}</span>
            {chip && (
              <span
                className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5"
                style={{ color: accent, borderColor: `${accent}45`, background: `${accent}12` }}
              >
                <Users size={10} />
                {chip}
              </span>
            )}
          </span>
        </span>

        <span className="hidden shrink-0 items-center gap-4 text-[11px] text-muted sm:flex">
          <span className="text-right">
            <span className="block text-[9px] text-muted/60">سطح</span>
            <span className="font-bold text-white/90">{faNum(p.level)}</span>
          </span>
          <span className="text-right">
            <span className="block text-[9px] text-muted/60">ساعت بازی</span>
            <span className="font-bold text-white/90">{faNum(p.hours_played)}</span>
          </span>
        </span>

        <span className="shrink-0 rounded-xl border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-[10px] font-semibold text-muted transition-colors group-hover:border-cyan1/40 group-hover:text-cyan1">
          {faNum(p[metric.key])}
          {metric.suffix}
        </span>
      </Link>
    </li>
  );
}