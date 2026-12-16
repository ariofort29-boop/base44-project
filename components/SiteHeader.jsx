'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Logo from './Logo';
import { Menu, X, LogIn, LayoutDashboard, Shield, ChevronDown } from 'lucide-react';

const NAV = [
  { href: '/', label: 'خانه' },
  { href: '/departments', label: 'ارگان‌ها' },
  { href: '/recruitment', label: 'آگهی‌های عضویت' },
  { href: '/gangs', label: 'گنگ‌ها' },
  { href: '/wars', label: 'جنگ‌ها' },
  { href: '/players', label: 'بازیکنان' },
  { href: '/shop', label: 'فروشگاه' },
  { href: '/rules', label: 'قوانین' },
  { href: '/gallery', label: 'گالری' },
  { href: '/support', label: 'پشتیبانی' },
];

export default function SiteHeader({ user }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const isActive = (href) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#070b16]/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="wrap flex h-[68px] items-center justify-between gap-3 md:h-[76px]">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5" aria-label="اومگا رول‌پلی">
          <Logo size={40} />
          <span className="flex flex-col leading-none">
            <span className="text-[17px] font-extrabold tracking-tight text-white md:text-lg">
              اومگا
            </span>
            <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-cyan1/70">
              Omega RolePlay
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-lg px-3 py-2 text-[13px] font-medium transition-colors ${
                isActive(item.href)
                  ? 'bg-cyan1/10 text-cyan1'
                  : 'text-muted hover:bg-white/5 hover:text-white'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {user ? (
            <div className="relative">
              <button
                onClick={() => setMenuOpen((v) => !v)}
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] py-1.5 pe-2 ps-1.5 text-xs font-semibold text-white transition-colors hover:border-cyan1/40"
              >
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-gradient-to-br from-cyan1/30 to-purple1/25 text-[11px] font-bold text-white">
                  {(user.display_name || user.username || '?').slice(0, 1)}
                </span>
                <span className="hidden max-w-[92px] truncate sm:block">
                  {user.display_name || user.username}
                </span>
                <ChevronDown size={14} className="text-muted" />
              </button>
              {menuOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                  <div className="absolute left-0 top-[calc(100%+8px)] z-20 w-52 overflow-hidden rounded-xl border border-white/10 bg-[#0c1322] p-1.5 shadow-card">
                    <Link
                      href="/dashboard"
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-white/90 hover:bg-white/5"
                    >
                      <LayoutDashboard size={15} className="text-cyan1" /> پنل کاربری
                    </Link>
                    {user.role !== 'user' && (
                      <Link
                        href="/admin"
                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-white/90 hover:bg-white/5"
                      >
                        <Shield size={15} className="text-purple1" /> پنل مدیریت
                      </Link>
                    )}
                    <form action="/api/auth/logout" method="post">
                      <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-right text-xs text-red1/90 hover:bg-red1/10">
                        خروج از حساب
                      </button>
                    </form>
                  </div>
                </>
              )}
            </div>
          ) : (
            <Link href="/login" className="btn btn-primary btn-sm md:px-5 md:py-2.5 md:text-sm">
              <LogIn size={15} />
              ورود
            </Link>
          )}

          <button
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white lg:hidden"
            aria-label="منو"
            aria-expanded={open}
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* Mobile sheet */}
      <div
        className={`fixed inset-x-0 top-[68px] z-40 origin-top overflow-hidden border-t border-white/10 bg-[#070b16]/97 backdrop-blur-2xl transition-all duration-300 lg:hidden ${
          open ? 'max-h-[calc(100dvh-68px)] opacity-100' : 'pointer-events-none max-h-0 opacity-0'
        }`}
      >
        <nav className="wrap grid gap-1.5 py-4">
          {NAV.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              style={{ transitionDelay: open ? `${i * 26}ms` : '0ms' }}
              className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm transition-all duration-300 ${
                open ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
              } ${
                isActive(item.href)
                  ? 'border-cyan1/35 bg-cyan1/10 text-cyan1'
                  : 'border-white/5 bg-white/[0.02] text-white/85'
              }`}
            >
              {item.label}
              <span className="text-[10px] text-muted/60">›</span>
            </Link>
          ))}
          <div className="mt-2 grid grid-cols-2 gap-2">
            {user ? (
              <>
                <Link href="/dashboard" className="btn btn-ghost btn-sm">
                  پنل کاربری
                </Link>
                {user.role !== 'user' ? (
                  <Link href="/admin" className="btn btn-primary btn-sm">
                    پنل مدیریت
                  </Link>
                ) : (
                  <Link href="/support" className="btn btn-primary btn-sm">
                    پشتیبانی
                  </Link>
                )}
              </>
            ) : (
              <>
                <Link href="/login" className="btn btn-primary btn-sm">
                  ورود
                </Link>
                <Link href="/register" className="btn btn-ghost btn-sm">
                  ثبت‌نام
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
