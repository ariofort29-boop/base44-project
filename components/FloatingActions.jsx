'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowUp, HelpCircle, LayoutGrid, Moon, Sun, X } from 'lucide-react';

const QUICK_LINKS = [
  { href: '/departments', label: 'ارگان‌ها' },
  { href: '/recruitment', label: 'آگهی‌ها' },
  { href: '/gangs', label: 'گنگ‌ها' },
  { href: '/players', label: 'بازیکنان' },
  { href: '/shop', label: 'فروشگاه' },
  { href: '/support', label: 'پشتیبانی' },
];

export default function FloatingActions() {
  const [visible, setVisible] = useState(false);
  const [quick, setQuick] = useState(false);
  const [help, setHelp] = useState(false);
  const [theme, setTheme] = useState('night');

  useEffect(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('omega-theme') : null;
    const initial = saved === 'soft' ? 'soft' : 'night';
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
  }, []);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'night' ? 'soft' : 'night';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem('omega-theme', next);
  };

  const btn =
    'grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-[#0d1835]/90 text-white/85 backdrop-blur-xl shadow-card transition-all hover:border-cyan1/40 hover:text-cyan1 active:scale-95';

  return (
    <>
      {quick && (
        <div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm lg:hidden" onClick={() => setQuick(false)}>
          <div
            className="absolute bottom-0 inset-x-0 rounded-t-3xl border-t border-white/10 bg-[#0b1530] p-5 pb-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm font-bold text-white">دسترسی سریع</p>
              <button onClick={() => setQuick(false)} aria-label="بستن" className="text-muted">
                <X size={18} />
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {QUICK_LINKS.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setQuick(false)}
                  className="rounded-xl border border-white/8 bg-white/[0.03] px-2 py-4 text-center text-[11px] font-medium text-white/85"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {help && (
        <div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm" onClick={() => setHelp(false)}>
          <div
            className="absolute bottom-0 inset-x-0 rounded-t-3xl border-t border-cyan1/20 bg-[#0b1530] p-5 pb-8 md:bottom-24 md:inset-x-auto md:left-6 md:w-80 md:rounded-2xl md:border"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-bold text-white">راهنمای سریع</p>
              <button onClick={() => setHelp(false)} aria-label="بستن" className="text-muted">
                <X size={18} />
              </button>
            </div>
            <ol className="grid gap-2.5 text-[12px] leading-6 text-muted">
              <li>۱. قوانین شهر را از صفحه قوانین بخوانید.</li>
              <li>۲. VMP را نصب کنید و به سرور اومگا وصل شوید.</li>
              <li>۳. در دیسکورد عضو شوید تا از ایونت‌ها باخبر شوید.</li>
              <li>۴. برای ارگان یا گنگ درخواست عضویت ثبت کنید.</li>
            </ol>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Link href="/join" className="btn btn-primary btn-sm">راهنمای کامل</Link>
              <Link href="/support" className="btn btn-ghost btn-sm">پشتیبانی</Link>
            </div>
          </div>
        </div>
      )}

      <div className="fixed bottom-5 left-4 z-50 flex flex-col items-center gap-2.5 md:bottom-6 md:left-6">
        <button onClick={toggleTheme} className={btn} aria-label="تغییر ظاهر" title="تغییر ظاهر">
          {theme === 'night' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button onClick={() => setQuick(true)} className={`${btn} lg:hidden`} aria-label="منوی سریع">
          <LayoutGrid size={18} />
        </button>
        <button onClick={() => setHelp(true)} className={btn} aria-label="راهنما">
          <HelpCircle size={18} />
        </button>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={`${btn} transition-all duration-300 ${
            visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
          }`}
          aria-label="بازگشت به بالا"
        >
          <ArrowUp size={18} />
        </button>
      </div>
    </>
  );
}
