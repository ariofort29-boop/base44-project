import Link from 'next/link';
import { Search, SlidersHorizontal, Users, Swords, Home, Zap, LayoutGrid, ChevronRight, ChevronLeft } from 'lucide-react';
import { PageHeader, StatCard, SectionHeading, EmptyState } from '@/components/ui';
import CommunityTabs from '@/components/CommunityTabs';
import { ClanPodiumCard, ClanRankRow } from '@/components/ClanRankCard';
import { getClanRanking, getClanOverview, CLAN_SORT_OPTIONS } from '@/lib/clans';
import { faNum } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'رده‌بندی کلن‌ها',
  description: 'جدول کامل رده‌بندی کلن‌های شهر اومگا بر اساس قدرت، خانه‌ها، اعضا و بردهای جنگ.',
};

export default async function GangsPage({ searchParams }) {
  const sp = await searchParams;
  const q = typeof sp?.q === 'string' ? sp.q : '';
  const sort = typeof sp?.sort === 'string' ? sp.sort : 'rank';
  const page = Math.max(1, Number(sp?.page) || 1);

  const [{ rows, total, pages }, overview] = await Promise.all([
    getClanRanking({ search: q, sort, page, perPage: 9 }),
    getClanOverview(),
  ]);

  const showPodium = page === 1 && !q && sort === 'rank' && rows.length >= 3;
  const podium = showPodium ? rows.slice(0, 3) : [];
  const list = showPodium ? rows.slice(3) : rows;

  const pageHref = (n) => {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (sort !== 'rank') params.set('sort', sort);
    if (n > 1) params.set('page', String(n));
    const qs = params.toString();
    return qs ? `/gangs?${qs}` : '/gangs';
  };

  return (
    <>
      <PageHeader
        kicker="رده‌بندی کلن‌ها"
        title="قدرت‌های شهر اومگا"
        desc="رتبه هر کلن به‌صورت خودکار از روی قدرت خانه‌ها و قلمروها، تعداد اعضا و نتیجه جنگ‌ها محاسبه می‌شود."
      >
        <div className="mt-6">
          <CommunityTabs active="gangs" />
        </div>
      </PageHeader>

      <section className="wrap py-8 md:py-12">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <StatCard label="کلن‌های ثبت‌شده" value={faNum(overview?.clans)} icon={Swords} color="#8E5BD9" />
          <StatCard label="قلمروها" value={faNum(overview?.territories)} icon={LayoutGrid} color="#588CE2" />
          <StatCard label="خانه‌ها" value={faNum(overview?.houses)} icon={Home} color="#75A7FF" />
          <StatCard label="مجموع قدرت" value={faNum(overview?.house_power)} icon={Zap} color="#F5C34D" />
        </div>

        <div className="mt-10">
          <SectionHeading
            kicker="جدول رده‌بندی"
            title="رده‌بندی زنده کلن‌ها"
            desc={`${faNum(total)} کلن در رده‌بندی ثبت شده‌اند؛ رتبه‌ها با تغییر خانه‌ها و قلمروها به‌روز می‌شوند.`}
          />

          <form action="/gangs" method="get" className="glass mb-6 flex flex-col gap-2.5 p-3 md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search size={15} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted" />
              <input
                name="q"
                defaultValue={q}
                placeholder="جستجوی نام کلن، تگ یا لیدر…"
                className="field pr-9"
                aria-label="جستجوی کلن"
              />
            </div>
            <div className="flex items-center gap-2.5">
              <SlidersHorizontal size={15} className="text-muted" />
              <select name="sort" defaultValue={sort} className="field md:w-40" aria-label="ترتیب نمایش">
                {CLAN_SORT_OPTIONS.map((o) => (
                  <option key={o.key} value={o.key}>
                    مرتب‌سازی: {o.label}
                  </option>
                ))}
              </select>
              <button type="submit" className="btn btn-primary btn-sm">
                اعمال
              </button>
            </div>
          </form>

          {rows.length === 0 ? (
            <EmptyState
              icon={Users}
              title="کلنی پیدا نشد"
              desc="عبارت جستجو را تغییر دهید یا فیلترها را پاک کنید."
              action={
                <Link href="/gangs" className="btn btn-ghost btn-sm">
                  نمایش همه کلن‌ها
                </Link>
              }
            />
          ) : (
            <>
              {podium.length > 0 && (
                <div className="mb-5 grid gap-3 md:grid-cols-3">
                  {podium.map((clan, i) => (
                    <ClanPodiumCard key={clan.id} clan={clan} position={i + 1} />
                  ))}
                </div>
              )}

              {list.length > 0 && (
                <div className="grid gap-2.5">
                  {list.map((clan) => (
                    <ClanRankRow key={clan.id} clan={clan} />
                  ))}
                </div>
              )}

              {pages > 1 && (
                <nav className="mt-6 flex items-center justify-center gap-2" aria-label="صفحه‌بندی رده‌بندی">
                  <Link
                    href={pageHref(Math.max(1, page - 1))}
                    aria-disabled={page === 1}
                    className={`btn btn-ghost btn-sm ${page === 1 ? 'pointer-events-none opacity-40' : ''}`}
                  >
                    <ChevronRight size={14} /> قبلی
                  </Link>
                  {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                    <Link
                      key={n}
                      href={pageHref(n)}
                      aria-current={n === page ? 'page' : undefined}
                      className={`grid h-9 w-9 place-items-center rounded-xl border text-[12px] font-bold transition-colors ${
                        n === page
                          ? 'border-cyan1/50 bg-cyan1/15 text-cyan1'
                          : 'border-white/10 bg-white/[0.03] text-muted hover:text-white'
                      }`}
                    >
                      {faNum(n)}
                    </Link>
                  ))}
                  <Link
                    href={pageHref(Math.min(pages, page + 1))}
                    aria-disabled={page === pages}
                    className={`btn btn-ghost btn-sm ${page === pages ? 'pointer-events-none opacity-40' : ''}`}
                  >
                    بعدی <ChevronLeft size={14} />
                  </Link>
                </nav>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
