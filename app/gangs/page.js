import Link from 'next/link';
import { Users, Swords, UserPlus, LayoutGrid } from 'lucide-react';
import { PageHeader, StatCard, SectionHeading, EmptyState } from '@/components/ui';
import CommunityTabs from '@/components/CommunityTabs';
import GangCard from '@/components/GangCard';
import { getGangs } from '@/lib/data';
import { faNum } from '@/lib/utils';

export const metadata = {
  title: 'گنگ‌ها',
  description: 'گنگ‌ها و قلمروهای فعال شهر اومگا؛ لیدرها، اعضا و وضعیت هر گروه را ببینید.',
};

export default async function GangsPage() {
  const gangs = await getGangs();

  const totalMembers = gangs.reduce((sum, g) => sum + Number(g.members_count || 0), 0);
  const recruiting = gangs.filter((g) => g.status === 'recruiting').length;

  return (
    <>
      <PageHeader
        kicker="گنگ‌های شهر"
        title="گنگ‌ها و قلمروهای اومگا"
        desc="گروه‌های خیابانی شهر، لیدرها و محدوده نفوذشان را بشناسید؛ از گنگ‌های تازه‌تأسیس تا قدرت‌های قدیمی اومگا."
      >
        <div className="mt-6">
          <CommunityTabs active="gangs" />
        </div>
      </PageHeader>

      <section className="wrap py-8 md:py-12">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          <StatCard label="تعداد گنگ‌ها" value={faNum(gangs.length)} icon={Swords} color="#A98AFF" />
          <StatCard label="مجموع اعضا" value={faNum(totalMembers)} icon={Users} color="#18D8F2" />
          <StatCard
            label="گنگ‌های در حال جذب"
            value={faNum(recruiting)}
            hint="عضویت‌گیری باز است"
            icon={UserPlus}
            color="#F6D34D"
          />
        </div>

        <div className="mt-10">
          <SectionHeading
            kicker="فهرست گروه‌ها"
            title="گنگ‌های فعال شهر"
            desc="روی هر گنگ بزنید تا اعضا، قلمروها و جزئیات آن را ببینید."
            action={
              gangs.length > 0 ? (
                <Link href="/recruitment" className="btn btn-ghost btn-sm">
                  <UserPlus size={15} /> آگهی عضویت‌گیری
                </Link>
              ) : null
            }
          />

          {gangs.length === 0 ? (
            <EmptyState
              icon={LayoutGrid}
              title="هنوز گنگی ثبت نشده است"
              desc="به محض ثبت گروه‌های شهر، فهرست گنگ‌ها این‌جا به‌روز می‌شود."
              action={
                <Link href="/recruitment" className="btn btn-primary btn-sm">
                  مشاهده آگهی‌های عضویت
                </Link>
              }
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {gangs.map((gang, i) => (
                <div key={gang.id} className="h-full animate-fadeUp" style={{ animationDelay: `${i * 60}ms` }}>
                  <GangCard gang={gang} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
