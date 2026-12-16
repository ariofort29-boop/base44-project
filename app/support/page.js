import Link from 'next/link';
import { MessageCircle, Clock, HelpCircle, ArrowLeft } from 'lucide-react';
import { PageHeader, EmptyState, StatusPill } from '@/components/ui';
import TicketForm from '@/components/TicketForm';
import { getCurrentUser } from '@/lib/auth';
import { q } from '@/lib/db';
import { formatDateTime } from '@/lib/utils';

export const metadata = {
  title: 'پشتیبانی',
  description: 'ارسال تیکت، پیگیری پاسخ مدیران و راهنمای سریع شهر اومگا.',
};

const FAQ = [
  {
    q: 'چطور وارد شهر شوم؟',
    a: 'پلتفرم VMP را نصب کنید، شخصیت خود را بسازید و از صفحه راهنمای ورود آدرس اتصال را دنبال کنید.',
  },
  {
    q: 'برای عضویت در ارگان چه کنم؟',
    a: 'از صفحه ارگان‌ها روی «باز کردن تیکت» بزنید و فرم درخواست عضویت را پر کنید. وضعیت درخواست در پنل کاربری قابل پیگیری است.',
  },
  {
    q: 'اگر رمزم را فراموش کردم؟',
    a: 'از صفحه فراموشی رمز عبور یک تیکت بازیابی ثبت می‌شود و تیم پشتیبانی آن را بررسی می‌کند.',
  },
];

export default async function SupportPage() {
  const user = await getCurrentUser();
  const tickets = user
    ? await q('SELECT * FROM support_tickets WHERE user_id = $1 ORDER BY created_at DESC LIMIT 10', [
        user.id,
      ])
    : [];

  return (
    <>
      <PageHeader
        kicker="پشتیبانی"
        title="همیشه یک نفر پاسخ می‌دهد"
        desc="مشکل فنی، گزارش بازیکن یا سؤال درباره شهر؟ تیکت بزنید تا تیم پشتیبانی بررسی کند."
      />

      <section className="wrap grid gap-6 py-8 md:py-12 lg:grid-cols-[1.1fr_0.9fr]">
        <TicketForm user={user} />

        <div className="grid content-start gap-4">
          <div className="glass p-5">
            <h2 className="flex items-center gap-2 text-sm font-bold text-white">
              <Clock size={15} className="text-cyan1" /> زمان پاسخ‌دهی
            </h2>
            <p className="mt-2 text-[11px] leading-6 text-muted">
              تیکت‌ها معمولاً در کمتر از ۲۴ ساعت بررسی می‌شوند. برای موارد فوری، اولویت «فوری» را
              انتخاب کنید و در دیسکورد هم اطلاع دهید.
            </p>
          </div>

          <div className="glass p-5">
            <h2 className="flex items-center gap-2 text-sm font-bold text-white">
              <MessageCircle size={15} className="text-purple1" /> تیکت‌های من
            </h2>
            {!user ? (
              <p className="mt-2 text-[11px] leading-6 text-muted">
                برای دیدن تیکت‌های خود وارد حساب کاربری شوید.
              </p>
            ) : tickets.length === 0 ? (
              <p className="mt-2 text-[11px] leading-6 text-muted">هنوز تیکتی ثبت نکرده‌اید.</p>
            ) : (
              <ul className="mt-3 grid gap-2">
                {tickets.map((t) => (
                  <li key={t.id}>
                    <Link
                      href={`/dashboard/tickets/${t.id}`}
                      className="flex items-center justify-between gap-2 rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2.5 transition-colors hover:border-cyan1/30"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-[11.5px] font-semibold text-white">
                          {t.subject}
                        </span>
                        <span className="mt-0.5 block text-[9.5px] text-muted">
                          {formatDateTime(t.created_at)}
                        </span>
                      </span>
                      <StatusPill status={t.status} />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      <section className="wrap pb-16">
        <h2 className="mb-4 flex items-center gap-2 text-base font-extrabold text-white">
          <HelpCircle size={17} className="text-cyan1" /> سؤالات پرتکرار
        </h2>
        <div className="grid gap-3 md:grid-cols-3">
          {FAQ.map((f) => (
            <div key={f.q} className="glass p-4">
              <p className="text-[12px] font-bold text-white">{f.q}</p>
              <p className="mt-2 text-[11px] leading-6 text-muted">{f.a}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          <Link href="/join" className="btn btn-ghost btn-sm">
            راهنمای ورود به شهر <ArrowLeft size={13} />
          </Link>
          <Link href="/rules" className="btn btn-ghost btn-sm">
            قوانین شهر
          </Link>
        </div>
      </section>
    </>
  );
}
