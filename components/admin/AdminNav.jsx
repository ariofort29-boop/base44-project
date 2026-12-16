'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Logo from '@/components/Logo';
import { Avatar } from '@/components/ui';
import {
  LayoutDashboard,
  Users,
  ClipboardList,
  Shield,
  Megaphone,
  Skull,
  MapPin,
  Gamepad2,
  Images,
  LifeBuoy,
  Newspaper,
  Activity,
  Settings,
  Home,
  Swords,
  ShieldAlert,
  Map as MapIcon,
  Menu,
  X,
} from 'lucide-react';

const NAV = [
  { href: '/admin', label: 'داشبورد', icon: LayoutDashboard },
  { href: '/admin/users', label: 'کاربران', icon: Users },
  { href: '/admin/applications', label: 'درخواست‌های عضویت', icon: ClipboardList },
  { href: '/admin/departments', label: 'ارگان‌ها', icon: Shield },
  { href: '/admin/recruitment', label: 'آگهی‌ها', icon: Megaphone },
  { href: '/admin/gangs', label: 'گنگ‌ها', icon: Skull },
  { href: '/admin/houses', label: 'خانه‌ها', icon: Home },
  { href: '/admin/territories', label: 'قلمروها', icon: MapPin },
  { href: '/admin/map', label: 'مدیریت نقشه', icon: MapIcon },
  { href: '/admin/wars', label: 'جنگ‌ها', icon: Swords },
  { href: '/admin/forced-purchases', label: 'خریدهای اجباری', icon: ShieldAlert },
  { href: '/admin/players', label: 'بازیکنان', icon: Gamepad2 },
  { href: '/admin/gallery', label: 'گالری', icon: Images },
  { href: '/admin/tickets', label: 'تیکت‌ها', icon: LifeBuoy },
  { href: '/admin/news', label: 'اخبار', icon: Newspaper },
  { href: '/admin/status', label: 'وضعیت سرور', icon: Activity },
  { href: '/admin/settings', label: 'تنظیمات', icon: Settings },
];

function useActive() {
  const pathname = usePathname();
  return (href) => (href === '/admin' ? pathname === '/admin' : pathname.startsWith(href));
}

function UserChip({ user }) {
  const name = user.display_name || user.username || 'کاربر';
  const roleLabel = user.role === 'admin' ? 'مدیر کل' : user.role === 'staff' ? 'پشتیبان' : 'کاربر';
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-2.5">
      <Avatar name={name} src={user.avatar_url} size={38} />
      <div className="min-w-0">
        <p className="truncate text-xs font-bold text-white">{name}</p>
        <p className="mt-0.5 text-[10px] text-muted">
          {roleLabel} · @{user.username}
        </p>
      </div>
    </div>
  );
}

function NavLinks({ onNavigate, isActive, compact = false }) {
  return (
    <nav className={`no-scrollbar grid gap-1 overflow-y-auto ${compact ? 'pb-2' : 'flex-1 py-2'}`}>
      {NAV.map(({ href, label, icon: Icon }) => {
        const active = isActive(href);
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 text-[13px] font-semibold transition-colors ${
              active
                ? 'border-cyan1/35 bg-cyan1/10 text-cyan1'
                : 'border-transparent text-white/70 hover:border-white/[0.08] hover:bg-white/[0.04] hover:text-white'
            }`}
          >
            <Icon size={16} className={active ? 'text-cyan1' : 'text-muted'} />
            <span className="truncate">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export default function AdminNav({ user }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = useActive();

  // بستن منوی موبایل بعد از هر ناوبری
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // قفل اسکرول صفحه وقتی کشو باز است
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      {/* نوار بالای موبایل */}
      <div className="sticky top-[68px] z-40 border-b border-white/[0.08] bg-[#060c18]/90 backdrop-blur-xl md:hidden">
        <div className="flex h-14 items-center justify-between gap-3 px-4">
          <div className="flex items-center gap-2.5">
            <Logo size={32} />
            <div className="leading-none">
              <p className="text-sm font-extrabold text-white">پنل مدیریت</p>
              <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-cyan1/70">
                Omega RolePlay
              </p>
            </div>
          </div>
          <button
            onClick={() => setOpen(true)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white"
            aria-label="باز کردن منوی مدیریت"
          >
            <Menu size={18} />
          </button>
        </div>
      </div>

      {/* سایدبار ثابت دسکتاپ (سمت راست) */}
      <aside className="fixed bottom-0 right-0 top-[76px] z-40 hidden w-64 flex-col border-s border-white/[0.08] bg-[#0b1530]/95 px-4 pb-4 pt-6 backdrop-blur-2xl md:flex">
        <Link href="/admin" className="flex items-center gap-3 px-1">
          <Logo size={42} />
          <span className="flex flex-col leading-none">
            <span className="text-[15px] font-extrabold text-white">پنل مدیریت</span>
            <span className="mt-1.5 text-[9px] font-semibold uppercase tracking-[0.22em] text-cyan1/70">
              Omega RolePlay
            </span>
          </span>
        </Link>
        <div className="hairline my-4" />
        <NavLinks isActive={isActive} />
        <div className="hairline my-3" />
        <UserChip user={user} />
      </aside>

      {/* کشوی موبایل */}
      {open && (
        <div className="fixed inset-0 z-[70] md:hidden">
          <div className="absolute inset-0 bg-[#050a14]/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 right-0 flex w-[85%] max-w-xs flex-col border-s border-white/10 bg-[#0b1530] px-4 pb-4 pt-5 shadow-2xl">
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-2.5">
                <Logo size={36} />
                <div className="leading-none">
                  <p className="text-sm font-extrabold text-white">پنل مدیریت</p>
                  <p className="mt-1 text-[8px] font-semibold uppercase tracking-[0.2em] text-cyan1/70">
                    Omega RolePlay
                  </p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-white"
                aria-label="بستن منو"
              >
                <X size={17} />
              </button>
            </div>
            <div className="hairline my-4" />
            <NavLinks isActive={isActive} onNavigate={() => setOpen(false)} compact />
            <div className="mt-auto">
              <div className="hairline my-3" />
              <UserChip user={user} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}