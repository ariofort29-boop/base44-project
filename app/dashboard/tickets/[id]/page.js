import { redirect } from 'next/navigation';
import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import { one, q } from '@/lib/db';
import { formatDateTime } from '@/lib/utils';
import TicketThread from '@/components/TicketThread';
import { BackLink } from '@/components/ui';

export const metadata = { title: 'جزئیات تیکت' };

const CATEGORY_LABELS = {
  general: 'عمومی',
  technical: 'مشکل فنی',
  account: 'حساب کاربری',
  report: 'گزارش تخلف',
  payment: 'پرداخت و فروشگاه',
  appeal: 'اعتراض به محرومیت',
  'password-reset': 'بازیابی رمز عبور',
  other: 'سایر',
};

export default async function TicketDetailPage({ params }) {
  const { id } = await params;
  const user = await getCurrentUser();
  if (!user) redirect('/login?next=/dashboard/tickets');

  const ticketId = Number(id);
  if (!Number.isInteger(ticketId)) redirect('/dashboard/tickets');

  const ticket = await one('SELECT * FROM support_tickets WHERE id = $1', [ticketId]);
  if (!ticket || ticket.user_id !== user.id) redirect('/dashboard/tickets');

  const messages = await q(
    `SELECT m.id, m.body, m.attachment_url, m.is_staff, m.created_at,
            u.username, u.display_name, u.avatar_url, u.role
       FROM ticket_messages m
       LEFT JOIN users u ON u.id = m.user_id
      WHERE m.ticket_id = $1
      ORDER BY m.created_at ASC`,
    [ticketId]
  );

  return (
    <div className="grid gap-5">
      <div className="flex items-center justify-between gap-3">
        <BackLink href="/dashboard/tickets" label="بازگشت به تیکت‌ها" />
        <span className="text-[11px] text-muted">
          {CATEGORY_LABELS[ticket.category] || ticket.category || 'عمومی'}
        </span>
      </div>

      <div className="glass p-5 md:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-white">{ticket.subject}</h2>
            <p className="mt-1.5 text-[11px] leading-6 text-muted">
              ایجاد: {formatDateTime(ticket.created_at)} · آخرین به‌روزرسانی:{' '}
              {formatDateTime(ticket.updated_at)}
            </p>
          </div>
          <TicketStatusBadge status={ticket.status} />
        </div>
      </div>

      <TicketThread ticketId={ticket.id} status={ticket.status} messages={messages} />
    </div>
  );
}

function TicketStatusBadge({ status }) {
  const meta = {
    open: { label: 'باز', color: '#75A7FF' },
    reviewing: { label: 'در حال بررسی', color: '#588CE2' },
    closed: { label: 'بسته', color: '#929DB8' },
  }[status] || { label: status, color: '#929DB8' };

  return (
    <span
      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold"
      style={{ color: meta.color, borderColor: `${meta.color}40`, background: `${meta.color}14` }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: meta.color }} />
      {meta.label}
    </span>
  );
}