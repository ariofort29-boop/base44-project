import { PageHeader } from '@/components/ui';
import CommunityTabs from '@/components/CommunityTabs';
import PlayersExplorer from '@/components/PlayersExplorer';
import { getPlayers, getGangs, getDepartments } from '@/lib/data';

export const metadata = {
  title: 'بازیکنان و لیدربورد',
  description: 'بازیکنان فعال اومگا را جست‌وجو کنید و لیدربورد ساعت بازی، سطح، ثروت و ایونت‌ها را ببینید.',
};

const SORTS = ['hours', 'level', 'wealth', 'events'];

export default async function PlayersPage({ searchParams }) {
  const sp = await searchParams;
  const search = typeof sp?.search === 'string' ? sp.search.trim() : '';
  const sort = SORTS.includes(sp?.sort) ? sp.sort : 'hours';
  const gangId = typeof sp?.gang === 'string' && sp.gang ? sp.gang : '';
  const departmentId = typeof sp?.dept === 'string' && sp.dept ? sp.dept : '';

  const [rows, gangs, departments] = await Promise.all([
    getPlayers({ search, sort, gangId, departmentId }),
    getGangs(),
    getDepartments(),
  ]);

  return (
    <>
      <PageHeader
        kicker="کامیونیتی"
        title="بازیکنان و لیدربورد"
        desc="بازیکنان اومگا را جست‌وجو کنید، بر اساس ساعت بازی، سطح، ثروت یا ایونت‌ها رتبه‌بندی کنید و پروفایل هر بازیکن را ببینید."
      >
        <div className="mt-6">
          <CommunityTabs active="players" />
        </div>
      </PageHeader>

      <section className="wrap py-8 pb-16 md:py-12">
        <PlayersExplorer
          rows={rows}
          gangs={gangs}
          departments={departments}
          search={search}
          sort={sort}
          gangId={gangId}
          departmentId={departmentId}
        />
      </section>
    </>
  );
}
