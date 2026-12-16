'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Bell, BellOff, CheckCheck, Loader2 } from 'lucide-react';
import { EmptyState } from '@/components/ui';
import { faNum, timeAgo } from '@/lib/utils';

export default function NotificationsList({ rows }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const unread = rows.filter((row) => !row.read_at).length;

  async function markAllRead() {
    if (loading || !unread) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/notifications', { method: 'POST' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setError(data.error || 'عملیات ناموفق بود. دوباره تلاش کنید.');
        setLoading(false);
        return;
      }
      setLoading(false);
      router.refresh();
    } catch {
      setError('ارتباط با سرور برقرار نشد. اتصال خود را بررسی کنید.');
      setLoading(false);
    }
  }

  if (!rows.length) {
    return (
      <EmptyState
        icon={BellOff}
        title="اعلانی نداری"
        desc="هر وقت خبری درباره درخواست‌ها، تیکت‌ها یا ایونت‌های اومگا برایت باشد، اینجا نمایش داده می‌شود."
      />
    );
  }

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-muted">
          {unread ? `${faNum(unread)} اعلان خوانده‌نشده` : 'همه اعلان‌ها خوانده شده‌اند'}
        </p>
        <button
          type="button"
          onClick={markAllRead}
          className="btn btn-ghost btn-sm"
          disabled={loading || !unread}
        >
          {loading ? <Loader2 size={13} className="animate-spin" /> : <CheckCheck size={13} />}
          {loading ? 'در حال ثبت…' : 'علامت‌گذاری همه به عنوان خوانده‌شده'}
        </button>
      </div>

      {error && (
        <p role="alert" className="text-xs text-red1">
          {error}
        </p>
      )}

      <ul className="glass divide-y divide-white/5">
        {rows.map((row) => {
          const isUnread = !row.read_at;
          return (
            <li
              key={row.id}
              className="relative flex items-start gap-3 px-4 py-4 md:px-5"
              style={isUnread ? undefined : { opacity: 0.75 }}
            >
              {isUnread && (
                <span
                  aria-hidden
                  className="glow-dot absolute end-2 top-2 h-2 w-2 rounded-full bg-cyan1"
                />
              )}
              <span
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl border ${
                  isUnread
                    ? 'border-cyan1/30 bg-cyan1/10 text-cyan1'
                    : 'border-white/10 bg-white/[0.03] text-muted'
                }`}
              >
                <Bell size={16} />
              </span>
              <div className="min-w-0 flex-1 pe-3">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-[13px] font-bold text-white">{row.title}</p>
                  <span className="text-[10px] text-muted/70">{timeAgo(row.created_at)}</span>
                </div>
                {row.body && (
                  <p className="mt-1.5 whitespace-pre-line text-xs leading-6 text-muted">
                    {row.body}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}