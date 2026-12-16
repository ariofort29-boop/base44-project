import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Star,
  Clock,
  Coins,
  CalendarDays,
  ShieldCheck,
  Building2,
  ArrowLeft,
  Users,
  TrendingUp,
} from 'lucide-react';
import { BackLink, Avatar, StatusPill, StatCard } from '@/components/ui';
import { getPlayer } from '@/lib/data';
import { one } from '@/lib/db';
import { faNum, formatDate } from '@/lib/utils';

export async function generateMetadata({ params }) {
  const { uid } = await params;
  const player = await getPlayer(uid);
  if (!player) return { title: 'بازیکن پیدا نشد' };
  return { title: player.character_name, description: `پروفایل ${player.character_name} در اومگا رول‌پلی` };
}

export default async function PlayerProfilePage({ params }) {
  const { uid } = await params;
  const player = await getPlayer(uid);
  if (!player) notFound();

  const gang = player.gang_id
    ? await one('SELECT id, slug, name, color, members_count FROM gangs WHERE id = $1', [
        player.gang_id,
      ])
    : null;

  const accent = player.gang_color || '#18D8F2';
  const levelPct = Math.max(4, Math.min(100, Math.round((Number(player.level) / 50) * 100)));

  return (
    <section className="wrap py-8 md:py-12">
      <div className="flex items-center justify-between gap-4">
        <BackLink href="/players" label="بازگشت به لیدربورد" />
        <span className="text-[10px] tracking-widest text-muted/70">OMEGA ROLEPLAY</span>
      </div>

      {/* کارت پروفایل */}
      <div className="glass relative mt-5 overflow-hidden p-5 md:p-7">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{
            background: `radial-gradient(30rem 16rem at 88% -10%, ${accent}1f, transparent 65%)`,
          }}
        />
        <div className="relative flex flex-col gap-5 md:flex-row md:items-center">
          <Avatar name={player.character_name} src={player.avatar_url} size={88} color={accent} />

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-extrabold text-white md:text-3xl">
                {player.character_name}
              </h1>
              <StatusPill status={player.status} />
            </div>
            <p dir="ltr" className="mt-1.5 text-right font-mono text-[11px] text-muted">
              {player.player_uid}
            </p>
            <p className="mt-2 text-[12px] text-muted">{player.rank_title || 'بازیکن شهر اومگا'}</p>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              {gang && (
                <Link
                  href={`/gangs/${gang.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-semibold transition-transform hover:-translate-y-0.5"
                  style={{
                    color: accent,
                    borderColor: `${accent}55`,
                    background: `${accent}14`,
                  }}
                >
                  <Users size={12} /> {gang.name}
                </Link>
              )}
              {player.department_name && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-blue1/40 bg-blue1/10 px-3 py-1.5 text-[11px] font-semibold text-blue1">
                  <Building2 size={12} /> {player.department_name}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[11px] font-semibold text-muted">
                <ShieldCheck size={12} /> احراز هویت‌شده
              </span>
            </div>
          </div>
        </div>

        {/* نوار پیشرفت سطح */}
        <div className="relative mt-6">
          <div className="flex items-center justify-between text-[11px] text-muted">
            <span className="inline-flex items-center gap-1.5">
              <TrendingUp size={13} style={{ color: accent }} />
              پیشرفت سطح
            </span>
            <span>
              سطح {faNum(player.level)} از {faNum(50)}
            </span>
          </div>
          <div
            className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/[0.06]"
            role="progressbar"
            aria-label="پیشرفت سطح بازیکن"
            aria-valuenow={levelPct}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${levelPct}%`,
                background: `linear-gradient(90deg, ${accent}, #A98AFF)`,
                boxShadow: `0 0 14px -2px ${accent}99`,
              }}
            />
          </div>
        </div>
      </div>

      {/* شبکه آمار */}
      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
        <StatCard label="سطح" value={faNum(player.level)} icon={Star} color={accent} />
        <StatCard
          label="ساعت بازی"
          value={faNum(player.hours_played)}
          hint="مجموع ساعات حضور در شهر"
          icon={Clock}
          color="#69A8FF"
        />
        <StatCard label="ثروت" value={`${faNum(player.wealth)} $`} icon={Coins} color="#F6D34D" />
        <StatCard
          label="ایونت‌ها"
          value={faNum(player.events_joined)}
          hint="ایونت‌های شرکت‌کرده"
          icon={CalendarDays}
          color="#FF984D"
        />
        <StatCard
          label="عضویت از تاریخ"
          value={formatDate(player.created_at)}
          hint="شروع فعالیت در اومگا"
          icon={ShieldCheck}
          color="#A98AFF"
        />
      </div>

      {/* لینک‌های مرتبط */}
      <div className="mt-6 flex flex-wrap items-center gap-2.5">
        <Link href="/players" className="btn btn-ghost btn-sm">
          <ArrowLeft size={14} /> همه بازیکنان
        </Link>
        {gang ? (
          <Link
            href={`/gangs/${gang.slug}`}
            className="btn btn-primary btn-sm"
            style={{ background: `linear-gradient(135deg, ${accent}, #A98AFF 120%)` }}
          >
            <Users size={14} /> صفحه گنگ {gang.name}
          </Link>
        ) : null}
        <Link href="/territories" className="btn btn-ghost btn-sm">
          نقشه قلمروها
        </Link>
      </div>
    </section>
  );
}
