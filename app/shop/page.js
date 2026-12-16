import { PageHeader } from '@/components/ui';
import ShopGrid from '@/components/ShopGrid';
import { getShopItems } from '@/lib/data';
import { getCurrentUser } from '@/lib/auth';
import { Info } from 'lucide-react';

export const metadata = {
  title: 'فروشگاه شهر',
  description: 'خودرو، پت، آیتم و بسته‌های شهر اومگا با اقتصاد پویا.',
};

export default async function ShopPage() {
  const [items, user] = await Promise.all([getShopItems(), getCurrentUser()]);

  return (
    <>
      <PageHeader
        kicker="اقتصاد شهر"
        title="فروشگاه اومگا"
        desc="خودرو، پت، آیتم و بسته‌های ویژه. هر سفارش به‌صورت تیکت برای تیم پشتیبانی ثبت می‌شود و پس از هماهنگی پرداخت تحویل داده می‌شود."
      />

      <section className="wrap py-8 md:py-12">
        <div className="mb-6 flex items-start gap-2 rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3 text-[11px] leading-6 text-muted">
          <Info size={15} className="mt-0.5 shrink-0 text-cyan1" />
          پرداخت آنلاین در این نسخه فعال نیست؛ سفارش شما به‌صورت تیکت ثبت می‌شود تا تیم پشتیبانی
          مراحل پرداخت و تحویل درون‌بازی را هماهنگ کند.
        </div>
        <ShopGrid items={items} user={user} />
      </section>
    </>
  );
}
