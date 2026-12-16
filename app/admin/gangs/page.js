import { q } from '@/lib/db';
import ResourceManager from '@/components/admin/ResourceManager';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'گنگ‌ها | پنل مدیریت' };

export default async function AdminGangsPage() {
  const rows = await q(
    `SELECT id, slug, name, leader, members_count, status, color, description, image_url, logo_url, created_at
       FROM gangs ORDER BY members_count DESC LIMIT 300`
  );

  return (
    <div className="space-y-6">
      <header>
        <span className="kicker">مدیریت اومگا</span>
        <h1 className="mt-3 text-2xl font-extrabold text-white md:text-3xl">گنگ‌ها</h1>
        <p className="mt-2 max-w-xl text-[13px] leading-7 text-muted">
          مدیریت گروه‌های غیرقانون شهر اومگا؛ رنگ، رهبر، تعداد اعضا و وضعیت جذب.
        </p>
      </header>

      <ResourceManager
        resource="gangs"
        title="فهرست گنگ‌ها"
        description="رنگ هر گنگ به‌صورت کد هگز (مثلاً #75A7FF) وارد می‌شود."
        initialRows={rows}
        columns={[
          { key: 'id', label: 'شناسه', type: 'num' },
          { key: 'logo_url', label: 'لوگو', type: 'image' },
          { key: 'name', label: 'نام گنگ' },
          { key: 'leader', label: 'رهبر' },
          { key: 'members_count', label: 'اعضا', type: 'num' },
          { key: 'status', label: 'وضعیت', type: 'status' },
          { key: 'color', label: 'رنگ', type: 'color' },
        ]}
        fields={[
          { key: 'slug', label: 'اسلاگ', type: 'text', placeholder: 'lost-boys' },
          { key: 'name', label: 'نام گنگ', type: 'text' },
          { key: 'leader', label: 'رهبر', type: 'text' },
          { key: 'members_count', label: 'تعداد اعضا', type: 'number' },
          {
            key: 'status',
            label: 'وضعیت',
            type: 'select',
            options: [
              { value: 'active', label: 'فعال' },
              { value: 'inactive', label: 'غیرفعال' },
              { value: 'recruiting', label: 'در حال جذب' },
            ],
          },
          { key: 'color', label: 'رنگ (هگز)', type: 'text', placeholder: '#75A7FF' },
          { key: 'tag', label: 'تگ کلن', type: 'text', placeholder: 'BSN' },
          { key: 'level', label: 'سطح کلن', type: 'number' },
          { key: 'logo_url', label: 'لوگو (لینک)', type: 'url' },
          { key: 'image_url', label: 'تصویر (لینک)', type: 'url' },
          { key: 'description', label: 'توضیحات', type: 'textarea' },
        ]}
      />
    </div>
  );
}
