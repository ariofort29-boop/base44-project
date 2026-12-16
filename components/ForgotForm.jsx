'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AlertCircle, CheckCircle2, KeyRound, LifeBuoy, Loader2 } from 'lucide-react';
import { faNum } from '@/lib/utils';

export default function ForgotForm() {
  const [identifier, setIdentifier] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(null); // { created, ticketId }

  async function onSubmit(e) {
    e.preventDefault();
    if (loading) return;
    setError('');

    const id = identifier.trim();
    if (!id) {
      setError('نام کاربری یا ایمیل حساب خود را وارد کنید.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/forgot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: id }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setError(data.error || 'ثبت درخواست ناموفق بود. لطفاً دوباره تلاش کنید.');
        setLoading(false);
        return;
      }
      setDone({ created: !!data.created, ticketId: data.ticketId });
      setLoading(false);
    } catch {
      setError('ارتباط با سرور برقرار نشد. اتصال خود را بررسی کنید.');
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="glass-soft mt-6 p-5 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-cyan1/25 bg-cyan1/10 text-cyan1">
          {done.created ? <CheckCircle2 size={26} /> : <LifeBuoy size={26} />}
        </div>
        {done.created ? (
          <>
            <p className="mt-4 text-sm font-bold text-white">درخواست بازیابی ثبت شد</p>
            <p className="mt-2 text-xs leading-6 text-muted">
              تیکت پشتیبانی با شماره{' '}
              <span className="font-bold text-cyan1">#{faNum(done.ticketId)}</span> برای کادر سرور
              اومگا ساخته شد. پاسخ کارشناسان در همان تیکت ارسال می‌شود.
            </p>
            <Link href="/dashboard/tickets" className="btn btn-primary btn-sm mt-4">
              مشاهده تیکت‌ها
            </Link>
          </>
        ) : (
          <>
            <p className="mt-4 text-sm font-bold text-white">حسابی با این مشخصات پیدا نشد</p>
            <p className="mt-2 text-xs leading-6 text-muted">
              نام کاربری یا ایمیل واردشده با هیچ حسابی در اومگا رول‌پلی مطابقت ندارد. مشخصات را
              بررسی کن یا از صفحه ثبت‌نام حساب جدید بساز.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  setDone(null);
                  setIdentifier('');
                }}
              >
                تلاش مجدد
              </button>
              <Link href="/register" className="btn btn-primary btn-sm">
                ثبت‌نام در اومگا
              </Link>
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-6 grid gap-4" noValidate>
      <div>
        <label className="label" htmlFor="forgot-identifier">
          نام کاربری یا ایمیل
        </label>
        <input
          id="forgot-identifier"
          className="field"
          type="text"
          dir="ltr"
          autoComplete="username"
          placeholder="player یا you@example.com"
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
          disabled={loading}
        />
      </div>

      {error && (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-red1/35 bg-red1/10 px-3 py-2.5 text-xs leading-6 text-red1"
        >
          <AlertCircle size={15} className="mt-0.5 shrink-0" />
          {error}
        </p>
      )}

      <button type="submit" className="btn btn-primary w-full" disabled={loading}>
        {loading ? <Loader2 size={16} className="animate-spin" /> : <KeyRound size={16} />}
        {loading ? 'در حال ثبت درخواست…' : 'ثبت درخواست بازیابی'}
      </button>

      <p className="text-center text-[11px] leading-6 text-muted/80">
        حساب نداری؟{' '}
        <Link href="/register" className="font-semibold text-cyan1 hover:text-white">
          ثبت‌نام در اومگا
        </Link>
      </p>
    </form>
  );
}