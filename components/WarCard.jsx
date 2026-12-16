import Link from 'next/link';
import { Swords, MapPin, Home, CalendarClock, Crown, ChevronLeft, Trophy, Flag } from 'lucide-react';
import { StatusPill } from '@/components/ui';
import { faNum, formatDateTime } from '@/lib/utils';

function ClanSide({ name, tag, color, logo, align = 'right' }) {
  const c = color || '#75A7FF';
  return (
    <div className={`flex min-w-0 flex-1 flex-col items-center gap-1.5 text-center ${align === 'left' ? 'order-3' : ''}`}>
      {logo ? (
        <img
          src={logo}
          alt={name}
          className="h-11 w-11 rounded-xl border object-cover md:h-12 md:w-12"
          style={{ borderColor: `${c}66`, boxShadow: `0 0 20px -6px ${c}aa` }}
        />
      ) : (
        <span
          className="grid h-11 w-11 place-items-center rounded-xl text-sm font-extrabold md:h-12 md:w-12"
          style={{ color: c, background: `${c}1f`, border: `1px solid ${c}55`, boxShadow: `0 0 20px -8px ${c}aa` }}
        >
          {(tag || name || 'C').slice(0, 2)}
        </span>
      )}
      <p className="w-full truncate text-[12px] font-bold text-white md:text-[13px]">{name}</p>
    </div>
  );
}

export default function WarCard({ war, variant = 'previous' }) {
  const finished = war.status === 'finished';
  const draw = finished && !war.winner_gang_id;
  const winnerIsAttacker = war.winner_gang_id === war.attacker_gang_id;

  return (
    <article className="neon-live glass war-card relative overflow-hidden p-4" style={{ ['--wc']: war.winner_color || war.attacker_color || '#75A7FF' }}>
      <div className="flex items-center justify-between gap-2">
        <StatusPill status={war.status} />
        <span className="inline-flex items-center gap-1 text-[10px] text-muted">
          <CalendarClock size={11} />
          {formatDateTime(war.scheduled_at)}
        </span>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <ClanSide
          name={war.attacker_name}
          tag={war.attacker_tag}
          color={war.attacker_color}
          logo={war.attacker_logo}
        />

        <div className="flex shrink-0 flex-col items-center px-1">
          {finished ? (
            <>
              <p className="text-xl font-extrabold tabular-nums text-white md:text-2xl">
                <span style={{ color: war.attacker_color }}>{faNum(war.attacker_score)}</span>
                <span className="mx-1 text-muted/50">-</span>
                <span style={{ color: war.defender_color }}>{faNum(war.defender_score)}</span>
              </p>
              {draw ? (
                <span className="mt-1 rounded-full border border-white/15 bg-white/[0.05] px-2 py-0.5 text-[9px] font-bold text-muted">
                  تساوی
                </span>
              ) : (
                <span
                  className="mt-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-extrabold"
                  style={{
                    color: war.winner_color || '#F5C34D',
                    background: `${war.winner_color || '#F5C34D'}1f`,
                    border: `1px solid ${war.winner_color || '#F5C34D'}55`,
                  }}
                >
                  <Trophy size={9} /> {winnerIsAttacker ? 'مهاجم برد' : 'مدافع برد'}
                </span>
              )}
            </>
          ) : (
            <>
              <span className="grid h-9 w-9 place-items-center rounded-full border border-cyan1/35 bg-cyan1/10 text-cyan1">
                <Swords size={16} />
              </span>
              <span className="mt-1 text-[9px] font-bold text-muted">
                {war.status === 'live' ? 'در حال نبرد' : 'به‌زودی'}
              </span>
            </>
          )}
        </div>

        <ClanSide
          name={war.defender_name}
          tag={war.defender_tag}
          color={war.defender_color}
          logo={war.defender_logo}
          align="left"
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-white/8 pt-3 text-[10px] text-muted">
        <span className="inline-flex items-center gap-1">
          <MapPin size={11} className="text-cyan1/80" />
          {war.territory_name || 'بدون قلمرو'}
          {war.territory_zone ? ` · ${war.territory_zone}` : ''}
        </span>
        {war.house_name && (
          <span className="inline-flex items-center gap-1">
            <Home size={11} className="text-purple1/80" />
            {war.house_name}
            {war.house_number ? ` #${war.house_number}` : ''}
          </span>
        )}
        {finished && war.winner_name && (
          <span className="inline-flex items-center gap-1">
            <Crown size={11} style={{ color: war.winner_color || '#F5C34D' }} />
            برنده: {war.winner_name}
          </span>
        )}
        <Link
          href={`/wars/${war.id}`}
          className="mr-auto inline-flex items-center gap-1 font-bold text-white/85 transition-colors hover:text-cyan1"
        >
          جزئیات نبرد <ChevronLeft size={12} />
        </Link>
      </div>

      {variant === 'upcoming' && (
        <div className="mt-2 inline-flex items-center gap-1 text-[10px] text-cyan1/80">
          <Flag size={10} /> هدف: {war.territory_name || 'نامشخص'}
        </div>
      )}
    </article>
  );
}
