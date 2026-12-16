import Link from 'next/link';
import Logo from './Logo';
import { Instagram, Twitch, Send, MessageCircle } from 'lucide-react';

const PAGE_LINKS = [
  { href: '/', label: 'صفحه اصلی' },
  { href: '/departments', label: 'ارگان‌ها' },
  { href: '/rules', label: 'قوانین' },
  { href: '/gallery', label: 'گالری' },
  { href: '/dashboard', label: 'پنل کاربری' },
  { href: '/support', label: 'پشتیبانی' },
];

const SOCIALS = [
  { key: 'telegram_url', label: 'تلگرام', icon: Send, color: '#588CE2', fallback: 'https://t.me/omega' },
  { key: 'instagram_url', label: 'اینستاگرام', icon: Instagram, color: '#FF5C7A', fallback: 'https://instagram.com/omega' },
  { key: 'twitch_url', label: 'توییچ', icon: Twitch, color: '#8E5BD9', fallback: 'https://twitch.tv/omega' },
  { key: 'discord_url', label: 'دیسکورد', icon: MessageCircle, color: '#75A7FF', fallback: 'https://discord.gg/omega' },
];

export default function SiteFooter({ settings = {} }) {
  return (
    <footer className="relative mt-20 border-t border-white/10 bg-[#050811]/80">
      <div className="pointer-events-none absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-cyan1/40 to-transparent" />
      <div className="wrap grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr] md:py-16">
        <div>
          <div className="flex items-center gap-3">
            <Logo size={44} />
            <div>
              <p className="text-base font-extrabold text-white">اومگا رول‌پلی</p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-yellow1/80">
                Omega RolePlay
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-[13px] leading-7 text-muted">
            شهر اومگا یک دنیای دوم است؛ با قانون، شغل، اقتصاد و آدم‌هایی که هر شب داستان خودشان را
            بازی می‌کنند. بدون نیاز به خرید بازی، فقط با VMP وارد شو.
          </p>
          <div className="mt-5 flex items-center gap-2">
            {SOCIALS.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.key}
                  href={settings[s.key] || s.fallback}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-white/[0.03] transition-all hover:-translate-y-0.5"
                  style={{ color: s.color }}
                >
                  <Icon size={16} />
                </a>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold text-white">صفحات</h3>
          <ul className="mt-4 grid gap-2.5 text-[13px]">
            {PAGE_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-muted">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold text-white">شروع بازی</h3>
          <ul className="mt-4 grid gap-2.5 text-[13px]">
            <li>
              <Link href="/join" className="link-muted">راهنمای ورود به شهر</Link>
            </li>
            <li>
              <Link href="/recruitment" className="link-muted">آگهی‌های عضویت</Link>
            </li>
            <li>
              <Link href="/players" className="link-muted">لیدربورد بازیکنان</Link>
            </li>
            <li>
              <Link href="/shop" className="link-muted">فروشگاه شهر</Link>
            </li>
            <li>
              <Link href="/news" className="link-muted">اخبار و اطلاعیه‌ها</Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="hairline" />
      <div className="wrap flex flex-col items-center justify-between gap-3 py-5 text-[11px] text-muted/70 md:flex-row">
        <p>© {new Date().getFullYear()} اومگا رول‌پلی — تمامی حقوق محفوظ است.</p>
        <p>ساخته شده برای کامیونیتی فارسی GTA RolePlay</p>
      </div>
    </footer>
  );
}
