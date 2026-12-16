import { q } from '@/lib/db';
import ResourceManager from '@/components/admin/ResourceManager';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'آگهی‌ها | پنل مدیریت' };

export default async function AdminRecruitmentPage() {
  const [rows, gangs, departments] = await Promise.all([
    q(
      `SELECT id, title, type, gang_id, department_id, description, requirements,
              capacity, filled, contact_name, image_url, status, published_at
         FROM recruitment_ads ORDER BY published_at DESC LIMIT 300`
    ),
    q('SELECT id, name FROM gangs ORDER BY name ASC'),
    q('SELECT id, name_fa FROM departments ORDER BY sort_order ASC'),
  ]);

  const gangOptions = gangs.map((g) => ({ value: g.id, label: g.name }));
  const departmentOptions = departments.map((d) => ({ value: d.id, label: d.name_fa }));

  return (
    <div className="space-y-6">
      <header>
        <span className="kicker">مدیریت اومگا</span>
        <h1 className="mt-3 text-2xl font-extrabold text-white md:text-3xl">آگهی‌های عضویت</h1>
        <p className="mt-2 max-w-xl text-[13px] leading-7 text-muted">
          مدیریت آگهی‌های جذب نیرو برای گنگ‌ها، ارگان‌ها و شغل‌های آزاد اومگا.
        </p>
      </header>

      <ResourceManager
        resource="recruitment"
        title="فهرست آگهی‌ها"
        description="ظرفیت باقی‌مانده از تفاضل «ظرفیت» و «پرشده» محاسبه می‌شود."
        initialRows={rows}
        columns={[
          { key: 'id', label: 'شناسه', type: 'num' },
          { key: 'title', label: 'عنوان آگهی' },
          { key: 'type', label: 'نوع' },
          { key: 'gang_id', label: 'گنگ', type: 'lookup', options: gangOptions },
          { key: 'department_id', label: 'ارگان', type: 'lookup', options: departmentOptions },
          { key: 'capacity', label: 'ظرفیت', type: 'num' },
          { key: 'filled', label: 'پرشده', type: 'num' },
          { key: 'status', label: 'وضعیت', type: 'status' },
          { key: 'published_at', label: 'تاریخ انتشار', type: 'date' },
        ]}
        fields={[
          { key: 'title', label: 'عنوان آگهی', type: 'text' },
          {
            key: 'type',
            label: 'نوع آگهی',
            type: 'select',
            options: [
              { value: 'gang', label: 'گنگ' },
              { value: 'job', label: 'شغل' },
            ],
          },
          { key: 'gang_id', label: 'گنگ مرتبط', type: 'select', options: gangOptions },
          { key: 'department_id', label: 'ارگان مرتبط', type: 'select', options: departmentOptions },
          { key: 'capacity', label: 'ظرفیت', type: 'number' },
          { key: 'filled', label: 'پرشده', type: 'number' },
          { key: 'contact_name', label: 'نام رابط', type: 'text' },
          { key: 'image_url', label: 'تصویر (لینک)', type: 'url' },
          {
            key: 'status',
            label: 'وضعیت',
            type: 'select',
            options: [
              { value: 'open', label: 'باز' },
              { value: 'closed', label: 'بسته' },
            ],
          },
          { key: 'description', label: 'توضیحات', type: 'textarea' },
          { key: 'requirements', label: 'شرایط عضویت', type: 'textarea' },
        ]}
      />
    </div>
  );
}
