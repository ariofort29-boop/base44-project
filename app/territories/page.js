import Link from 'next/link';
import { PageHeader, StatCard, SectionHeading } from '@/components/ui';
import CommunityTabs from '@/components/CommunityTabs';
import CityMap from '@/components/CityMap';
import { getMapData, getClanOverview } from '@/lib/clans';
import { faNum } from '@/lib/utils';
import { MapPinned, Swords, Home, Zap, Flame } from 'lucide-react';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'نقشه قلمرو شهر',
  description: 'نقشه تعاملی قلمروها، خانه‌ها و کلن‌های شهر اومگا با قدرت و سطح هر قلمرو.',
};

export default async function TerritoriesPage() {
  const [data, overview] = await Promise.all([getMapData(), getClanOverview()]);

  return (
    <>
      <PageHeader
        kicker="نقشه شهر"
        title="نقشه تعاملی قلمروها"
        desc="قلمروها، خانه‌ها و مقر کلن‌ها را روی نقشه شهر ببینید؛ بزرگ‌نمایی کنید و روی هر نقطه بزنید."
      >
        <div className="mt-6">
          <CommunityTabs active="territories" />
        </div>
      </PageHeader>

      <section className="wrap py-8 md:py-12">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <StatCard label="قلمروهای ثبت‌شده" value={faNum(overview?.territories)} icon={MapPinned} />
          <StatCard label="کلن‌های فعال" value={faNum(overview?.clans)} icon={Swords} color="#A98AFF" />
          <StatCard label="خانه‌های شهر" value={faNum(overview?.houses)} icon={Home} color="#69A8FF" />
          <StatCard label="مجموع قدرت" value={faNum(overview?.house_power)} icon={Zap} color="#F6D34D" />
        </div>

        <div className="mt-10">
          <SectionHeading
            kicker="نقشه زنده"
            title="نقشه ماهواره‌ای اومگا"
            desc="لایه‌ها را روشن و خاموش کنید، کلن مورد نظر را فیلتر کنید و جزئیات هر قلمرو را ببینید."
            action={
              <Link href="/gangs" className="btn btn-ghost btn-sm">
                <Flame size={15} /> رده‌بندی کلن‌ها
              </Link>
            }
          />
          <CityMap data={data} />
        </div>
      </section>
    </>
  );
}
