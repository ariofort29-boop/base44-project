import Link from 'next/link';
import { Swords, Search, History, CalendarClock, Trophy, ShieldAlert } from 'lucide-react';
import { PageHeader, StatCard, SectionHeading, EmptyState } from '@/components/ui';
import CommunityTabs from '@/components/CommunityTabs';
import WarCard from '@/components/WarCard';
import { getWars, getWarStats } from '@/lib/clans';
import { faNum } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'جنگ‌های کلن‌ها',
  description: 'جنگ‌های آینده و تاریخچه نبردهای کلن‌های شهر اومگا با نتیجه و قلمرو درگیر.',
};

export default async function WarsPage({ searchParams }) {
  const sp = await searchParams;
  const tab = sp?.tab === 'previous' ? 'previous' : 'upcoming';
  const q = typeof sp?.q === 'string' ? sp.q : '';

  const [wars, stats] = await Promise.all([getWars({ tab, search: q }), getWarStats()]);

  const tabs = [
    { key: 'upcoming', label: 'جنگ‌های آینده', href: '/wars', icon: CalendarClock },
    { key: 'previous', label: 'جنگ‌های گذشته', href: '/wars?tab=previous', icon: History },
  ];

  return (
    <>
      <PageHeader
        kicker="میدان نبرد"
        title="جنگ‌های کلن‌ها"
        desc="نبردهای برنامه‌ریزی‌شده و تاریخچه کامل جنگ‌های کلن‌های اومگا را ببینید."
      >
        <div className="mt-6">
          <CommunityTabs active="wars" />
        </div>
      </PageHeader>

      <section className="wrap py-8 md:py-12">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <StatCard label="جنگ‌های آینده" value={faNum(stats?.upcoming)} icon={CalendarClock} color="#F5C34D" />
          <StatCard label="جنگ‌های برگزارشده" value={faNum(stats?.finished)} icon={Trophy} color="#75A7FF" />
          <StatCard label="خانه‌های شهر" value={faNum(stats?.houses)} icon={Swords} color="#8E5BD9" />
          <StatCard label="خریدهای اجباری" value={faNum(stats?.forced)} icon={ShieldAlert} color="#FF5C7A" />
        </div>

        <div className="mt-10">
          <SectionHeading
            kicker="مدیریت نبردها"
            title={tab === 'previous' ? 'تاریخچه جنگ‌ها' : 'جنگ‌های پیش‌رو'}
            desc={
              tab === 'previous'
                ? 'نتیجه نهایی، برنده و قلمرو درگیر هر نبرد گذشته.'
                : 'نبردهای زمان‌بندی‌شده میان کلن‌ها روی قلمروهای شهر.'
            }
          />

          <div className="mb-5 flex flex-col gap-2.5 md:flex-row md:items-center md:justify-between">
            <div className="no-scrollbar flex gap-1.5 overflow-x-auto rounded-2xl border border-white/8 bg-white/[0.03] p-1.5">
              {tabs.map(({ key, label, href, icon: Icon }) => (
                <Link
                  key={key}
                  href={href}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-4 py-2 text-[12px] font-semibold transition-all ${
                    tab === key
                      ? 'bg-cyan1/15 text-cyan1 shadow-[inset_0_0_0_1px_rgba(117,167,255,0.35)]'
                      : 'text-muted hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon size={14} /> {label}
                </Link>
              ))}
            </div>

            <form action="/wars" method="get" className="flex items-center gap-2">
              <input type="hidden" name="tab" value={tab} />
              <div className="relative flex-1">
                <Search size={15} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  name="q"
                  defaultValue={q}
                  placeholder="جستجوی کلن یا قلمرو…"
                  className="field pr-9 md:w-56"
                  aria-label="جستجوی جنگ"
                />
              </div>
              <button type="submit" className="btn btn-ghost btn-sm">
                جستجو
              </button>
            </form>
          </div>

          {wars.length === 0 ? (
            <EmptyState
              icon={Swords}
              title={tab === 'previous' ? 'جنگی برگزار نشده است' : 'جنگ آینده‌ای ثبت نشده'}
              desc={
                tab === 'previous'
                  ? 'به محض پایان اولین نبرد، نتیجه آن در این بخش ثبت می‌شود.'
                  : 'مدیران می‌توانند از پنل مدیریت جنگ تازه‌ای زمان‌بندی کنند.'
              }
              action={
                <Link href="/gangs" className="btn btn-ghost btn-sm">
                  رده‌بندی کلن‌ها
                </Link>
              }
            />
          ) : (
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {wars.map((war) => (
                <WarCard key={war.id} war={war} variant={tab === 'upcoming' ? 'upcoming' : 'previous'} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
