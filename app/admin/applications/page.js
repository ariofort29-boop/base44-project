import Link from 'next/link';
import { q } from '@/lib/db';
import ResourceManager from '@/components/admin/ResourceManager';

export const dynamic = 'force-dynamic';

const STATUS_CHIPS = [
  { value: '', label: 'همه' },
  { value: 'pending', label: 'در انتظار بررسی' },
  { value: 'reviewing', label: 'در حال بررسی' },
  { value: 'approved', label: 'تأیید شده' },
  { value: 'rejected', label: 'رد شده' },
];

export const metadata = { title: 'درخواست‌های عضویت | پنل مدیریت' };

export default async function AdminApplicationsPage({ searchParams }) {
  const sp = await searchParams;
  const status = sp?.status && STATUS_CHIPS.some((c) => c.value === sp.status) ? sp.status : '';

  const rows = await q(
    `SELECT a.id, a.username, a.player_uid, a.kind, a.target_name, a.message,
            a.status, a.admin_note, a.created_at,
            d.name_fa AS department_name, u.username AS account_name
       FROM membership_applications a
       LEFT JOIN departments d ON d.id = a.department_id
       LEFT JOIN users u ON u.id = a.user_id
       ${status ? 'WHERE a.status = $1' : ''}
      ORDER BY a.created_at DESC
      LIMIT 200`,
    status ? [status] : []
  );

  return (
    <div className="space-y-6">
      <header>
        <span className="kicker">مدیریت اومگا</span>
        <h1 className="mt-3 text-2xl font-extrabold text-white md:text-3xl">درخواست‌های عضویت</h1>
        <p className="mt-2 max-w-xl text-[13px] leading-7 text-muted">
          بررسی، تأیید یا رد درخواست‌های عضویت کاربران در ارگان‌ها، گنگ‌ها و شغل‌ها.
        </p>
      </header>

      {/* فیلتر وضعیت */}
      <div className="no-scrollbar flex flex-wrap items-center gap-2">
        {STATUS_CHIPS.map((chip) => {
          const active = chip.value === status;
          const href = chip.value ? `/admin/applications?status=${chip.value}` : '/admin/applications';
          return (
            <Link
              key={chip.value || 'all'}
              href={href}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
                active
                  ? 'border-cyan1/50 bg-cyan1/10 text-cyan1'
                  : 'border-white/10 bg-white/[0.03] text-muted hover:border-cyan1/30 hover:text-white'
              }`}
            >
              {chip.label}
            </Link>
          );
        })}
      </div>

      <ResourceManager
        resource="applications"
        title="فهرست درخواست‌ها"
        description="با دکمه «ویرایش» می‌توانید وضعیت درخواست را تغییر دهید و برای کاربر یادداشت بگذارید."
        initialRows={rows}
        columns={[
          { key: 'id', label: 'شناسه', type: 'num' },
          { key: 'username', label: 'نام کاربری' },
          { key: 'target_name', label: 'مقصد درخواست' },
          { key: 'kind', label: 'نوع' },
          { key: 'status', label: 'وضعیت', type: 'status' },
          { key: 'created_at', label: 'تاریخ ارسال', type: 'datetime' },
        ]}
        fields={[
          { key: 'username', label: 'نام کاربری', type: 'text' },
          { key: 'player_uid', label: 'UID بازیکن', type: 'text' },
          {
            key: 'kind',
            label: 'نوع درخواست',
            type: 'select',
            options: [
              { value: 'department', label: 'ارگان' },
              { value: 'gang', label: 'گنگ' },
              { value: 'job', label: 'شغل' },
            ],
          },
          { key: 'target_name', label: 'مقصد درخواست', type: 'text' },
          { key: 'message', label: 'پیام کاربر', type: 'textarea' },
          {
            key: 'status',
            label: 'وضعیت',
            type: 'select',
            options: [
              { value: 'pending', label: 'در انتظار بررسی' },
              { value: 'reviewing', label: 'در حال بررسی' },
              { value: 'approved', label: 'تأیید شده' },
              { value: 'rejected', label: 'رد شده' },
            ],
          },
          { key: 'admin_note', label: 'یادداشت مدیر', type: 'textarea' },
        ]}
      />
    </div>
  );
}
