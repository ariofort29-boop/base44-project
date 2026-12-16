import { q } from '@/lib/db';
import ResourceManager from '@/components/admin/ResourceManager';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'کاربران | پنل مدیریت' };

export default async function AdminUsersPage() {
  const rows = await q(
    `SELECT id, username, email, display_name, role, player_uid, bio, discord, avatar_url, created_at
       FROM users ORDER BY created_at DESC LIMIT 300`
  );

  return (
    <div className="space-y-6">
      <header>
        <span className="kicker">مدیریت اومگا</span>
        <h1 className="mt-3 text-2xl font-extrabold text-white md:text-3xl">کاربران</h1>
        <p className="mt-2 max-w-xl text-[13px] leading-7 text-muted">
          مدیریت حساب‌های ثبت‌شده سایت اومگا؛ تغییر نقش، پروفایل و اطلاعات کاربران.
        </p>
      </header>

      <ResourceManager
        resource="users"
        title="فهرست کاربران"
        description="نقش‌های موجود: user (کاربر عادی)، staff (پشتیبان) و admin (مدیر کل)."
        initialRows={rows}
        columns={[
          { key: 'id', label: 'شناسه', type: 'num' },
          { key: 'username', label: 'نام کاربری' },
          { key: 'display_name', label: 'نام نمایشی' },
          { key: 'email', label: 'ایمیل' },
          { key: 'role', label: 'نقش' },
          { key: 'created_at', label: 'تاریخ عضویت', type: 'date' },
        ]}
        fields={[
          { key: 'username', label: 'نام کاربری', type: 'text' },
          { key: 'email', label: 'ایمیل', type: 'text' },
          { key: 'display_name', label: 'نام نمایشی', type: 'text' },
          {
            key: 'role',
            label: 'نقش',
            type: 'select',
            options: [
              { value: 'user', label: 'کاربر' },
              { value: 'staff', label: 'پشتیبان' },
              { value: 'admin', label: 'مدیر کل' },
            ],
          },
          { key: 'player_uid', label: 'UID بازیکن', type: 'text' },
          { key: 'discord', label: 'دیسکورد', type: 'text' },
          { key: 'avatar_url', label: 'آواتار (لینک)', type: 'url' },
          { key: 'bio', label: 'بیوگرافی', type: 'textarea' },
        ]}
      />
    </div>
  );
}
