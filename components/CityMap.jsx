'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Plus,
  Minus,
  Maximize2,
  Minimize2,
  RotateCcw,
  X,
  Home,
  Crown,
  Zap,
  Layers,
  MapPin,
  Swords,
  ChevronLeft,
} from 'lucide-react';
import { faNum, cn } from '@/lib/utils';

const LEVEL_COLORS = ['#929BAB', '#69A8FF', '#18D8F2', '#A98AFF', '#F6D34D'];

function num(v, fallback = 0) {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
}

/** موقعیت ثابت خانه‌ها را داخل قلمرو مادرش حساب می‌کند */
function housePos(house) {
  const angle = (((house.id * 137.508) % 360) * Math.PI) / 180;
  const spread = Math.max(6, num(house.territory_size, 12) * 0.62);
  const cx = num(house.territory_x, 50);
  const cy = num(house.territory_y, 50);
  const rx = spread * (0.65 + ((house.id % 5) / 14));
  const ry = spread * (0.55 + ((house.id % 3) / 12));
  return {
    x: Math.min(97, Math.max(3, cx + Math.cos(angle) * rx)),
    y: Math.min(95, Math.max(4, cy + Math.sin(angle) * ry)),
  };
}

const LAYER_ICONS = { clan: Swords, house: Home, territory: MapPin, level: Layers };

export default function CityMap({ data }) {
  const { territories = [], houses = [], markers = [], layers = [], mapImage = '' } = data || {};
  const stageRef = useRef(null);

  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [full, setFull] = useState(false);
  const [activeClan, setActiveClan] = useState('all');
  const [selected, setSelected] = useState(null);
  const [layerOn, setLayerOn] = useState(() => {
    const base = { clan: true, house: true, territory: true, level: false };
    layers.forEach((l) => {
      base[l.kind] = l.is_visible;
    });
    return base;
  });
  const drag = useRef(null);

  useEffect(() => {
    function onFsChange() {
      setFull(Boolean(document.fullscreenElement));
    }
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const clanOptions = useMemo(() => {
    const map = new Map();
    territories.forEach((t) => {
      if (t.gang_id && !map.has(t.gang_id)) {
        map.set(t.gang_id, { id: t.gang_id, name: t.gang_name, color: t.gang_color });
      }
    });
    return [...map.values()];
  }, [territories]);

  const selectedTerritory =
    selected?.type === 'territory' ? territories.find((t) => t.id === selected.id) : null;
  const selectedHouse =
    selected?.type === 'house' ? houses.find((h) => h.id === selected.id) : null;
  const selectedMarker =
    selected?.type === 'marker' ? markers.find((m) => m.id === selected.id) : null;

  const detailTerritory = selectedHouse
    ? territories.find((t) => t.id === selectedHouse.territory_id)
    : selectedMarker?.territory_id
      ? territories.find((t) => t.id === selectedMarker.territory_id)
      : selectedTerritory;

  const territoryHouses = useMemo(
    () => (detailTerritory ? houses.filter((h) => h.territory_id === detailTerritory.id) : []),
    [houses, detailTerritory]
  );

  function clampZoom(next) {
    return Math.min(2.4, Math.max(0.7, Number(next.toFixed(2))));
  }

  function resetView() {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }

  async function toggleFull() {
    const el = stageRef.current;
    if (!el) return;
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await el.requestFullscreen();
    } catch {
      setFull((v) => !v);
    }
  }

  function onPointerDown(e) {
    if (e.button !== undefined && e.button !== 0) return;
    drag.current = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  }
  function onPointerMove(e) {
    if (!drag.current) return;
    setPan({
      x: drag.current.px + (e.clientX - drag.current.x),
      y: drag.current.py + (e.clientY - drag.current.y),
    });
  }
  function onPointerUp() {
    drag.current = null;
  }

  const dimmed = (gangId) => activeClan !== 'all' && String(gangId) !== String(activeClan);

  return (
    <div className={cn('grid gap-4', full ? 'h-full' : 'lg:grid-cols-3')}>
      <div className={cn('min-w-0', full ? 'h-full' : 'lg:col-span-2')}>
        {/* فیلتر کلن‌ها */}
        <div className="no-scrollbar -mx-1 mb-3 flex gap-2 overflow-x-auto px-1 pb-1">
          <Chip label="همه کلن‌ها" active={activeClan === 'all'} onClick={() => setActiveClan('all')} />
          {clanOptions.map((c) => (
            <Chip
              key={c.id}
              label={c.name}
              color={c.color}
              active={String(activeClan) === String(c.id)}
              onClick={() => setActiveClan(String(activeClan) === String(c.id) ? 'all' : c.id)}
            />
          ))}
        </div>

        {/* نوار لایه‌ها */}
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {['territory', 'clan', 'house', 'level'].map((kind) => {
            const Icon = LAYER_ICONS[kind] || Layers;
            const labels = {
              territory: 'قلمروها',
              clan: 'کلن‌ها',
              house: 'همه خانه‌ها',
              level: 'سطح قلمرو',
            };
            return (
              <button
                key={kind}
                type="button"
                onClick={() => setLayerOn((s) => ({ ...s, [kind]: !s[kind] }))}
                aria-pressed={!!layerOn[kind]}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-all',
                  layerOn[kind]
                    ? 'border-cyan1/45 bg-cyan1/12 text-cyan1'
                    : 'border-white/10 bg-white/[0.03] text-muted hover:text-white'
                )}
              >
                <Icon size={13} />
                {labels[kind]}
              </button>
            );
          })}
        </div>

        {/* سطح نقشه */}
        <div
          ref={stageRef}
          className={cn(
            'neon-live relative w-full overflow-hidden rounded-3xl border border-cyan1/20 bg-ink shadow-card',
            full ? 'h-full rounded-none border-0' : 'aspect-[4/3] md:aspect-[16/9]'
          )}
          style={{ touchAction: 'none' }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onWheel={(e) => {
            if (Math.abs(e.deltaY) < 2) return;
            setZoom((z) => clampZoom(z + (e.deltaY < 0 ? 0.12 : -0.12)));
          }}
        >
          <div
            className="absolute inset-0 transition-transform duration-200 will-change-transform"
            style={{ transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})` }}
          >
            {/* پس‌زمینه ماهواره‌ای */}
            {mapImage ? (
              <img
                src={mapImage}
                alt="نقشه شهر اومگا"
                className="absolute inset-0 h-full w-full object-cover opacity-80"
                draggable={false}
              />
            ) : (
              <SatelliteBackdrop />
            )}

            {/* قلمروها */}
            {layerOn.territory &&
              territories.map((t) => {
                const color = layerOn.level
                  ? LEVEL_COLORS[Math.min(4, Math.max(0, num(t.level, 1) - 1))]
                  : t.color || t.gang_color || '#18D8F2';
                const isSelected = selected?.type === 'territory' && selected.id === t.id;
                const diameter = Math.max(10, num(t.size, 12) * 1.35);
                return (
                  <button
                    key={`t-${t.id}`}
                    type="button"
                    onClick={() => setSelected({ type: 'territory', id: t.id })}
                    aria-label={`قلمرو ${t.name}`}
                    aria-pressed={isSelected}
                    className={cn(
                      'territory-ring absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full transition-all duration-300',
                      isSelected ? 'z-30' : 'z-10'
                    )}
                    style={{
                      left: `${num(t.x, 50)}%`,
                      top: `${num(t.y, 50)}%`,
                      width: `${diameter}%`,
                      aspectRatio: '1 / 1',
                      background: `${color}26`,
                      border: `2px solid ${color}cc`,
                      boxShadow: isSelected
                        ? `0 0 0 6px ${color}26, 0 0 44px ${color}aa`
                        : `0 0 22px ${color}4d`,
                      opacity: dimmed(t.gang_id) ? 0.16 : 1,
                      ['--tc']: color,
                    }}
                  >
                    <span className="pointer-events-none px-1 text-center text-[9px] font-bold leading-tight text-white/90 md:text-[11px]">
                      {t.name}
                      {layerOn.level && (
                        <span className="mt-0.5 block text-[8px] font-semibold opacity-80">
                          سطح {faNum(t.level)}
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}

            {/* خانه‌ها */}
            {layerOn.house &&
              houses.map((h) => {
                const pos = housePos(h);
                const color = h.gang_color || '#A98AFF';
                const isSelected = selected?.type === 'house' && selected.id === h.id;
                return (
                  <button
                    key={`h-${h.id}`}
                    type="button"
                    onClick={() => setSelected({ type: 'house', id: h.id })}
                    aria-label={`خانه ${h.name}`}
                    className={cn(
                      'absolute z-20 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[3px] transition-all duration-200 md:h-3 md:w-3',
                      isSelected && 'scale-150'
                    )}
                    style={{
                      left: `${pos.x}%`,
                      top: `${pos.y}%`,
                      background: `${color}d9`,
                      border: '1px solid rgba(255,255,255,0.55)',
                      boxShadow: `0 0 10px ${color}cc`,
                      opacity: dimmed(h.owner_gang_id) ? 0.15 : 1,
                    }}
                  />
                );
              })}

            {/* نشانگرهای کلن */}
            {layerOn.clan &&
              markers.map((m) => {
                const color = m.color || '#18D8F2';
                const isSelected = selected?.type === 'marker' && selected.id === m.id;
                return (
                  <button
                    key={`m-${m.id}`}
                    type="button"
                    onClick={() => setSelected({ type: 'marker', id: m.id })}
                    aria-label={`نشانگر ${m.label}`}
                    className="marker-pulse absolute z-40 -translate-x-1/2 -translate-y-full"
                    style={{
                      left: `${num(m.x, 50)}%`,
                      top: `${num(m.y, 50)}%`,
                      ['--mc']: color,
                      opacity: dimmed(m.gang_id) ? 0.18 : 1,
                    }}
                  >
                    <span
                      className={cn(
                        'grid h-6 w-6 place-items-center rounded-full border-2 md:h-7 md:w-7',
                        isSelected && 'ring-2 ring-white/70'
                      )}
                      style={{ borderColor: color, background: `${color}33`, color }}
                    >
                      <Swords size={12} />
                    </span>
                    <span className="mt-1 block whitespace-nowrap rounded-full bg-ink/80 px-1.5 py-0.5 text-[8px] font-bold text-white/85 md:text-[9px]">
                      {m.label}
                    </span>
                  </button>
                );
              })}
          </div>

          {/* کنترل‌های نقشه */}
          <div className="absolute bottom-3 left-3 z-50 flex flex-col gap-1.5">
            <MapBtn label="بزرگ‌نمایی" onClick={() => setZoom((z) => clampZoom(z + 0.2))}>
              <Plus size={15} />
            </MapBtn>
            <MapBtn label="کوچک‌نمایی" onClick={() => setZoom((z) => clampZoom(z - 0.2))}>
              <Minus size={15} />
            </MapBtn>
            <MapBtn label="بازنشانی" onClick={resetView}>
              <RotateCcw size={14} />
            </MapBtn>
            <MapBtn label={full ? 'خروج از تمام‌صفحه' : 'تمام‌صفحه'} onClick={toggleFull}>
              {full ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            </MapBtn>
          </div>

          <div className="pointer-events-none absolute right-3 top-3 z-40 rounded-full border border-white/10 bg-ink/75 px-3 py-1 text-[10px] font-semibold text-muted backdrop-blur-sm">
            نقشه شهر — اومگا · {faNum(territories.length)} قلمرو
          </div>
          <div className="pointer-events-none absolute bottom-3 right-3 z-40 rounded-full border border-white/10 bg-ink/70 px-2.5 py-1 text-[9px] text-muted backdrop-blur-sm">
            {faNum(Math.round(zoom * 100))}٪
          </div>

          {selected && (
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="بستن جزئیات"
              className="absolute right-3 top-12 z-50 grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-ink/80 text-white/80 backdrop-blur-sm lg:hidden"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <p className="mt-2 text-[10px] leading-5 text-muted/80">
          با کشیدن نقشه جابه‌جا شوید، با دکمه‌های + و − بزرگ‌نمایی کنید و روی هر قلمرو یا خانه بزنید تا جزئیات آن باز شود.
        </p>
      </div>

      {/* پنل جزئیات */}
      <aside className={cn('neon-live glass h-fit min-w-0 p-4 md:p-5', full && 'hidden')}>
        {!detailTerritory && !selectedHouse && !selectedMarker ? (
          <div className="py-6 text-center">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl border border-cyan1/30 bg-cyan1/10 text-cyan1">
              <MousePointerIcon />
            </div>
            <p className="mt-3 text-sm font-bold text-white">جزئیات قلمرو</p>
            <p className="mt-1.5 text-[11px] leading-6 text-muted">
              روی یک قلمرو، خانه یا نشانگر کلن بزنید تا مالک، قدرت، سطح و خانه‌های آن را ببینید.
            </p>
            <div className="mt-4 space-y-1.5 text-right">
              {layers.map((l) => {
                const Icon = LAYER_ICONS[l.kind] || Layers;
                return (
                  <div
                    key={l.id}
                    className="flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2 text-[11px]"
                  >
                    <span className="flex items-center gap-2 text-white/80">
                      <Icon size={13} style={{ color: l.color }} />
                      {l.name}
                    </span>
                    <span className="text-[10px] text-muted">
                      {layerOn[l.kind] ? 'نمایش' : 'مخفی'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <span className="kicker">جزئیات قلمرو</span>
                <h3 className="mt-2.5 truncate text-lg font-extrabold text-white">
                  {selectedHouse ? selectedHouse.name : detailTerritory?.name}
                </h3>
                <p className="mt-1 text-[11px] text-muted">
                  {selectedHouse
                    ? `خانه ${selectedHouse.house_number || ''} · ${detailTerritory?.name || ''}`
                    : `${detailTerritory?.zone || detailTerritory?.area_label || ''}`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-muted hover:text-white"
                aria-label="بستن"
              >
                <X size={14} />
              </button>
            </div>

            <div
              className="rounded-2xl border p-3"
              style={{
                borderColor: `${detailTerritory?.color || '#18D8F2'}40`,
                background: `${detailTerritory?.color || '#18D8F2'}0f`,
              }}
            >
              <p className="text-[10px] text-muted">کلن مالک</p>
              <div className="mt-1 flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-sm font-bold text-white">
                  <Crown size={14} style={{ color: detailTerritory?.gang_color || '#F6D34D' }} />
                  {detailTerritory?.gang_name || 'بدون مالک'}
                </span>
                {detailTerritory?.gang_slug && (
                  <Link
                    href={`/gangs/${detailTerritory.gang_slug}`}
                    className="inline-flex items-center gap-1 text-[10px] font-semibold text-cyan1 hover:text-white"
                  >
                    پروفایل کلن <ChevronLeft size={12} />
                  </Link>
                )}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <MiniStat label="قدرت قلمرو" value={faNum(detailTerritory?.power)} icon={Zap} color="#F6D34D" />
              <MiniStat label="سطح" value={faNum(detailTerritory?.level)} icon={Layers} color="#A98AFF" />
              <MiniStat label="تعداد خانه" value={faNum(territoryHouses.length)} icon={Home} color="#18D8F2" />
              <MiniStat
                label="قدرت خانه‌ها"
                value={faNum(territoryHouses.reduce((s, h) => s + num(h.power), 0))}
                icon={Swords}
                color="#69A8FF"
              />
            </div>

            <div className="rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2 text-[11px] text-muted">
              مختصات نقشه: <span className="text-white/85">{faNum(Math.round(num(detailTerritory?.x, 0)))}٪ , {faNum(Math.round(num(detailTerritory?.y, 0)))}٪</span>
            </div>

            {selectedHouse && (
              <div className="rounded-xl border border-white/8 bg-white/[0.03] p-3 text-[11px] leading-6 text-muted">
                <p>
                  مالک خانه: <b className="text-white/90">{selectedHouse.gang_name || 'آزاد'}</b>
                </p>
                <p>
                  قدرت خانه: <b className="text-white/90">{faNum(selectedHouse.power)}</b> · قیمت:{' '}
                  <b className="text-white/90">{faNum(selectedHouse.price)}</b>
                </p>
                <p>وضعیت: {selectedHouse.status === 'owned' ? 'مالکیت‌شده' : selectedHouse.status === 'for_sale' ? 'برای فروش' : 'توقیف‌شده'}</p>
              </div>
            )}

            {selectedMarker?.note && (
              <p className="rounded-xl border border-white/8 bg-white/[0.03] p-3 text-[11px] leading-6 text-muted">
                {selectedMarker.note}
              </p>
            )}

            <div>
              <p className="mb-2 text-[11px] font-bold text-white/85">خانه‌های این قلمرو</p>
              <div className="no-scrollbar max-h-48 space-y-1.5 overflow-y-auto pl-1">
                {territoryHouses.length === 0 ? (
                  <p className="text-[11px] text-muted">خانه‌ای ثبت نشده است.</p>
                ) : (
                  territoryHouses.map((h) => (
                    <button
                      key={h.id}
                      type="button"
                      onClick={() => setSelected({ type: 'house', id: h.id })}
                      className="flex w-full items-center justify-between gap-2 rounded-lg border border-white/8 bg-white/[0.02] px-2.5 py-1.5 text-[10px] text-muted transition-colors hover:border-cyan1/30 hover:text-white"
                    >
                      <span className="flex items-center gap-1.5">
                        <Home size={11} className="text-cyan1/70" />
                        {h.name}
                      </span>
                      <span className="tabular-nums">{faNum(h.power)}</span>
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}

function MapBtn({ children, onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="grid h-9 w-9 place-items-center rounded-xl border border-white/12 bg-ink/80 text-white/85 backdrop-blur-sm transition-colors hover:border-cyan1/50 hover:text-cyan1"
    >
      {children}
    </button>
  );
}

function MiniStat({ label, value, icon: Icon, color }) {
  return (
    <div className="rounded-xl border border-white/8 bg-white/[0.03] px-2.5 py-2">
      <p className="flex items-center gap-1 text-[9px] text-muted">
        <Icon size={10} style={{ color }} />
        {label}
      </p>
      <p className="mt-1 text-sm font-extrabold tabular-nums text-white">{value}</p>
    </div>
  );
}

function Chip({ label, active, color = '#18D8F2', onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'shrink-0 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-all',
        active ? 'text-white' : 'border-white/10 bg-white/[0.03] text-muted hover:text-white'
      )}
      style={
        active
          ? { borderColor: `${color}80`, background: `${color}22`, boxShadow: `0 0 16px -4px ${color}aa` }
          : undefined
      }
    >
      {label}
    </button>
  );
}

function MousePointerIcon() {
  return <MapPin size={20} />;
}

function SatelliteBackdrop() {
  return (
    <>
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: 'radial-gradient(120% 90% at 50% 0%, #0f1a2c 0%, #070b16 70%)' }}
      />
      <div
        aria-hidden
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(rgba(146,155,171,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(146,155,171,0.08) 1px, transparent 1px)',
          backgroundSize: '38px 38px',
        }}
      />
      {/* آب / ساحل */}
      <div
        aria-hidden
        className="absolute bottom-0 left-0 right-0 h-[16%]"
        style={{
          background: 'linear-gradient(180deg, rgba(105,168,255,0.04), rgba(105,168,255,0.18))',
          borderTop: '1px solid rgba(105,168,255,0.25)',
        }}
      />
      {/* جاده‌ها */}
      <div aria-hidden className="absolute inset-x-0 top-[32%] h-2.5 rounded-full bg-white/[0.045] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]" />
      <div aria-hidden className="absolute inset-y-0 left-[52%] w-2.5 rounded-full bg-white/[0.045] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]" />
      <div aria-hidden className="absolute -right-10 top-[16%] h-1.5 w-[62%] rotate-[-15deg] rounded-full bg-gradient-to-l from-white/[0.08] to-transparent" />
      <div aria-hidden className="absolute -left-10 top-[60%] h-1.5 w-[58%] rotate-[11deg] rounded-full bg-gradient-to-r from-white/[0.07] to-transparent" />
      <div aria-hidden className="absolute inset-y-0 left-[20%] w-1 rounded-full bg-white/[0.04]" />
      <div aria-hidden className="absolute inset-x-0 top-[70%] h-1 bg-white/[0.04]" />
      <div aria-hidden className="absolute inset-x-0 top-[48%] h-1 bg-white/[0.035]" />
      <div aria-hidden className="absolute inset-y-0 left-[78%] w-1 bg-white/[0.035]" />
      {/* هاله نئون شهر */}
      <div
        aria-hidden
        className="map-ambient pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(36rem 20rem at 76% 14%, rgba(24,216,242,0.16), transparent 62%), radial-gradient(30rem 18rem at 14% 84%, rgba(169,138,255,0.14), transparent 64%)',
        }}
      />
    </>
  );
}
