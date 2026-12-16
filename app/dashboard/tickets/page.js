import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import { q } from '@/lib/db';
import { faNum, timeAgo } from '@/lib/utils';
import { EmptyState, StatusPill } from '@/components/ui';
import { ChevronLeft, LifeBuoy, MessageSquarePlus } from 'lucide-react';

export const metadata = { title: 'تیکت‌های پشتیبانی' };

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

export default async function TicketsPage() {
  const user = await getCurrentUser();
  if (!user) return null;

  const rows = await q(
    'SELECT id, subject, category, status, created_at, updated_at FROM support_tickets WHERE user_id = $1 ORDER BY updated_at DESC',
    [user.id]
  );

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-white md:text-xl">تیکت‌های پشتیبانی</h2>
          <p className="mt-1.5 text-xs leading-6 text-muted">
            گفتگوهای تو با کادر پشتیبانی اومگا رول‌پلی.
          </p>
        </div>
        <Link href="/support" className="btn btn-primary btn-sm">
          <MessageSquarePlus size={14} />
          تیکت جدید
        </Link>
      </div>

      {rows.length ? (
        <div className="glass divide-y divide-white/5">
          {rows.map((ticket) => (
            <Link
              key={ticket.id}
              href={`/dashboard/tickets/${ticket.id}`}
              className="flex flex-wrap items-center gap-3 px-4 py-4 transition-colors hover:bg-white/[0.03] md:px-5"
            >
              <LifeBuoy size={17} className="shrink-0 text-blue1" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-semibold text-white">{ticket.subject}</p>
                <p className="mt-1 flex flex-wrap gap-x-1 text-[11px] text-muted">
                  <span>#{faNum(ticket.id)}</span> ·
                  <span>{CATEGORY_LABELS[ticket.category] || ticket.category || 'عمومی'}</span> ·
                  <span>آخرین به‌روزرسانی {timeAgo(ticket.updated_at)}</span>
                </p>
              </div>
              <StatusPill status={ticket.status} />
              <ChevronLeft size={15} className="shrink-0 text-muted/60" />
            </Link>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={LifeBuoy}
          title="هنوز تیکتی ثبت نکرده‌ای"
          desc="مشکل فنی، سؤال درباره سرور یا گزارش تخلف؟ با ثبت تیکت، کادر پشتیبانی اومگا در سریع‌ترین زمان پاسخ می‌دهد."
          action={
            <Link href="/support" className="btn btn-primary btn-sm">
              ثبت تیکت جدید
            </Link>
          }
        />
      )}
    </div>
  );
}