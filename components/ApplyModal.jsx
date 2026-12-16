'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { X, CheckCircle2, LogIn, Send, Loader2, Building2, Megaphone } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function ApplyModal({
  open,
  onClose,
  departments = [],
  ads = [],
  defaultDepartmentId = null,
  defaultAdId = null,
  user = null,
}) {
  const [username, setUsername] = useState('');
  const [playerUid, setPlayerUid] = useState('');
  const [departmentId, setDepartmentId] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const closeRef = useRef(null);

  const targetAd = defaultAdId
    ? ads.find((a) => Number(a.id) === Number(defaultAdId)) || null
    : null;
  const kind = targetAd ? targetAd.type : 'department';
  const selectedDepartment = departments.find((d) => Number(d.id) === Number(departmentId)) || null;
  const subtitle = targetAd ? targetAd.title : selectedDepartment ? selectedDepartment.name_fa : '';

  // Reset form whenever the modal opens
  useEffect(() => {
    if (!open) return;
    setUsername(user?.username || '');
    setPlayerUid(user?.player_uid || '');
    setDepartmentId(
      defaultDepartmentId != null
        ? String(defaultDepartmentId)
        : departments.length
          ? String(departments[0].id)
          : ''
    );
    setMessage('');
    setError('');
    setSending(false);
    setDone(false);
    closeRef.current?.focus();
  }, [open, user, defaultDepartmentId, departments]);

  // Body scroll lock
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Escape to close
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const messageTooShort = message.trim().length > 0 && message.trim().length < 10;

  const submit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setError('');
    if (message.trim().length < 10) {
      setError('توضیحات درخواست باید حداقل ۱۰ کاراکتر باشد.');
      return;
    }
    setSending(true);
    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind,
          department_id: kind === 'department' ? Number(departmentId) : null,
          recruitment_id: targetAd ? Number(targetAd.id) : null,
          username,
          player_uid: playerUid,
          message,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setError(data.error || 'ثبت درخواست با خطا مواجه شد. لطفاً دوباره تلاش کنید.');
      } else {
        setDone(true);
      }
    } catch {
      setError('ارتباط با سرور برقرار نشد. لطفاً دوباره تلاش کنید.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-ink/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="درخواست عضویت"
    >
      <div
        className="glass animate-fadeUp flex max-h-[92dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl"
        onMouseDown={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-white/8 px-5 py-4">
          <div className="min-w-0">
            <h2 className="text-base font-extrabold text-white md:text-lg">درخواست عضویت</h2>
            {subtitle ? (
              <p className="mt-1 truncate text-[11px] text-muted md:text-xs">{subtitle}</p>
            ) : (
              <p className="mt-1 text-[11px] text-muted md:text-xs">فرم ثبت درخواست برای ارگان</p>
            )}
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="بستن پنجره"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-muted transition-colors hover:border-cyan1/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan1/60"
          >
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {!user ? (
            <div className="text-center">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl border border-cyan1/25 bg-cyan1/10 text-cyan1">
                <LogIn size={26} />
              </div>
              <p className="mt-4 text-sm font-bold text-white">برای ثبت درخواست وارد شوید</p>
              <p className="mx-auto mt-2 max-w-xs text-xs leading-6 text-muted">
                ثبت درخواست عضویت تنها برای اعضای ثبت‌نام‌شده سایت امکان‌پذیر است. برای ادامه وارد
                حساب کاربری خود شوید.
              </p>
              <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
                <Link href="/login" className="btn btn-primary">
                  <LogIn size={16} />
                  ورود به حساب کاربری
                </Link>
                <button type="button" onClick={onClose} className="btn btn-ghost">
                  بستن
                </button>
              </div>
            </div>
          ) : done ? (
            <div className="text-center">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-cyan1/30 bg-cyan1/10 shadow-[0_0_28px_-6px_rgba(117,167,255,0.55)]">
                <CheckCircle2 size={30} className="text-cyan1" />
              </div>
              <p className="mt-4 text-base font-extrabold text-white">درخواست شما ثبت شد</p>
              <p className="mx-auto mt-2 max-w-xs text-xs leading-6 text-muted">
                درخواست شما برای «{subtitle || 'مورد انتخابی'}» ثبت شد و در انتظار بررسی مسئول ارگان
                است. نتیجه از طریق پنل کاربری اعلام می‌شود.
              </p>
              <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
                <Link href="/dashboard/applications" className="btn btn-primary">
                  مشاهده درخواست‌های من
                </Link>
                <button type="button" onClick={onClose} className="btn btn-ghost">
                  بستن
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="label" htmlFor="apply-username">
                    نام کاربری
                  </label>
                  <input
                    id="apply-username"
                    className="field"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="مثلاً ali_omega"
                    maxLength={40}
                  />
                </div>
                <div>
                  <label className="label" htmlFor="apply-uid">
                    شناسه کاربری در سرور
                  </label>
                  <input
                    id="apply-uid"
                    className="field"
                    value={playerUid}
                    onChange={(e) => setPlayerUid(e.target.value)}
                    placeholder="مثلاً OMG-1001"
                    required
                    maxLength={40}
                  />
                </div>
              </div>

              {targetAd ? (
                <div>
                  <span className="label">آگهی انتخاب‌شده</span>
                  <div className="flex items-center gap-2 rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2.5">
                    <Megaphone size={15} className="shrink-0 text-cyan1" />
                    <span className="truncate text-xs font-semibold text-white">
                      {targetAd.title}
                    </span>
                    <span className="mr-auto shrink-0 rounded-full border border-cyan1/25 bg-cyan1/10 px-2 py-0.5 text-[10px] font-semibold text-cyan1">
                      {targetAd.type === 'gang' ? 'گنگ' : 'جاب'}
                    </span>
                  </div>
                </div>
              ) : (
                <div>
                  <label className="label" htmlFor="apply-department">
                    انتخاب ارگان
                  </label>
                  <div className="relative">
                    <Building2
                      size={15}
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                    />
                    <select
                      id="apply-department"
                      className="field appearance-none pl-9"
                      value={departmentId}
                      onChange={(e) => setDepartmentId(e.target.value)}
                      required
                    >
                      <option value="" disabled>
                        یک ارگان را انتخاب کنید
                      </option>
                      {departments.map((d) => (
                        <option key={d.id} value={String(d.id)} className="bg-panel text-white">
                          {d.name_fa}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              <div>
                <label className="label" htmlFor="apply-message">
                  توضیحات درخواست
                </label>
                <textarea
                  id="apply-message"
                  className="field min-h-28 resize-y leading-7"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="چرا به این ارگان علاقه‌مند هستید؟ سابقه و ساعت بازی خود را بنویسید…"
                  required
                  maxLength={2000}
                />
                <div className="mt-1 flex items-center justify-between text-[10px]">
                  <span className={cn('text-muted', messageTooShort && 'text-red1')}>
                    حداقل ۱۰ کاراکتر
                  </span>
                  <span className="text-muted/70">{message.trim().length} / ۲۰۰۰</span>
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-xl border border-red1/30 bg-red1/10 px-3 py-2.5 text-xs leading-6 text-red1"
                >
                  {error}
                </p>
              )}

              <div className="flex flex-col-reverse gap-2 border-t border-white/8 pt-4 sm:flex-row sm:justify-end">
                <button type="button" onClick={onClose} className="btn btn-ghost">
                  انصراف
                </button>
                <button type="submit" disabled={sending} className="btn btn-primary">
                  {sending ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      در حال ارسال…
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      ثبت درخواست
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}