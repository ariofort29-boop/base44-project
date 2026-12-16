import { q } from '@/lib/db';
import ResourceManager from '@/components/admin/ResourceManager';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'گالری | پنل مدیریت' };

export default async function AdminGalleryPage() {
  const rows = await q(
    `SELECT id, title, category, media_type, url, thumb_url, created_at
       FROM gallery ORDER BY created_at DESC LIMIT 300`
  );

  return (
    <div className="space-y-6">
      <header>
        <span className="kicker">مدیریت اومگا</span>
        <h1 className="mt-3 text-2xl font-extrabold text-white md:text-3xl">گالری</h1>
        <p className="mt-2 max-w-xl text-[13px] leading-7 text-muted">
          مدیریت تصاویر و ویدیوهای گالری اومگا؛ دسته‌بندی و پیش‌نمایش رسانه‌ها.
        </p>
      </header>

      <ResourceManager
        resource="gallery"
        title="فهرست رسانه‌ها"
        description="برای ویدیوها حتماً نوع رسانه را «ویدیو» انتخاب کنید تا در سایت درست نمایش داده شود."
        initialRows={rows}
        columns={[
          { key: 'id', label: 'شناسه', type: 'num' },
          { key: 'thumb_url', label: 'پیش‌نمایش', type: 'image' },
          { key: 'title', label: 'عنوان' },
          { key: 'category', label: 'دسته' },
          { key: 'media_type', label: 'نوع رسانه' },
          { key: 'created_at', label: 'تاریخ', type: 'date' },
        ]}
        fields={[
          { key: 'title', label: 'عنوان', type: 'text' },
          {
            key: 'category',
            label: 'دسته',
            type: 'select',
            options: [
              { value: 'environment', label: 'محیط شهر' },
              { value: 'events', label: 'ایونت‌ها' },
              { value: 'players', label: 'بازیکنان' },
              { value: 'videos', label: 'ویدیوها' },
            ],
          },
          {
            key: 'media_type',
            label: 'نوع رسانه',
            type: 'select',
            options: [
              { value: 'image', label: 'تصویر' },
              { value: 'video', label: 'ویدیو' },
            ],
          },
          { key: 'url', label: 'لینک فایل', type: 'url' },
          { key: 'thumb_url', label: 'لینک بندانگشتی', type: 'url' },
        ]}
      />
    </div>
  );
}
