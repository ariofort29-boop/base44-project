import { NextResponse } from 'next/server';

export function ok(data = {}) {
  return NextResponse.json({ ok: true, ...data });
}

export function fail(message, status = 400) {
  return NextResponse.json({ ok: false, error: message }, { status });
}

const PG_ERRORS = {
  23502: 'یک فیلد الزامی خالی مانده است.',
  23503: 'ارجاع انتخاب‌شده معتبر نیست.',
  23505: 'این مقدار قبلاً ثبت شده است.',
  23514: 'مقدار وارد شده مجاز نیست.',
};

export function handle(fn) {
  return async (...args) => {
    try {
      return await fn(...args);
    } catch (err) {
      const status = err?.status || (PG_ERRORS[err?.code] ? 400 : 500);
      if (status === 500) console.error('[api]', err);
      return NextResponse.json(
        {
          ok: false,
          error:
            err?.status && err.status !== 500
              ? err.message
              : PG_ERRORS[err?.code] || 'خطای غیرمنتظره سرور',
        },
        { status }
      );
    }
  };
}

export function str(value, max = 5000) {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, max);
}

export function num(value, fallback = 0) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
