import Link from 'next/link';
import { getCurrentUser } from '@/lib/auth';
import { q } from '@/lib/db';
import { faNum, formatDate } from '@/lib/utils';
import { EmptyState, StatusPill } from '@/components/ui';
import { ArrowLeft, ClipboardList, MessageSquareQuote, StickyNote } from 'lucide-react';

export const metadata = { title: 'درخواست‌های عضویت' };

const KIND_LABELS = {
  department: 'ارگان',
  gang: 'گنگ',
  job: 'جاب',
};

const KIND_COLORS = {
  department: '#18D8F2',
  gang: '#A98AFF',
  job: '#FF984D',
};

const TIMELINE = [
  { label: 'در انتظار', color: '#F6D34D' },
  { label: 'در حال بررسی', color: '#69A8FF' },
  { label: 'پاسخ نهایی', color: '#18D8F2' },
];

export default async function ApplicationsPage() {
  const user = await getCurrentUser();
  if (!user) return null;

  const rows = await q(
    `SELECT a.*, d.name_fa AS department_name
       FROM membership_applications a
       LEFT JOIN departments d ON d.id = a.department_id
      WHERE a.user_id = $1
      ORDER BY a.created_at DESC`,
    [user.id]
  );

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-white md:text-xl">درخواست‌های عضویت</h2>
          <p className="mt-1.5 text-xs leading-6 text-muted">
            وضعیت درخواست‌های ارگان، گنگ و شغل‌هایی که در اومگا رول‌پلی ثبت کرده‌ای.
          </p>
        </div>
        <Link href="/departments" className="btn btn-ghost btn-sm">
          <ClipboardList size={14} className="text-cyan1" />
          ثبت درخواست جدید
        </Link>
      </div>

      {/* Status timeline legend */}
      <div className="glass-soft flex flex-wrap items-center gap-2 px-4 py-3">
        <span className="text-[11px] font-semibold text-muted">مسیر بررسی:</span>
        {TIMELINE.map((step, i) => (
          <span key={step.label} className="flex items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold"
              style={{
                color: step.color,
                borderColor: `${step.color}40`,
                background: `${step.color}14`,
              }}
            >
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: step.color }} />
              {step.label}
            </span>
            {i < TIMELINE.length - 1 && (
              <ArrowLeft size={12} className="text-muted/60" aria-hidden />
            )}
          </span>
        ))}
      </div>

      {rows.length ? (
        <div className="grid gap-3">
          {rows.map((app) => {
            const kind = app.kind || 'department';
            const kindColor = KIND_COLORS[kind] || KIND_COLORS.department;
            return (
              <article key={app.id} className="glass p-4 md:p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-bold text-white">
                        {app.target_name || app.department_name || 'درخواست عضویت'}
                      </h3>
                      <span
                        className="inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold"
                        style={{
                          color: kindColor,
                          borderColor: `${kindColor}40`,
                          background: `${kindColor}14`,
                        }}
                      >
                        {KIND_LABELS[kind] || kind}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[11px] text-muted">
                      شماره #{faNum(app.id)} · {formatDate(app.created_at)}
                      {app.player_uid ? ` · شناسه ${app.player_uid}` : ''}
                    </p>
                  </div>
                  <StatusPill status={app.status} />
                </div>

                {app.message && (
                  <div className="mt-4 border-t border-white/5 pt-3">
                    <p className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold text-muted">
                      <MessageSquareQuote size={13} className="text-cyan1" />
                      توضیحات شما
                    </p>
                    <p className="whitespace-pre-line text-xs leading-7 text-white/85">
                      {app.message}
                    </p>
                  </div>
                )}

                {app.admin_note && (
                  <div className="mt-3 rounded-xl border border-purple1/25 bg-purple1/10 px-3.5 py-2.5">
                    <p className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold text-purple1">
                      <StickyNote size={13} />
                      یادداشت کادر سرور
                    </p>
                    <p className="whitespace-pre-line text-xs leading-6 text-white/85">
                      {app.admin_note}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      ) : (
        <EmptyState
          icon={ClipboardList}
          title="هنوز درخواست عضویتی نداری"
          desc="ارگان پلیس، اورژانس، گنگ‌ها و آگهی‌های کاری شهر منتظر تو هستند. اولین درخواستت را ثبت کن."
          action={
            <Link href="/departments" className="btn btn-primary btn-sm">
              مشاهده ارگان‌ها و آگهی‌ها
            </Link>
          }
        />
      )}
    </div>
  );
}