'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertCircle, Eye, EyeOff, Loader2, LogIn } from 'lucide-react';

export default function LoginForm({ next = '' }) {
  const router = useRouter();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    if (loading) return;
    setError('');

    const id = identifier.trim();
    if (!id || !password) {
      setError('نام کاربری و رمز عبور را وارد کنید.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: id, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setError(data.error || 'ورود ناموفق بود. لطفاً دوباره تلاش کنید.');
        setLoading(false);
        return;
      }
      router.push(next || '/dashboard');
      router.refresh();
    } catch {
      setError('ارتباط با سرور برقرار نشد. اتصال خود را بررسی کنید.');
      setLoading(false);
    }
  }

  return (
    <div className="w-full">
      <h2 className="text-xl font-extrabold text-white md:text-2xl">ورود به حساب</h2>
      <p className="mt-2 text-[13px] leading-6 text-muted">
        با حساب اومگا رول‌پلی خود وارد شوید.
      </p>

      <form onSubmit={onSubmit} className="mt-6 grid gap-4" noValidate>
        <div>
          <label className="label" htmlFor="login-identifier">
            نام کاربری یا ایمیل
          </label>
          <input
            id="login-identifier"
            className="field"
            type="text"
            autoComplete="username"
            dir="ltr"
            placeholder="player"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            disabled={loading}
          />
        </div>

        <div>
          <label className="label" htmlFor="login-password">
            رمز عبور
          </label>
          <div className="relative">
            <input
              id="login-password"
              className="field pe-11"
              type={show ? 'text' : 'password'}
              autoComplete="current-password"
              dir="ltr"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
            />
            <button
              type="button"
              onClick={() => setShow((v) => !v)}
              className="absolute inset-y-0 end-0 grid w-11 place-items-center text-muted transition-colors hover:text-cyan1"
              aria-label={show ? 'پنهان کردن رمز عبور' : 'نمایش رمز عبور'}
              tabIndex={0}
            >
              {show ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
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
          {loading ? <Loader2 size={16} className="animate-spin" /> : <LogIn size={16} />}
          {loading ? 'در حال ورود…' : 'ورود'}
        </button>
      </form>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
        <Link href="/forgot-password" className="link-muted text-xs">
          رمز عبور را فراموش کردی؟
        </Link>
        <Link href="/register" className="text-xs font-semibold text-cyan1 hover:text-white">
          حساب نداری؟ ثبت‌نام در اومگا
        </Link>
      </div>
    </div>
  );
}