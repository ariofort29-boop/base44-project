import { q } from '@/lib/db';
import ResourceManager from '@/components/admin/ResourceManager';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'ارگان‌ها | پنل مدیریت' };

export default async function AdminDepartmentsPage() {
  const rows = await q(
    `SELECT id, slug, name_fa, name_en, color, icon, description, is_open, sort_order
       FROM departments ORDER BY sort_order ASC LIMIT 300`
  );

  return (
    <div className="space-y-6">
      <header>
        <span className="kicker">مدیریت اومگا</span>
        <h1 className="mt-3 text-2xl font-extrabold text-white md:text-3xl">ارگان‌ها</h1>
        <p className="mt-2 max-w-xl text-[13px] leading-7 text-muted">
          تعریف و ویرایش ارگان‌های قانونی شهر اومگا، رنگ و وضعیت پذیرش آن‌ها.
        </p>
      </header>

      <ResourceManager
        resource="departments"
        title="فهرست ارگان‌ها"
        description="ترتیب نمایش با فیلد «چیدمان» کنترل می‌شود؛ رنگ به‌صورت کد هگز وارد شود."
        initialRows={rows}
        columns={[
          { key: 'id', label: 'شناسه', type: 'num' },
          { key: 'name_fa', label: 'نام فارسی' },
          { key: 'name_en', label: 'نام انگلیسی' },
          { key: 'slug', label: 'اسلاگ' },
          { key: 'color', label: 'رنگ', type: 'color' },
          { key: 'is_open', label: 'پذیرش', type: 'bool' },
          { key: 'sort_order', label: 'چیدمان', type: 'num' },
        ]}
        fields={[
          { key: 'slug', label: 'اسلاگ', type: 'text', placeholder: 'police' },
          { key: 'name_fa', label: 'نام فارسی', type: 'text' },
          { key: 'name_en', label: 'نام انگلیسی', type: 'text' },
          { key: 'color', label: 'رنگ (هگز)', type: 'text', placeholder: '#75A7FF' },
          { key: 'icon', label: 'آیکون', type: 'text', placeholder: 'shield' },
          { key: 'sort_order', label: 'چیدمان', type: 'number' },
          { key: 'is_open', label: 'در حال پذیرش', type: 'checkbox', hint: 'عضوگیری این ارگان باز است' },
          { key: 'description', label: 'توضیحات', type: 'textarea' },
        ]}
      />
    </div>
  );
}
