'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Activity, Radio, Users, WifiOff, RefreshCw, ArrowLeft } from 'lucide-react';
import { faNum } from '@/lib/utils';

export default function ServerStatusCard({ initial }) {
  const [data, setData] = useState(initial);
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    setRefreshing(true);
    try {
      const res = await fetch('/api/server-status', { cache: 'no-store' });
      if (res.ok) setData(await res.json());
    } catch {
      /* keep previous state */
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    const id = setInterval(load, 60000);
    return () => clearInterval(id);
  }, []);

  const samples = data?.samples || [];
  const max = Math.max(1, ...samples.map((s) => s.players));
  const live = data?.connected;
  const configured = data?.configured;

  return (
    <div className="glass relative overflow-hidden p-5 md:p-7">
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyan1/10 blur-3xl" />
      <div className="relative flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="kicker">
              <Radio size={12} /> وضعیت زنده شهر
            </span>
          </div>
          <h3 className="mt-3 text-lg font-extrabold text-white md:text-2xl">
            {live && data.is_online ? 'شهر اومگا آنلاین است' : 'وضعیت سرور'}
          </h3>
          <p className="mt-1.5 max-w-md text-[12px] leading-6 text-muted">
            {live
              ? 'این آمار به‌صورت خودکار از API سرور خوانده می‌شود.'
              : configured
                ? 'اتصال به API سرور برقرار نشد؛ آخرین مقدار ثبت‌شده نمایش داده می‌شود.'
                : 'API وضعیت سرور هنوز تنظیم نشده است. مدیر می‌تواند آدرس API را از پنل مدیریت وارد کند تا آمار خودکار به‌روز شود.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[11px] font-semibold ${
              live && data.is_online
                ? 'border-cyan1/40 bg-cyan1/10 text-cyan1'
                : 'border-white/10 bg-white/5 text-muted'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                live && data.is_online ? 'bg-cyan1 glow-dot' : 'bg-muted/60'
              }`}
            />
            {live && data.is_online ? 'آنلاین' : 'آفلاین'}
          </span>
          <button
            onClick={load}
            aria-label="به‌روزرسانی"
            className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-muted transition-colors hover:text-cyan1"
          >
            <RefreshCw size={14} className={refreshing ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      <div className="relative mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-white/8 bg-white/[0.03] p-4">
          <div className="flex items-center gap-2 text-[11px] text-muted">
            <Users size={13} className="text-cyan1" /> بازیکنان آنلاین
          </div>
          <p className="mt-1.5 text-2xl font-extrabold text-white">
            {live ? faNum(data.players_online) : '—'}
            {data.max_players ? (
              <span className="ms-1 text-xs font-medium text-muted">/ {faNum(data.max_players)}</span>
            ) : null}
          </p>
        </div>
        <div className="rounded-xl border border-white/8 bg-white/[0.03] p-4">
          <div className="flex items-center gap-2 text-[11px] text-muted">
            {live ? <Activity size={13} className="text-purple1" /> : <WifiOff size={13} className="text-orange1" />}
            منبع داده
          </div>
          <p className="mt-1.5 text-sm font-bold text-white">
            {live ? 'API سرور (خودکار)' : configured ? 'آخرین مقدار ثبت‌شده' : 'تنظیم نشده'}
          </p>
        </div>
      </div>

      <div className="relative mt-5">
        <div className="mb-2 flex items-center justify-between text-[11px] text-muted">
          <span>فعالیت هفت روز گذشته</span>
          <span>اوج: {faNum(max)} بازیکن</span>
        </div>
        <div className="flex h-24 items-end gap-1.5 md:h-28">
          {samples.map((s) => (
            <div key={s.label} className="flex flex-1 flex-col items-center gap-1.5">
              <div className="relative flex h-full w-full items-end">
                <div
                  className="w-full rounded-t-md bg-gradient-to-t from-cyan1/15 via-cyan1/40 to-cyan1/80"
                  style={{ height: `${Math.max(8, (s.players / max) * 100)}%` }}
                  title={`${s.label}: ${faNum(s.players)}`}
                />
              </div>
              <span className="text-[9px] text-muted/80">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative mt-5 flex flex-wrap gap-2">
        <Link href="/join" className="btn btn-primary btn-sm">
          مراحل ورود به شهر <ArrowLeft size={14} />
        </Link>
        <a
          href="https://discord.gg/omega"
          target="_blank"
          rel="noreferrer"
          className="btn btn-ghost btn-sm"
        >
          عضویت در دیسکورد
        </a>
      </div>
    </div>
  );
}
