import Link from 'next/link';
import { Crown, Home, Users, MapPin, Zap, Swords, ChevronLeft, Trophy } from 'lucide-react';
import { faNum } from '@/lib/utils';

const MEDALS = {
  1: { label: 'قهرمان', color: '#F5C34D', className: 'rank-1' },
  2: { label: 'نایب‌قهرمان', color: '#C9D4E4', className: 'rank-2' },
  3: { label: 'سوم', color: '#E39B63', className: 'rank-3' },
};

function ClanMark({ clan, size = 52 }) {
  const color = clan.color || '#75A7FF';
  if (clan.logo_url) {
    return (
      <img
        src={clan.logo_url}
        alt={clan.name}
        width={size}
        height={size}
        className="shrink-0 rounded-2xl border object-cover"
        style={{ width: size, height: size, borderColor: `${color}66`, boxShadow: `0 0 24px -6px ${color}99` }}
      />
    );
  }
  return (
    <span
      className="grid shrink-0 place-items-center rounded-2xl text-lg font-extrabold"
      style={{
        width: size,
        height: size,
        color,
        background: `${color}1f`,
        border: `1px solid ${color}66`,
        boxShadow: `0 0 24px -6px ${color}99`,
      }}
    >
      {(clan.tag || clan.name || 'C').slice(0, 2)}
    </span>
  );
}

export function ClanPodiumCard({ clan, position }) {
  const color = clan.color || '#75A7FF';
  const medal = MEDALS[position] || MEDALS[3];

  return (
    <article
      className={`neon-live glass ${medal.className} relative overflow-hidden p-4 md:p-5`}
      style={{ ['--clan']: color, ['--medal']: medal.color }}
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-extrabold"
          style={{ color: medal.color, borderColor: `${medal.color}55`, background: `${medal.color}18` }}
        >
          <Trophy size={11} /> {medal.label}
        </span>
        <span className="text-[10px] font-bold text-muted">رتبه {faNum(clan.rank)}</span>
      </div>

      <div className="mt-4 flex items-center gap-3">
        <ClanMark clan={clan} size={56} />
        <div className="min-w-0">
          <h3 className="truncate text-base font-extrabold text-white md:text-lg">{clan.name}</h3>
          <p className="mt-0.5 flex items-center gap-1.5 truncate text-[11px] text-muted">
            <Crown size={12} style={{ color }} />
            {clan.leader || 'بدون لیدر'}
          </p>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <Metric icon={Zap} label="قدرت کل" value={faNum(clan.total_power)} color="#F5C34D" />
        <Metric icon={Home} label="خانه‌ها" value={faNum(clan.houses)} color="#75A7FF" />
        <Metric icon={Users} label="اعضا" value={faNum(clan.members_count)} color="#8E5BD9" />
        <Metric icon={MapPin} label="قلمروها" value={faNum(clan.territories)} color="#588CE2" />
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-white/8 pt-3 text-[10px]">
        <span className="text-muted">
          برد <b className="text-cyan1">{faNum(clan.wins)}</b> · باخت{' '}
          <b className="text-red1">{faNum(clan.losses)}</b>
        </span>
        <Link
          href={`/gangs/${clan.slug}`}
          className="inline-flex items-center gap-1 font-bold text-white/85 transition-colors hover:text-cyan1"
        >
          جزئیات <ChevronLeft size={12} />
        </Link>
      </div>
    </article>
  );
}

export function ClanRankRow({ clan }) {
  const color = clan.color || '#75A7FF';
  return (
    <Link
      href={`/gangs/${clan.slug}`}
      className="neon-live glass group flex items-center gap-3 p-3 transition-transform duration-300 hover:-translate-y-0.5 md:p-4"
      style={{ ['--clan']: color }}
    >
      <span className="w-8 shrink-0 text-center text-sm font-extrabold tabular-nums text-muted group-hover:text-white">
        {faNum(clan.rank)}
      </span>
      <ClanMark clan={clan} size={42} />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="truncate text-[13px] font-bold text-white">{clan.name}</p>
          {clan.tag && (
            <span
              className="shrink-0 rounded-md px-1.5 py-0.5 text-[9px] font-bold"
              style={{ color, background: `${color}1f` }}
            >
              {clan.tag}
            </span>
          )}
        </div>
        <p className="mt-0.5 flex items-center gap-2 truncate text-[10px] text-muted">
          <Crown size={11} style={{ color }} /> {clan.leader || '—'}
          <span className="text-muted/40">|</span>
          <Users size={11} /> {faNum(clan.members_count)}
          <span className="text-muted/40">|</span>
          <Home size={11} /> {faNum(clan.houses)}
        </p>
      </div>
      <div className="shrink-0 text-left">
        <p className="text-[10px] text-muted">قدرت</p>
        <p className="text-sm font-extrabold tabular-nums" style={{ color }}>
          {faNum(clan.total_power)}
        </p>
      </div>
      <ChevronLeft size={15} className="shrink-0 text-muted/50 transition-transform group-hover:-translate-x-0.5 group-hover:text-cyan1" />
    </Link>
  );
}

function Metric({ icon: Icon, label, value, color }) {
  return (
    <div className="rounded-xl border border-white/8 bg-white/[0.03] px-2.5 py-2">
      <p className="flex items-center gap-1 text-[9px] text-muted">
        <Icon size={10} style={{ color }} />
        {label}
      </p>
      <p className="mt-0.5 text-[13px] font-extrabold tabular-nums text-white">{value}</p>
    </div>
  );
}

export { ClanMark };
