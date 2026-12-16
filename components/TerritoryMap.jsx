'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { MapPin, ArrowLeft, Users, MousePointerClick, X } from 'lucide-react';
import { faNum, cn } from '@/lib/utils';

const num = (v, fallback = 0) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
};

export default function TerritoryMap({ gangs = [], territories = [] }) {
  const [activeGang, setActiveGang] = useState('all'); // 'all' | gang.id
  const [selectedId, setSelectedId] = useState(null);

  const gangById = useMemo(() => {
    const map = new Map();
    gangs.forEach((g) => map.set(g.id, g));
    return map;
  }, [gangs]);

  const selected = useMemo(
    () => territories.find((t) => t.id === selectedId) || null,
    [territories, selectedId]
  );

  const selectedGang = selected ? gangById.get(selected.gang_id) || null : null;

  function selectGang(id) {
    setActiveGang(id);
    if (selected && id !== 'all' && selected.gang_id !== id) setSelectedId(null);
  }

  function selectTerritory(t) {
    setSelectedId((prev) => (prev === t.id ? null : t.id));
  }

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {/* ستون نقشه */}
      <div className="lg:col-span-2">
        {/* چیپ‌های انتخاب گنگ */}
        <div className="no-scrollbar -mx-1 mb-3 flex gap-2 overflow-x-auto px-1 pb-1">
          <FilterChip label="همه" active={activeGang === 'all'} onClick={() => selectGang('all')} />
          {gangs.map((g) => (
            <FilterChip
              key={g.id}
              label={g.name}
              color={g.color}
              active={activeGang === g.id}
              onClick={() => selectGang(g.id)}
            />
          ))}
        </div>

        {/* سطح نقشه */}
        <div
          className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/10 shadow-card md:aspect-[16/9]"
          style={{ background: 'linear-gradient(160deg, #0d1524 0%, #070B16 70%)' }}
        >
          {/* شبکه ظریف */}
          <div
            aria-hidden
            className="absolute inset-0 opacity-[0.55]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(146,155,171,0.09) 1px, transparent 1px), linear-gradient(90deg, rgba(146,155,171,0.09) 1px, transparent 1px)',
              backgroundSize: '34px 34px',
            }}
          />

          {/* لبه آب / ساحل */}
          <div
            aria-hidden
            className="absolute bottom-0 left-0 right-0 h-[14%]"
            style={{
              background: 'linear-gradient(180deg, rgba(105,168,255,0.05), rgba(105,168,255,0.16))',
              borderTop: '1px solid rgba(105,168,255,0.22)',
            }}
          />
          <div
            aria-hidden
            className="absolute bottom-0 left-0 h-[8%] w-[38%]"
            style={{
              background: 'linear-gradient(90deg, rgba(24,216,242,0.14), rgba(24,216,242,0))',
            }}
          />

          {/* جاده‌های شبیه‌سازی‌شده */}
          <div
            aria-hidden
            className="absolute inset-x-0 top-[34%] h-2 rounded-full bg-white/[0.05] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]"
          />
          <div
            aria-hidden
            className="absolute inset-y-0 left-[54%] w-2 rounded-full bg-white/[0.05] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]"
          />
          <div
            aria-hidden
            className="absolute -right-8 top-[18%] h-1.5 w-[60%] rotate-[-16deg] rounded-full bg-gradient-to-l from-white/[0.07] to-transparent"
          />
          <div
            aria-hidden
            className="absolute -left-8 top-[62%] h-1.5 w-[55%] rotate-[12deg] rounded-full bg-gradient-to-r from-white/[0.06] to-transparent"
          />
          <div
            aria-hidden
            className="absolute inset-y-0 left-[18%] w-1 rounded-full bg-white/[0.04]"
          />
          <div aria-hidden className="absolute inset-x-0 top-[70%] h-1 bg-white/[0.04]" />

          {/* هاله سایان شهر */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(38rem 20rem at 78% 12%, rgba(24,216,242,0.12), transparent 60%), radial-gradient(30rem 18rem at 12% 88%, rgba(169,138,255,0.10), transparent 62%)',
            }}
          />

          {/* عنوان نقشه */}
          <div className="pointer-events-none absolute right-3 top-3 z-40 rounded-full border border-white/10 bg-ink/70 px-3 py-1 text-[10px] font-semibold text-muted backdrop-blur-sm md:right-4 md:top-4">
            نقشه شهر — اومگا
          </div>

          {/* قلمروها */}
          {territories.map((t) => {
            const gang = gangById.get(t.gang_id) || null;
            const color = t.color || gang?.color || '#18D8F2';
            const isSelected = selectedId === t.id;
            const dimmed = activeGang !== 'all' && t.gang_id !== activeGang;
            const diameter = Math.max(9, num(t.size, 12) * 1.25);

            return (
              <button
                key={t.id}
                type="button"
                onClick={() => selectTerritory(t)}
                aria-pressed={isSelected}
                aria-label={`قلمرو ${t.name}${gang ? ` از گنگ ${gang.name}` : ''}`}
                className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-300 hover:z-30 hover:scale-[1.06]"
                style={{
                  left: `${num(t.x, 50)}%`,
                  top: `${num(t.y, 50)}%`,
                  width: `${diameter}%`,
                  aspectRatio: '1 / 1',
                  background: `${color}2f`,
                  border: `2px solid ${color}d9`,
                  boxShadow: isSelected
                    ? `0 0 0 5px ${color}26, 0 0 34px ${color}b3`
                    : `0 0 20px ${color}59`,
                  opacity: dimmed ? 0.14 : 1,
                  filter: dimmed ? 'saturate(0.2)' : 'none',
                  zIndex: isSelected ? 30 : 10,
                  cursor: 'pointer',
                }}
              >
                <span className="pointer-events-none absolute inset-0 grid place-items-center px-1">
                  <span
                    className={cn(
                      'max-w-full truncate rounded-full bg-ink/75 px-2 py-0.5 text-[9px] font-bold leading-4 text-white/95 md:text-[11px]',
                      isSelected ? 'inline' : 'hidden sm:inline'
                    )}
                  >
                    {t.name}
                  </span>
                </span>
              </button>
            );
          })}

          {territories.length === 0 && (
            <div className="absolute inset-0 grid place-items-center px-6 text-center">
              <div>
                <MapPin size={22} className="mx-auto text-muted" />
                <p className="mt-2 text-xs text-muted">هنوز قلمرویی روی نقشه ثبت نشده است.</p>
              </div>
            </div>
          )}
        </div>

        {/* راهنمای لمسی */}
        <p className="mt-3 inline-flex items-center gap-1.5 text-[11px] text-muted/80">
          <MousePointerClick size={13} className="text-cyan1" />
          روی هر قلمرو بزنید تا جزئیاتش را ببینید.
        </p>
      </div>

      {/* ستون جزئیات و لجند */}
      <div className="flex flex-col gap-4">
        {/* کارت جزئیات قلمرو انتخاب‌شده */}
        {selected ? (
          <div
            className="glass animate-fadeUp relative p-4"
            style={{ borderColor: `${selected.color || selectedGang?.color || '#18D8F2'}55` }}
          >
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              aria-label="بستن جزئیات"
              className="absolute left-3 top-3 grid h-7 w-7 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-muted transition-colors hover:text-white"
            >
              <X size={14} />
            </button>

            <div className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{
                  background: selected.color || selectedGang?.color,
                  boxShadow: `0 0 10px ${selected.color || selectedGang?.color}`,
                }}
              />
              <p className="text-[11px] text-muted">{selectedGang?.name || 'گنگ نامشخص'}</p>
            </div>

            <h3 className="mt-2 text-lg font-extrabold text-white">{selected.name}</h3>
            <p dir="ltr" className="mt-1 text-right text-[11px] tracking-wide text-muted/80">
              {selected.area_label}
            </p>

            {selected.note && (
              <p className="mt-3 text-[12px] leading-6 text-muted">{selected.note}</p>
            )}

            {selectedGang && (
              <div className="mt-3 flex items-center gap-1.5 text-[11px] text-muted">
                <Users size={13} />
                {faNum(selectedGang.members_count)} عضو فعال
              </div>
            )}

            {selectedGang && (
              <Link href={`/gangs/${selectedGang.slug}`} className="btn btn-primary btn-sm mt-4 w-full">
                مشاهده گنگ
                <ArrowLeft size={14} />
              </Link>
            )}
          </div>
        ) : (
          <div className="glass grid place-items-center px-6 py-10 text-center">
            <div>
              <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl border border-white/10 bg-white/[0.03] text-cyan1">
                <MapPin size={20} />
              </div>
              <p className="mt-3 text-sm font-bold text-white">یک قلمرو را انتخاب کنید</p>
              <p className="mt-1.5 text-[11px] leading-6 text-muted">
                روی دایره‌های رنگی نقشه بزنید تا جزئیات قلمرو و گنگ صاحبش نمایش داده شود.
              </p>
            </div>
          </div>
        )}

        {/* لجند گنگ‌ها */}
        <div className="glass-soft p-4">
          <p className="mb-3 text-[11px] font-semibold text-muted">راهنمای رنگ گنگ‌ها</p>
          <ul className="flex flex-col gap-1">
            {gangs.map((g) => {
              const count = territories.filter((t) => t.gang_id === g.id).length;
              const isActive = activeGang === g.id;
              return (
                <li key={g.id}>
                  <button
                    type="button"
                    onClick={() => selectGang(isActive ? 'all' : g.id)}
                    aria-pressed={isActive}
                    className={cn(
                      'flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-right transition-colors',
                      isActive ? 'bg-white/[0.07]' : 'hover:bg-white/[0.04]'
                    )}
                  >
                    <span
                      className="h-3 w-3 shrink-0 rounded-full"
                      style={{ background: g.color, boxShadow: `0 0 8px ${g.color}99` }}
                    />
                    <span className="flex-1 truncate text-[12px] font-semibold text-white/90">
                      {g.name}
                    </span>
                    <span className="shrink-0 text-[10px] text-muted">
                      {faNum(count)} قلمرو · {faNum(g.members_count)} عضو
                    </span>
                  </button>
                </li>
              );
            })}
            {gangs.length === 0 && <li className="text-[11px] text-muted">گنگی ثبت نشده است.</li>}
          </ul>
        </div>
      </div>
    </div>
  );
}

function FilterChip({ label, color = '#18D8F2', active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-2 text-[12px] font-semibold transition-all',
        active ? 'text-white' : 'border-white/10 bg-white/[0.03] text-muted hover:text-white'
      )}
      style={
        active
          ? {
              background: `${color}1f`,
              borderColor: `${color}80`,
              boxShadow: `0 0 16px -4px ${color}66`,
            }
          : undefined
      }
    >
      <span
        className="h-2 w-2 rounded-full"
        style={{ background: color, boxShadow: `0 0 6px ${color}99` }}
      />
      {label}
    </button>
  );
}