'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, CheckCheck, Loader2, Paperclip, Send, ShieldCheck } from 'lucide-react';
import { Avatar } from '@/components/ui';
import { faNum, formatDateTime } from '@/lib/utils';

export default function TicketThread({ ticketId, status, messages }) {
  const router = useRouter();
  const [body, setBody] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [closing, setClosing] = useState(false);

  const closed = status === 'closed';

  async function sendReply(e) {
    e.preventDefault();
    if (sending || closed) return;
    setError('');

    const text = body.trim();
    if (text.length < 2) {
      setError('متن پیام خیلی کوتاه است.');
      return;
    }

    setSending(true);
    try {
      const res = await fetch(`/api/tickets/${ticketId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ body: text }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setError(data.error || 'ارسال پیام ناموفق بود. دوباره تلاش کنید.');
        setSending(false);
        return;
      }
      setBody('');
      setSending(false);
      router.refresh();
    } catch {
      setError('ارتباط با سرور برقرار نشد. اتصال خود را بررسی کنید.');
      setSending(false);
    }
  }

  async function closeTicket() {
    if (closing || closed) return;
    setClosing(true);
    setError('');
    try {
      const res = await fetch(`/api/tickets/${ticketId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'closed' }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setError(data.error || 'بستن تیکت ناموفق بود.');
        setClosing(false);
        return;
      }
      setClosing(false);
      router.refresh();
    } catch {
      setError('ارتباط با سرور برقرار نشد. اتصال خود را بررسی کنید.');
      setClosing(false);
    }
  }

  return (
    <div className="grid gap-5">
      {/* Conversation */}
      <div className="glass p-4 md:p-5">
        <p className="mb-4 text-sm font-bold text-white">گفتگو با پشتیبانی</p>

        {messages.length ? (
          <ol className="grid gap-4">
            {messages.map((msg) => {
              // In this RTL layout, inline-start is the right edge and inline-end the left edge.
              const own = !msg.is_staff;
              const color = own ? '#75A7FF' : '#8E5BD9';
              const name = msg.display_name || msg.username || (msg.is_staff ? 'کادر سرور' : 'شما');
              return (
                <li
                  key={msg.id}
                  // own messages pushed to the (visual) right, staff messages to the left
                  className={`flex ${own ? 'me-auto' : 'ms-auto'} max-w-[92%] gap-2.5 md:max-w-[80%]`}
                >
                  <div className="shrink-0">
                    <Avatar name={name} src={msg.avatar_url} size={34} color={color} />
                  </div>
                  <div className="min-w-0">
                    <div className="mb-1.5 flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-bold" style={{ color }}>
                        {own ? 'شما' : name}
                      </span>
                      {!own && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-purple1/30 bg-purple1/10 px-1.5 py-0.5 text-[9px] font-semibold text-purple1">
                          <ShieldCheck size={9} />
                          کادر سرور
                        </span>
                      )}
                      <span className="text-[10px] text-muted/70">
                        {formatDateTime(msg.created_at)}
                      </span>
                    </div>
                    <div
                      className="rounded-2xl border px-3.5 py-2.5 text-xs leading-7 text-white/90"
                      style={{
                        borderColor: `${color}30`,
                        background: `${color}12`,
                      }}
                    >
                      <p className="whitespace-pre-line break-words">{msg.body}</p>
                      {msg.attachment_url && (
                        <a
                          href={msg.attachment_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-[10px] font-semibold text-cyan1 transition-colors hover:border-cyan1/40"
                          dir="ltr"
                        >
                          <Paperclip size={11} />
                          مشاهده فایل پیوست
                        </a>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        ) : (
          <p className="text-xs leading-6 text-muted">هنوز پیامی در این تیکت ثبت نشده است.</p>
        )}
      </div>

      {/* Composer / closed notice */}
      {closed ? (
        <div className="glass flex items-center justify-center gap-2 p-5 text-xs text-muted">
          <CheckCheck size={16} className="text-cyan1" />
          این تیکت بسته شده و امکان ارسال پیام جدید وجود ندارد.
        </div>
      ) : (
        <form onSubmit={sendReply} className="glass grid gap-3 p-4 md:p-5">
          <label className="label" htmlFor="ticket-reply">
            پاسخ شما
          </label>
          <textarea
            id="ticket-reply"
            className="field min-h-[96px] resize-y leading-7"
            placeholder="پیام خود را بنویس…"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            maxLength={4000}
            disabled={sending}
          />
          {error && (
            <p
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-red1/35 bg-red1/10 px-3 py-2.5 text-xs leading-6 text-red1"
            >
              <AlertCircle size={15} className="mt-0.5 shrink-0" />
              {error}
            </p>
          )}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[10px] text-muted/70">
              پیام‌ها فقط برای شما و کادر پشتیبانی اومگا قابل مشاهده است.
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={closeTicket}
                className="btn btn-danger btn-sm"
                disabled={closing || sending}
              >
                {closing ? <Loader2 size={13} className="animate-spin" /> : <CheckCheck size={13} />}
                {closing ? 'در حال بستن…' : 'بستن تیکت'}
              </button>
              <button type="submit" className="btn btn-primary btn-sm" disabled={sending}>
                {sending ? <Loader2 size={13} className="animate-spin" /> : <Send size={13} />}
                {sending ? 'در حال ارسال…' : 'ارسال پیام'}
              </button>
            </div>
          </div>
        </form>
      )}

      <p className="text-center text-[10px] text-muted/60">
        شماره تیکت #{faNum(ticketId)} — پشتیبانی اومگا رول‌پلی
      </p>
    </div>
  );
}