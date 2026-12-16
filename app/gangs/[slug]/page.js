import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Crown,
  Users,
  MapPin,
  ArrowLeft,
  LayoutGrid,
  UserPlus,
  Map as MapIcon,
  Star,
  Clock,
  Home,
  Zap,
  Trophy,
  Swords,
} from 'lucide-react';
import { BackLink, StatusPill, Avatar, EmptyState, SectionHeading } from '@/components/ui';
import WarCard from '@/components/WarCard';
import { one, q } from '@/lib/db';
import { getClan, getClanHouses, getClanWars } from '@/lib/clans';
import { faNum } from '@/lib/utils';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const gang = await one('SELECT name, description FROM gangs WHERE slug = $1', [slug]);
  if (!gang) return { title: 'گنگ پیدا نشد' };
  return { title: `گنگ ${gang.name}`, description: gang.description };
}

export default async function GangDetailPage({ params }) {
  const { slug } = await params;
  const gang = await one('SELECT * FROM gangs WHERE slug = $1', [slug]);
  if (!gang) notFound();

  const [members, territories, clan, houses, wars] = await Promise.all([
    q('SELECT * FROM players WHERE gang_id = $1 ORDER BY hours_played DESC', [gang.id]),
    q('SELECT * FROM gang_territories WHERE gang_id = $1 ORDER BY size DESC', [gang.id]),
    getClan(slug),
    getClanHouses(gang.id),
    getClanWars(gang.id, 6),
  ]);

  const color = gang.color || '#75A7FF';

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/5">
        <div className="absolute inset-0">
          <img src={gang.image_url} alt="" className="h-full w-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/40" />
        </div>

        <div className="wrap relative py-8 md:py-12">
          <div className="flex items-center justify-between gap-4">
            <BackLink href="/gangs" label="بازگشت به گنگ‌ها" />
            <span className="text-[10px] tracking-widest text-muted/70">OMEGA ROLEPLAY</span>
          </div>

          <div className="mt-6 flex flex-col gap-5 md:flex-row md:items-center">
            {/* تایل نام گنگ */}
            <div
              className="grid h-20 w-20 shrink-0 place-items-center rounded-3xl text-3xl font-extrabold"
              style={{
                color,
                background: `${color}1f`,
                border: `1px solid ${color}66`,
                boxShadow: `0 0 34px -8px ${color}80`,
              }}
            >
              {(gang.name || 'گ').slice(0, 1)}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-extrabold text-white md:text-4xl">{gang.name}</h1>
                <StatusPill status={gang.status} />
              </div>

              <p className="mt-3 max-w-2xl text-[13px] leading-7 text-muted">{gang.description}</p>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Crown size={15} style={{ color }} />
                  لیدر: <b className="font-semibold text-white">{gang.leader}</b>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users size={15} className="text-muted" />
                  {faNum(gang.members_count)} عضو
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={15} className="text-muted" />
                  {faNum(territories.length)} قلمرو
                </span>
              </div>

              {clan && (
                <div className="mt-5 grid max-w-xl grid-cols-2 gap-2 sm:grid-cols-4">
                  <div className="rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2">
                    <p className="flex items-center gap-1 text-[9px] text-muted">
                      <Trophy size={10} className="text-yellow1" /> رتبه
                    </p>
                    <p className="mt-0.5 text-sm font-extrabold tabular-nums text-white">{faNum(clan.rank)}</p>
                  </div>
                  <div className="rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2">
                    <p className="flex items-center gap-1 text-[9px] text-muted">
                      <Zap size={10} className="text-yellow1" /> قدرت کل
                    </p>
                    <p className="mt-0.5 text-sm font-extrabold tabular-nums text-white">{faNum(clan.total_power)}</p>
                  </div>
                  <div className="rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2">
                    <p className="flex items-center gap-1 text-[9px] text-muted">
                      <Home size={10} className="text-cyan1" /> خانه‌ها
                    </p>
                    <p className="mt-0.5 text-sm font-extrabold tabular-nums text-white">{faNum(clan.houses)}</p>
                  </div>
                  <div className="rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2">
                    <p className="flex items-center gap-1 text-[9px] text-muted">
                      <Swords size={10} className="text-purple1" /> برد / باخت
                    </p>
                    <p className="mt-0.5 text-sm font-extrabold tabular-nums text-white">
                      {faNum(clan.wins)} / {faNum(clan.losses)}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap gap-2.5">
            <Link href="/recruitment" className="btn btn-primary btn-sm">
              <UserPlus size={15} /> عضویت در گنگ‌ها
            </Link>
            <Link href="/territories" className="btn btn-ghost btn-sm">
              <MapIcon size={15} /> نقشه قلمروها
            </Link>
          </div>
        </div>
      </section>

      <section className="wrap py-8 md:py-12">
        <div className="grid gap-4 lg:grid-cols-3">
          {/* اعضا */}
          <div className="lg:col-span-2">
            <SectionHeading
              kicker="ترتیب بر اساس ساعت بازی"
              title="اعضای گنگ"
              desc="فعال‌ترین اعضای گروه بر اساس ساعت بازی."
            />

            {members.length === 0 ? (
              <EmptyState
                icon={Users}
                title="عضوی ثبت‌شده نیست"
                desc="هنوز بازیکنی از این گنگ در لیدربورد ثبت نکرده است."
              />
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {members.map((m) => (
                  <Link
                    key={m.id}
                    href={`/players/${m.player_uid}`}
                    className="glass-soft group flex items-center gap-3 p-3 transition-colors hover:border-white/15"
                  >
                    <Avatar name={m.character_name} src={m.avatar_url} size={46} color={color} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-bold text-white">{m.character_name}</p>
                      <p className="mt-0.5 truncate text-[11px] text-muted">
                        {m.rank_title || 'عضو گنگ'}
                      </p>
                      <div className="mt-1.5 flex items-center gap-3 text-[10px] text-muted/80">
                        <span className="inline-flex items-center gap-1">
                          <Star size={11} style={{ color }} /> سطح {faNum(m.level)}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock size={11} /> {faNum(m.hours_played)} ساعت
                        </span>
                      </div>
                    </div>
                    <ArrowLeft
                      size={15}
                      className="shrink-0 text-muted/60 transition-transform group-hover:-translate-x-1 group-hover:text-cyan1"
                    />
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* قلمروها */}
          <div>
            <SectionHeading kicker="محدوده نفوذ" title="قلمروها" />

            {territories.length === 0 ? (
              <EmptyState
                icon={MapPin}
                title="قلمروی ثبت نشده"
                desc="این گنگ هنوز محدوده‌ای روی نقشه شهر ثبت نکرده است."
                action={
                  <Link href="/territories" className="btn btn-ghost btn-sm">
                    <MapIcon size={14} /> مشاهده نقشه شهر
                  </Link>
                }
              />
            ) : (
              <ul className="flex flex-col gap-3">
                {territories.map((t) => (
                  <li key={t.id} className="glass-soft p-4">
                    <div className="flex items-start gap-3">
                      <span
                        className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl"
                        style={{ background: `${t.color || color}1f`, color: t.color || color }}
                      >
                        <MapPin size={16} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-[13px] font-bold text-white">{t.name}</p>
                        <p dir="ltr" className="mt-0.5 text-right text-[10px] tracking-wide text-muted/80">
                          {t.area_label}
                        </p>
                        {t.note && <p className="mt-2 text-[11px] leading-6 text-muted">{t.note}</p>}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="hairline my-10" />

        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <SectionHeading kicker="املاک کلن" title="خانه‌های تحت مالکیت" />
            {houses.length === 0 ? (
              <EmptyState
                icon={Home}
                title="خانه‌ای ثبت نشده"
                desc="این کلن هنوز خانه‌ای در قلمروهای شهر به نام خود ثبت نکرده است."
              />
            ) : (
              <ul className="flex flex-col gap-2">
                {houses.map((h) => (
                  <li key={h.id} className="glass-soft flex items-center justify-between gap-3 p-3">
                    <span className="min-w-0">
                      <span className="block truncate text-[12px] font-bold text-white">{h.name}</span>
                      <span className="mt-0.5 block truncate text-[10px] text-muted">
                        {h.territory_name || 'بدون قلمرو'} {h.house_number ? `· #${h.house_number}` : ''}
                      </span>
                    </span>
                    <span className="shrink-0 text-left">
                      <span className="block text-[10px] text-muted">قدرت</span>
                      <span className="text-[12px] font-extrabold tabular-nums" style={{ color }}>
                        {faNum(h.power)}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div>
            <SectionHeading kicker="تاریخچه نبرد" title="جنگ‌های اخیر" />
            {wars.length === 0 ? (
              <EmptyState
                icon={Swords}
                title="جنگی ثبت نشده"
                desc="این کلن هنوز در هیچ نبردی شرکت نکرده است."
                action={
                  <Link href="/wars" className="btn btn-ghost btn-sm">
                    همه جنگ‌ها
                  </Link>
                }
              />
            ) : (
              <div className="grid gap-2.5">
                {wars.slice(0, 3).map((war) => (
                  <WarCard key={war.id} war={war} variant={war.status === 'finished' ? 'previous' : 'upcoming'} />
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="hairline my-10" />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="inline-flex items-center gap-2 text-[12px] text-muted">
            <LayoutGrid size={15} className="text-cyan1" />
            سایر گروه‌های شهر را هم در اومگا ببینید.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <Link href="/gangs" className="btn btn-ghost btn-sm">
              همه گنگ‌ها
            </Link>
            <Link href="/players" className="btn btn-ghost btn-sm">
              لیدربورد بازیکنان
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
