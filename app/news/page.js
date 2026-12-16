import { PageHeader, EmptyState } from '@/components/ui';
import { getNews } from '@/lib/data';
import { formatDate } from '@/lib/utils';
import { Newspaper } from 'lucide-react';

export const metadata = {
  title: 'اخبار و اطلاعیه‌ها',
  description: 'آخرین اخبار، به‌روزرسانی‌ها و اطلاعیه‌های شهر اومگا.',
};

export default async function NewsPage() {
  const news = await getNews(50);

  return (
    <>
      <PageHeader
        kicker="اخبار"
        title="اطلاعیه‌های شهر"
        desc="به‌روزرسانی‌ها، ایونت‌ها و تغییرات مهم شهر اومگا."
      />
      <section className="wrap py-10 md:py-14">
        {news.length === 0 ? (
          <EmptyState icon={Newspaper} title="هنوز خبری منتشر نشده است" desc="به‌زودی اخبار شهر در این صفحه منتشر می‌شود." />
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {news.map((n) => (
              <article key={n.id} className="glass overflow-hidden">
                <img
                  src={n.image_url || '/images/city-street.jpg'}
                  alt={n.title}
                  className="h-44 w-full object-cover"
                />
                <div className="p-5">
                  <p className="text-[10px] text-muted">{formatDate(n.published_at)}</p>
                  <h2 className="mt-2 text-sm font-bold text-white">{n.title}</h2>
                  <p className="mt-2 text-[11.5px] leading-7 text-muted">{n.body}</p>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
