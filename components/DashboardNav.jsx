'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Bell,
  ClipboardList,
  LayoutDashboard,
  LifeBuoy,
  Shield,
  UserRound,
} from 'lucide-react';

export default function DashboardNav({ role = 'user' }) {
  const pathname = usePathname();

  const links = [
    { href: '/dashboard', label: 'خلاصه', icon: LayoutDashboard },
    { href: '/dashboard/profile', label: 'پروفایل', icon: UserRound },
    { href: '/dashboard/applications', label: 'درخواست‌های عضویت', icon: ClipboardList },
    { href: '/dashboard/tickets', label: 'تیکت‌ها', icon: LifeBuoy },
    { href: '/dashboard/notifications', label: 'اعلان‌ها', icon: Bell },
  ];

  if (role !== 'user') {
    links.push({ href: '/admin', label: 'پنل مدیریت', icon: Shield });
  }

  const isActive = (href) =>
    href === '/dashboard' ? pathname === href : pathname.startsWith(href);

  return (
    <>
      {/* Desktop sidebar */}
      <nav aria-label="منوی پنل کاربری" className="glass hidden h-fit p-2 lg:block">
        {links.map((link) => {
          const active = isActive(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? 'page' : undefined}
              className={`mb-1 flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-[13px] font-medium transition-colors last:mb-0 ${
                active
                  ? 'bg-cyan1/10 text-cyan1'
                  : 'text-muted hover:bg-white/5 hover:text-white'
              }`}
            >
              <link.icon
                size={16}
                className={active ? 'text-cyan1' : link.href === '/admin' ? 'text-purple1' : 'text-muted'}
              />
              {link.label}
            </Link>
          );
        })}
      </nav>

      {/* Mobile tab bar */}
      <nav
        aria-label="منوی پنل کاربری"
        className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:hidden"
      >
        {links.map((link) => {
          const active = isActive(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? 'page' : undefined}
              className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                active
                  ? 'border-cyan1/40 bg-cyan1/10 text-cyan1'
                  : 'border-white/10 bg-white/[0.03] text-muted'
              }`}
            >
              <link.icon size={14} />
              {link.label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}