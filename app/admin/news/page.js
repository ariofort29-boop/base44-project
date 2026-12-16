import { q } from '@/lib/db';
import ResourceManager from '@/components/admin/ResourceManager';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'اخبار | پنل مدیریت' };

export default async function AdminNewsPage() {
  const rows = await q(
    `SELECT id, title, body, image_url, published_at
       FROM news ORDER BY published_at DESC LIMIT 300`
  );

  return (
    <div className="space-y-6">
      <header>
        <span className="kicker">مدیریت اومگا</span>
        <h1 className="mt-3 text-2xl font-extrabold text-white md:text-3xl">اخبار</h1>
        <p className="mt-2 max-w-xl text-[13px] leading-7 text-muted">
          انتشار و ویرایش اخبار و اطلاعیه‌های اومگا روی صفحه اصلی سایت.
        </p>
      </header>

      <ResourceManager
        resource="news"
        title="فهرست اخبار"
        description="اخبار جدیدتر بر اساس تاریخ انتشار در ابتدای صفحه اصلی نمایش داده می‌شوند."
        initialRows={rows}
        columns={[
          { key: 'id', label: 'شناسه', type: 'num' },
          { key: 'image_url', label: 'تصویر', type: 'image' },
          { key: 'title', label: 'عنوان' },
          { key: 'published_at', label: 'تاریخ انتشار', type: 'datetime' },
        ]}
        fields={[
          { key: 'title', label: 'عنوان خبر', type: 'text' },
          { key: 'image_url', label: 'تصویر (لینک)', type: 'url' },
          { key: 'body', label: 'متن خبر', type: 'textarea' },
        ]}
      />
    </div>
  );
}
