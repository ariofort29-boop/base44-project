import Link from 'next/link';
import { q } from '@/lib/db';
import TicketAdmin from '@/components/admin/TicketAdmin';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'تیکت‌ها | پنل مدیریت' };

const STATUS_CHIPS = [
  { value: '', label: 'همه' },
  { value: 'open', label: 'باز' },
  { value: 'reviewing', label: 'در حال بررسی' },
  { value: 'closed', label: 'بسته' },
];

export default async function AdminTicketsPage({ searchParams }) {
  const sp = await searchParams;
  const status = sp?.status && STATUS_CHIPS.some((c) => c.value === sp.status) ? sp.status : '';

  const tickets = await q(
    `SELECT t.id, t.subject, t.category, t.priority, t.status, t.created_at, t.updated_at,
            u.username, u.display_name, u.avatar_url
       FROM support_tickets t
       JOIN users u ON u.id = t.user_id
       ${status ? 'WHERE t.status = $1' : ''}
      ORDER BY t.updated_at DESC
      LIMIT 300`,
    status ? [status] : []
  );

  return (
    <div className="space-y-6">
      <header>
        <span className="kicker">مدیریت اومگا</span>
        <h1 className="mt-3 text-2xl font-extrabold text-white md:text-3xl">تیکت‌های پشتیبانی</h1>
        <p className="mt-2 max-w-xl text-[13px] leading-7 text-muted">
          پاسخ‌گویی به تیکت‌های کاربران و مدیریت وضعیت آن‌ها.
        </p>
      </header>

      {/* فیلتر وضعیت */}
      <div className="no-scrollbar flex flex-wrap items-center gap-2">
        {STATUS_CHIPS.map((chip) => {
          const active = chip.value === status;
          const href = chip.value ? `/admin/tickets?status=${chip.value}` : '/admin/tickets';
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

      <TicketAdmin initialTickets={tickets} />
    </div>
  );
}
