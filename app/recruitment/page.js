import { Suspense } from 'react';
import { Megaphone } from 'lucide-react';
import { getRecruitmentAds } from '@/lib/data';
import { getCurrentUser } from '@/lib/auth';
import { PageHeader } from '@/components/ui';
import CommunityTabs from '@/components/CommunityTabs';
import RecruitmentFilters from '@/components/RecruitmentFilters';
import RecruitmentList from '@/components/RecruitmentList';

export const metadata = {
  title: 'آگهی‌های عضویت‌گیری',
  description: 'فرصت‌های عضویت در گنگ‌ها و جاب‌های مختلف شهر اومگا.',
};

export default async function RecruitmentPage({ searchParams }) {
  const params = await searchParams;
  const type = params?.type === 'gang' || params?.type === 'job' ? params.type : undefined;
  const q = typeof params?.q === 'string' ? params.q.trim() : undefined;

  const [ads, user] = await Promise.all([
    getRecruitmentAds({ type, search: q }),
    getCurrentUser().catch(() => null),
  ]);

  return (
    <>
      <PageHeader
        kicker="فرصت‌های شهر"
        title="آگهی‌های عضویت‌گیری"
        desc="فرصت‌های عضویت در گنگ‌ها و جاب‌های مختلف شهر"
      >
        <div className="mt-5">
          <CommunityTabs active="ads" />
        </div>
      </PageHeader>

      <section className="wrap py-8 md:py-10">
        <Suspense
          fallback={
            <div className="glass mb-6 flex flex-col gap-3 rounded-2xl p-3 md:flex-row md:items-center">
              <div className="skeleton h-10 flex-1" />
              <div className="skeleton h-10 w-44" />
            </div>
          }
        >
          <RecruitmentFilters />
        </Suspense>
        <RecruitmentList ads={ads} user={user} hasFilters={Boolean(type || q)} />
      </section>
    </>
  );
}