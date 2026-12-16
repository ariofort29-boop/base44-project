import Link from 'next/link';

const TABS = [
  { key: 'ads', href: '/recruitment', label: 'عضویت‌گیری' },
  { key: 'territories', href: '/territories', label: 'قلمرو' },
  { key: 'gangs', href: '/gangs', label: 'گروه‌ها' },
  { key: 'wars', href: '/wars', label: 'جنگ‌ها' },
  { key: 'forced', href: '/forced-purchases', label: 'خرید اجباری' },
  { key: 'players', href: '/players', label: 'بازیکنان' },
];

export default function CommunityTabs({ active }) {
  return (
    <div className="no-scrollbar -mx-1 flex gap-1.5 overflow-x-auto rounded-2xl border border-white/8 bg-white/[0.03] p-1.5">
      {TABS.map((tab) => {
        const isActive = tab.key === active;
        return (
          <Link
            key={tab.key}
            href={tab.href}
            className={`flex-1 whitespace-nowrap rounded-xl px-4 py-2.5 text-center text-[12px] font-semibold transition-all md:text-[13px] ${
              isActive
                ? 'bg-gradient-to-b from-cyan1/20 to-cyan1/5 text-cyan1 shadow-[inset_0_0_0_1px_rgba(117,167,255,0.35)]'
                : 'text-muted hover:bg-white/5 hover:text-white'
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}
