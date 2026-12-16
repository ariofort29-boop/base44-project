'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Avatar, EmptyState } from '@/components/ui';
import { faNum, timeAgo } from '@/lib/utils';
import {
  ChevronDown,
  ChevronUp,
  Inbox,
  Send,
  RefreshCw,
  AlertCircle,
  LifeBuoy,
} from 'lucide-react';

const PRIORITY_LABELS = {
  low: { label: 'کم', color: '#929BAB' },
  normal: { label: 'معمولی', color: '#69A8FF' },
  high: { label: 'مهم', color: '#FF6687' },
};

const CATEGORY_LABELS = {
  general: 'عمومی',
  account: 'حساب کاربری',
  payment: 'پرداخت',
  report: 'گزارش تخلف',
  technical: 'مشکل فنی',
};

const STATUS_BUTTONS = [
  { value: 'open', label: 'باز', color: '#18D8F2' },
  { value: 'reviewing', label: 'در حال بررسی', color: '#69A8FF' },
  { value: 'closed', label: 'بسته', color: '#929BAB' },
];

function StatusChip({ status, label, color }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold"
      style={{ color, borderColor: `${color}40`, background: `${color}14` }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
      {label}
    </span>
  );
}

function TicketRow({ ticket }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [reply, setReply] = useState('');
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(ticket.status);
  const [statusBusy, setStatusBusy] = useState(false);
  const router = useRouter();

  const priority = PRIORITY_LABELS[ticket.priority] || PRIORITY_LABELS.normal;
  const userName = ticket.display_name || ticket.username || 'کاربر';

  async function loadThread() {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/tickets/${ticket.id}`, { cache: 'no-store' });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) throw new Error(data?.error || 'دریافت پیام‌ها با خطا مواجه شد.');
      setMessages(data.messages || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function toggle() {
    const next = !open;
    setOpen(next);
    if (next && messages === null) await loadThread();
  }

  async function sendReply(e) {
    e.preventDefault();
    if (sending || reply.trim().length < 2) return;
    setSending(true);
    setError('');
    try {
      const res = await fetch(`/api/tickets/${ticket.id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ body: reply.trim() }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) throw new Error(data?.error || 'ارسال پاسخ با خطا مواجه شد.');
      setReply('');
      await loadThread();
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  }

  async function changeStatus(next) {
    if (statusBusy || next === status) return;
    setStatusBusy(true);
    setError('');
    try {
      const res = await fetch(`/api/tickets/${ticket.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: next }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.ok) throw new Error(data?.error || 'تغییر وضعیت با خطا مواجه شد.');
      setStatus(next);
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setStatusBusy(false);
    }
  }

  const statusMeta = STATUS_BUTTONS.find((s) => s.value === status) || STATUS_BUTTONS[0];

  return (
    <div className="glass-soft overflow-hidden">
      {/* ردیف اصلی */}
      <button
        onClick={toggle}
        className="flex w-full items-center gap-3 px-4 py-3.5 text-right transition-colors hover:bg-white/[0.02]"
        aria-expanded={open}
      >
        <Avatar name={userName} src={ticket.avatar_url} size={38} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-bold text-white">{ticket.subject}</p>
          <p className="mt-1 truncate text-[11px] text-muted">
            @{ticket.username} · {CATEGORY_LABELS[ticket.category] || ticket.category} · {timeAgo(ticket.updated_at)}
          </p>
        </div>
        <StatusChip
          status={ticket.priority}
          label={priority.label}
          color={priority.color}
        />
        <StatusChip status={status} label={statusMeta.label} color={statusMeta.color} />
        <span className="text-muted">
          {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </span>
      </button>

      {/* پنل گفتگو */}
      {open && (
        <div className="border-t border-white/[0.06] px-4 pb-4 pt-4">
          {error && (
            <div className="mb-3 flex items-center gap-2 rounded-xl border border-red1/30 bg-red1/10 px-3 py-2 text-[11px] text-red1">
              <AlertCircle size={13} />
              {error}
            </div>
          )}

          {loading ? (
            <div className="space-y-2 py-2">
              <div className="skeleton h-12 w-3/4" />
              <div className="skeleton h-12 w-2/3" />
              <div className="skeleton h-12 w-1/2" />
            </div>
          ) : (
            <ul className="no-scrollbar max-h-80 space-y-3 overflow-y-auto pe-1">
              {(messages || []).map((m) => {
                const staff = !!m.is_staff;
                return (
                  <li key={m.id} className={`flex ${staff ? 'justify-start' : 'justify-end'}`}>
                    <div
                      className={`max-w-[85%] rounded-2xl border px-3.5 py-2.5 text-xs leading-6 ${
                        staff
                          ? 'border-cyan1/30 bg-cyan1/[0.08] text-white/90'
                          : 'border-white/10 bg-white/[0.03] text-white/80'
                      }`}
                    >
                      <div className="mb-1 flex items-center gap-2">
                        {staff && <LifeBuoy size={11} className="text-cyan1" />}
                        <span className="text-[10px] font-bold text-muted">
                          {staff ? 'پشتیبانی اومگا' : `@${m.username || 'کاربر'}`} · {timeAgo(m.created_at)}
                        </span>
                      </div>
                      <p className="whitespace-pre-wrap break-words">{m.body}</p>
                    </div>
                  </li>
                );
              })}
              {messages && messages.length === 0 && (
                <li className="py-6 text-center text-xs text-muted">هنوز پیامی در این تیکت نیست.</li>
              )}
            </ul>
          )}

          {/* فرم پاسخ */}
          <form onSubmit={sendReply} className="mt-4 flex items-end gap-2">
            <textarea
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              rows={2}
              placeholder="پاسخ پشتیبانی را اینجا بنویسید…"
              disabled={sending || loading}
              className="field flex-1 resize-y text-xs"
            />
            <button
              type="submit"
              className="btn btn-primary btn-sm"
              disabled={sending || loading || reply.trim().length < 2}
            >
              {sending ? <RefreshCw size={14} className="animate-spin" /> : <Send size={14} />}
              {sending ? 'در حال ارسال…' : 'ارسال پاسخ'}
            </button>
          </form>

          {/* دکمه‌های وضعیت */}
          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-3">
            <span className="text-[11px] text-muted">تغییر وضعیت:</span>
            {STATUS_BUTTONS.map((s) => (
              <button
                key={s.value}
                onClick={() => changeStatus(s.value)}
                disabled={statusBusy || s.value === status}
                className={`rounded-full border px-3.5 py-1.5 text-[11px] font-semibold transition-colors disabled:opacity-70 ${
                  s.value === status ? '' : 'hover:bg-white/[0.05]'
                }`}
                style={
                  s.value === status
                    ? { color: s.color, borderColor: `${s.color}50`, background: `${s.color}14` }
                    : { color: '#929BAB', borderColor: 'rgba(255,255,255,0.1)' }
                }
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function TicketAdmin({ initialTickets }) {
  const tickets = Array.isArray(initialTickets) ? initialTickets : [];

  if (tickets.length === 0) {
    return (
      <EmptyState
        icon={Inbox}
        title="تیکتی یافت نشد"
        desc="با فیلتر «همه» مطمئن شوید که وضعیت درست را انتخاب کرده‌اید؛ در غیر این صورت هنوز تیکتی ثبت نشده است."
      />
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-[11px] text-muted">{faNum(tickets.length)} تیکت</p>
      {tickets.map((t) => (
        <TicketRow key={t.id} ticket={t} />
      ))}
    </div>
  );
}