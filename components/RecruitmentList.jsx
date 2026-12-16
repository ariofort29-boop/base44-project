'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, RotateCcw } from 'lucide-react';
import RecruitmentCard from '@/components/RecruitmentCard';
import ApplyModal from '@/components/ApplyModal';
import { EmptyState } from '@/components/ui';
import { faNum } from '@/lib/utils';

export default function RecruitmentList({ ads, user, hasFilters }) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(null);

  const openModal = (ad) => {
    setSelected(ad);
    setOpen(true);
  };

  return (
    <>
      <p className="mb-4 text-xs text-muted">
        {ads.length > 0
          ? `${faNum(ads.length)} آگهی فعال در این بخش`
          : 'هیچ آگهی برای نمایش وجود ندارد'}
      </p>

      {ads.length === 0 ? (
        <EmptyState
          icon={Search}
          title="آگهی‌ای پیدا نشد"
          desc="با این جستجو یا فیلتر هیچ آگهی عضویت‌گیری‌ای یافت نشد. عبارت دیگری را امتحان کنید یا فیلترها را حذف کنید."
          action={
            <Link href="/recruitment" className="btn btn-ghost btn-sm">
              <RotateCcw size={14} />
              حذف فیلترها
            </Link>
          }
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ads.map((ad) => (
            <RecruitmentCard key={ad.id} ad={ad} onApply={openModal} />
          ))}
        </div>
      )}

      <ApplyModal
        open={open}
        onClose={() => setOpen(false)}
        ads={selected ? [selected] : []}
        defaultAdId={selected ? selected.id : null}
        user={user}
      />
    </>
  );
}