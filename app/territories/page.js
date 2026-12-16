import { PageHeader, StatCard, SectionHeading } from '@/components/ui';
import CommunityTabs from '@/components/CommunityTabs';
import TerritoryMap from '@/components/TerritoryMap';
import { getGangs, getTerritories } from '@/lib/data';
import { faNum } from '@/lib/utils';
import { MapPinned, Swords, Users } from 'lucide-react';

export const metadata = {
  title: 'قلمرو گنگ‌ها',
  description: 'محدوده نفوذ هر گنگ را روی نقشه شهر اومگا ببینید.',
};

export default async function TerritoriesPage() {
  const [gangs, territories] = await Promise.all([getGangs(), getTerritories()]);

  const totalMembers = gangs.reduce((sum, g) => sum + Number(g.members_count || 0), 0);

  return (
    <>
      <PageHeader
        kicker="نقشه شهر"
        title="قلمرو گنگ‌ها"
        desc="محدوده نفوذ هر گنگ را روی نقشه شهر ببینید."
      >
        <div className="mt-6">
          <CommunityTabs active="territories" />
        </div>
      </PageHeader>

      <section className="wrap py-8 md:py-12">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          <StatCard label="قلمروهای ثبت‌شده" value={faNum(territories.length)} icon={MapPinned} />
          <StatCard label="گنگ‌های صاحب قلمرو" value={faNum(gangs.length)} icon={Swords} color="#A98AFF" />
          <StatCard label="مجموع اعضای گنگ‌ها" value={faNum(totalMembers)} icon={Users} color="#69A8FF" />
        </div>

        <div className="mt-10">
          <SectionHeading
            kicker="نقشه زنده"
            title="نقشه شهر اومگا"
            desc="روی هر قلمرو بزنید تا جزئیات آن و گنگ صاحبش را ببینید."
          />
          <TerritoryMap gangs={gangs} territories={territories} />
        </div>
      </section>
    </>
  );
}
