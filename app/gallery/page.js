import { PageHeader } from '@/components/ui';
import GalleryGrid from '@/components/GalleryGrid';
import { getGallery } from '@/lib/data';
import { faNum } from '@/lib/utils';

export const metadata = {
  title: 'گالری تصاویر و ویدئوها',
  description: 'تصاویر محیط بازی، ایونت‌ها، بازیکنان و ویدئوهای شهر اومگا.',
};

export default async function GalleryPage() {
  const items = await getGallery();

  return (
    <>
      <PageHeader
        kicker="گالری"
        title="شهر از نگاه بازیکنان"
        desc="تصاویر محیط بازی، ایونت‌ها و بازیکنان. برای دیدن تصویر در حالت تمام‌صفحه روی آن بزنید."
      >
        <p className="mt-4 text-[11px] text-muted">{faNum(items.length)} رسانه ثبت شده است.</p>
      </PageHeader>

      <section className="wrap py-8 md:py-12">
        <GalleryGrid items={items} />
      </section>
    </>
  );
}
