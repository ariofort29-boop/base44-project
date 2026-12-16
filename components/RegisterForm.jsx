'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, Loader2, UserPlus } from 'lucide-react';

const USERNAME_RE = /^[a-zA-Z0-9_.]{3,24}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function RegisterForm() {
  const router = useRouter();
  const [form, setForm] = useState({
    username: '',
    email: '',
    player_uid: '',
    password: '',
    confirm: '',
  });
  const [errors, setErrors] = useState({});
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  function validate() {
    const next = {};
    if (!USERNAME_RE.test(form.username.trim()))
      next.username = 'نام کاربری باید ۳ تا ۲۴ کاراکتر انگلیسی، عدد، نقطه یا زیرخط باشد.';
    if (!EMAIL_RE.test(form.email.trim())) next.email = 'ایمیل معتبر نیست.';
    if (form.password.length < 8) next.password = 'رمز عبور باید حداقل ۸ کاراکتر باشد.';
    if (form.confirm !== form.password) next.confirm = 'تکرار رمز عبور با رمز عبور یکسان نیست.';
    return next;
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (loading) return;
    setError('');
    const fieldErrors = validate();
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length) return;

    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: form.username.trim(),
          email: form.email.trim(),
          password: form.password,
          player_uid: form.player_uid.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setError(data.error || 'ثبت‌نام ناموفق بود. لطفاً دوباره تلاش کنید.');
        setLoading(false);
        return;
      }
      router.push('/dashboard');
      router.refresh();
    } catch {
      setError('ارتباط با سرور برقرار نشد. اتصال خود را بررسی کنید.');
      setLoading(false);
    }
  }

  const fieldError = (key) =>
    errors[key] ? (
      <p role="alert" className="mt-1.5 text-[11px] text-red1">
        {errors[key]}
      </p>
    ) : null;

  return (
    <form onSubmit={onSubmit} className="mt-6 grid gap-4" noValidate>
      <div>
        <label className="label" htmlFor="reg-username">
          نام کاربری <span className="text-red1">*</span>
        </label>
        <input
          id="reg-username"
          className="field"
          type="text"
          dir="ltr"
          autoComplete="username"
          placeholder="omega_player"
          value={form.username}
          onChange={set('username')}
          aria-invalid={!!errors.username}
          disabled={loading}
        />
        {fieldError('username')}
      </div>

      <div>
        <label className="label" htmlFor="reg-email">
          ایمیل <span className="text-red1">*</span>
        </label>
        <input
          id="reg-email"
          className="field"
          type="email"
          dir="ltr"
          autoComplete="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={set('email')}
          aria-invalid={!!errors.email}
          disabled={loading}
        />
        {fieldError('email')}
      </div>

      <div>
        <label className="label" htmlFor="reg-uid">
          شناسه کاربری در سرور <span className="text-muted/70">(اختیاری)</span>
        </label>
        <input
          id="reg-uid"
          className="field"
          type="text"
          dir="ltr"
          placeholder="مثلاً 125"
          value={form.player_uid}
          onChange={set('player_uid')}
          disabled={loading}
        />
        <p className="mt-1.5 text-[11px] leading-5 text-muted/80">
          اگر از قبل داخل سرور اومگا بازی کرده‌ای، شناسه (ID) بازیکن خود را وارد کن.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="reg-password">
            رمز عبور <span className="text-red1">*</span>
          </label>
          <input
            id="reg-password"
            className="field"
            type="password"
            dir="ltr"
            autoComplete="new-password"
            placeholder="حداقل ۸ کاراکتر"
            value={form.password}
            onChange={set('password')}
            aria-invalid={!!errors.password}
            disabled={loading}
          />
          {fieldError('password')}
        </div>
        <div>
          <label className="label" htmlFor="reg-confirm">
            تکرار رمز عبور <span className="text-red1">*</span>
          </label>
          <input
            id="reg-confirm"
            className="field"
            type="password"
            dir="ltr"
            autoComplete="new-password"
            placeholder="••••••••"
            value={form.confirm}
            onChange={set('confirm')}
            aria-invalid={!!errors.confirm}
            disabled={loading}
          />
          {fieldError('confirm')}
        </div>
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
        {loading ? <Loader2 size={16} className="animate-spin" /> : <UserPlus size={16} />}
        {loading ? 'در حال ساخت حساب…' : 'ساخت حساب'}
      </button>

      <p className="text-center text-xs text-muted">
        از قبل حساب داری؟{' '}
        <Link href="/login" className="font-semibold text-cyan1 hover:text-white">
          ورود به حساب
        </Link>
      </p>
    </form>
  );
}