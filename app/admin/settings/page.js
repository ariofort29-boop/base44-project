import { q } from '@/lib/db';
import ResourceManager from '@/components/admin/ResourceManager';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'تنظیمات | پنل مدیریت' };

export default async function AdminSettingsPage() {
  const rows = await q(
    `SELECT key, label, value, group_name
       FROM site_settings ORDER BY key ASC LIMIT 300`
  );

  return (
    <div className="space-y-6">
      <header>
        <span className="kicker">مدیریت اومگا</span>
        <h1 className="mt-3 text-2xl font-extrabold text-white md:text-3xl">تنظیمات سایت</h1>
        <p className="mt-2 max-w-xl text-[13px] leading-7 text-muted">
          مدیریت کلید/مقدارهای تنظیمات سایت اومگا؛ تغییرات بلافاصله در صفحات اعمال می‌شود.
        </p>
      </header>

      <ResourceManager
        resource="settings"
        title="فهرست تنظیمات"
        description="کلید هر تنظیم یکتا است؛ با دکمه «افزودن» می‌توانید تنظیم تازه‌ای بسازید."
        initialRows={rows}
        columns={[
          { key: 'key', label: 'کلید' },
          { key: 'label', label: 'برچسب' },
          { key: 'value', label: 'مقدار' },
          { key: 'group_name', label: 'گروه' },
        ]}
        fields={[
          { key: 'key', label: 'کلید', type: 'text', placeholder: 'site.tagline' },
          { key: 'label', label: 'برچسب فارسی', type: 'text' },
          { key: 'value', label: 'مقدار', type: 'textarea' },
          { key: 'group_name', label: 'گروه', type: 'text', placeholder: 'general' },
        ]}
      />
    </div>
  );
}
