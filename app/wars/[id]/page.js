import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  Swords,
  MapPin,
  Home,
  CalendarClock,
  Trophy,
  Users,
  ChevronRight,
  ScrollText,
  Flag,
} from 'lucide-react';
import { BackLink, StatusPill, SectionHeading, EmptyState } from '@/components/ui';
import { getWar } from '@/lib/clans';
import { faNum, formatDateTime } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { id } = await params;
  const data = await getWar(id);
  if (!data) return { title: 'جنگ پیدا نشد' };
  return {
    title: `جنگ ${data.war.attacker_name} و ${data.war.defender_name}`,
    description: `جزئیات نبرد بر سر ${data.war.territory_name || 'قلمرو'}`,
  };
}

export default async function WarDetailPage({ params }) {
  const { id } = await params;
  const data = await getWar(id);
  if (!data) notFound();
  const { war, participants, results } = data;
  const finished = war.status === 'finished';

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/5 pb-8 pt-8 md:pb-12 md:pt-12">
        <div className="pointer-events-none absolute inset-0">
          <div
            aria-hidden
            className="absolute inset-0 opacity-70"
            style={{
              background: `radial-gradient(40rem 20rem at 80% 0%, ${war.attacker_color || '#75A7FF'}22, transparent 65%),
                           radial-gradient(40rem 20rem at 15% 100%, ${war.defender_color || '#8E5BD9'}22, transparent 65%)`,
            }}
          />
        </div>
        <div className="wrap relative">
          <div className="flex items-center justify-between gap-3">
            <BackLink href="/wars?tab=previous" label="بازگشت به جنگ‌ها" />
            <StatusPill status={war.status} />
          </div>

          <div className="mt-6 flex items-center gap-3 md:gap-6">
            <div className="min-w-0 flex-1 text-center">
              <p className="text-[10px] font-bold text-muted">مهاجم</p>
              <h1 className="mt-1 truncate text-lg font-extrabold text-white md:text-2xl">{war.attacker_name}</h1>
              <p className="mt-0.5 text-[11px] text-muted" style={{ color: war.attacker_color }}>
                {war.attacker_tag || ''}
              </p>
            </div>

            <div className="shrink-0 text-center">
              <div className="grid h-12 w-12 place-items-center rounded-2xl border border-cyan1/30 bg-cyan1/10 text-cyan1 md:h-14 md:w-14">
                <Swords size={22} />
              </div>
              {finished && (
                <p className="mt-2 text-lg font-extrabold tabular-nums text-white md:text-2xl">
                  {faNum(war.attacker_score)} <span className="text-muted/50">-</span>{' '}
                  {faNum(war.defender_score)}
                </p>
              )}
            </div>

            <div className="min-w-0 flex-1 text-center">
              <p className="text-[10px] font-bold text-muted">مدافع</p>
              <h1 className="mt-1 truncate text-lg font-extrabold text-white md:text-2xl">{war.defender_name}</h1>
              <p className="mt-0.5 text-[11px]" style={{ color: war.defender_color }}>
                {war.defender_tag || ''}
              </p>
            </div>
          </div>

          {finished && war.winner_name && (
            <div className="mt-5 flex justify-center">
              <span
                className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[12px] font-extrabold"
                style={{
                  color: war.winner_color || '#F5C34D',
                  borderColor: `${war.winner_color || '#F5C34D'}55`,
                  background: `${war.winner_color || '#F5C34D'}18`,
                }}
              >
                <Trophy size={14} /> برنده نبرد: {war.winner_name}
              </span>
            </div>
          )}
        </div>
      </section>

      <section className="wrap py-8 md:py-12">
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="glass p-4 md:p-5">
            <h2 className="text-sm font-extrabold text-white">اطلاعات نبرد</h2>
            <dl className="mt-4 space-y-3 text-[12px]">
              <Row icon={MapPin} label="قلمرو هدف" value={war.territory_name || '—'} hint={war.territory_zone} />
              <Row icon={Home} label="خانه درگیر" value={war.house_name ? `${war.house_name}${war.house_number ? ` #${war.house_number}` : ''}` : '—'} />
              <Row icon={CalendarClock} label="زمان برگزاری" value={formatDateTime(war.scheduled_at)} />
              <Row icon={Flag} label="وضعیت" value={<StatusPill status={war.status} />} />
            </dl>
            <div className="mt-4 flex flex-wrap gap-2">
              <Link href={`/gangs/${war.attacker_slug || ''}`} className="btn btn-ghost btn-sm">
                کلن مهاجم
              </Link>
              <Link href="/wars" className="btn btn-ghost btn-sm">
                همه جنگ‌ها
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2">
            <SectionHeading kicker="ترکیب نبرد" title="شرکت‌کنندگان" />
            {participants.length === 0 ? (
              <EmptyState icon={Users} title="شرکت‌کننده‌ای ثبت نشده" desc="ترکیب اعضای هر کلن پیش از شروع نبرد ثبت می‌شود." />
            ) : (
              <div className="grid gap-2.5 sm:grid-cols-2">
                {participants.map((p) => (
                  <div key={p.id} className="glass-soft flex items-center justify-between gap-3 p-3">
                    <span className="flex min-w-0 items-center gap-2">
                      <span
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-[11px] font-extrabold"
                        style={{
                          color: p.gang_color,
                          background: `${p.gang_color}1f`,
                          border: `1px solid ${p.gang_color}44`,
                        }}
                      >
                        {(p.gang_name || 'C').slice(0, 2)}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-[12px] font-bold text-white">{p.gang_name}</span>
                        <span className="mt-0.5 block text-[10px] text-muted">{faNum(p.members_count)} عضو</span>
                      </span>
                    </span>
                    <span className="text-sm font-extrabold tabular-nums" style={{ color: p.gang_color }}>
                      {faNum(p.score)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-6">
              <SectionHeading kicker="آرشیو" title="سوابق و یادداشت‌های مدیریت" />
              {results.length === 0 && !war.notes ? (
                <EmptyState icon={ScrollText} title="سابقه‌ای ثبت نشده" desc="پس از پایان نبرد، نتیجه و یادداشت مدیران این‌جا ثبت می‌شود." />
              ) : (
                <div className="space-y-2.5">
                  {war.notes && (
                    <p className="glass-soft p-3 text-[12px] leading-7 text-muted">
                      <b className="text-white/85">یادداشت نبرد: </b>
                      {war.notes}
                    </p>
                  )}
                  {results.map((r) => (
                    <div key={r.id} className="glass-soft flex items-center justify-between gap-3 p-3 text-[11px]">
                      <span className="text-muted">
                        نتیجه ثبت‌شده: {faNum(r.score_attacker)} - {faNum(r.score_defender)}
                        {r.notes ? ` · ${r.notes}` : ''}
                      </span>
                      <span className="shrink-0 text-[10px] text-muted/70">{formatDateTime(r.recorded_at)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="hairline my-10" />
        <Link href="/wars?tab=previous" className="btn btn-ghost btn-sm">
          <ChevronRight size={14} /> بازگشت به تاریخچه جنگ‌ها
        </Link>
      </section>
    </>
  );
}

function Row({ icon: Icon, label, value, hint }) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-white/6 pb-2.5 last:border-0 last:pb-0">
      <dt className="flex shrink-0 items-center gap-1.5 text-muted">
        <Icon size={13} className="text-cyan1/70" />
        {label}
      </dt>
      <dd className="text-left font-semibold text-white/90">
        {value}
        {hint ? <span className="mt-0.5 block text-[10px] font-normal text-muted">{hint}</span> : null}
      </dd>
    </div>
  );
}
