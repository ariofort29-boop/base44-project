import Logo from '@/components/Logo';
import LoginForm from '@/components/LoginForm';
import { ShieldCheck, Users, Zap } from 'lucide-react';

export const metadata = {
  title: 'ورود به حساب',
  description: 'ورود به حساب کاربری اومگا رول‌پلی؛ سرور نقش‌آفرینی فارسی GTA.',
};

const PERKS = [
  { icon: ShieldCheck, text: 'ارگان‌های رسمی پلیس، اورژانس و عدالت' },
  { icon: Users, text: 'گنگ‌ها، شغل‌های آزاد و اقتصاد پویای شهر' },
  { icon: Zap, text: 'ایونت‌های هفتگی و کامیونیتی فعال' },
];

export default async function LoginPage({ searchParams }) {
  const params = (await searchParams) || {};
  const next =
    typeof params.next === 'string' && params.next.startsWith('/') && !params.next.startsWith('//')
      ? params.next
      : '';

  return (
    <section className="wrap py-8 md:py-14">
      <div className="grid items-stretch gap-5 lg:grid-cols-2 lg:gap-6">
        {/* Brand panel */}
        <aside className="glass relative overflow-hidden p-6 md:p-8">
          <div
            aria-hidden
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: 'url(/images/hero-city.jpg)' }}
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-b from-[#060c18]/75 via-[#060c18]/88 to-[#060c18]"
          />

          <div className="relative flex h-full flex-col">
            <div className="flex items-center gap-3">
              <Logo size={44} />
              <span className="flex flex-col leading-none">
                <span className="text-lg font-extrabold text-white">اومگا</span>
                <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-cyan1/80">
                  Omega RolePlay
                </span>
              </span>
            </div>

            <span className="kicker mt-5 w-fit">سرور نقش‌آفرینی فارسی GTA</span>
            <h1 className="mt-3 text-xl font-extrabold leading-snug text-white md:text-2xl">
              هر شب، یک داستان تازه در شهر اومگا
            </h1>
            <p className="mt-3 max-w-md text-[13px] leading-7 text-muted md:text-sm">
              وارد حساب خود شو تا درخواست‌های عضویت، تیکت‌های پشتیبانی و اعلان‌های اومگا رول‌پلی را
              از یک جا مدیریت کنی.
            </p>

            <ul className="mt-5 hidden gap-3 sm:grid">
              {PERKS.map((perk) => (
                <li
                  key={perk.text}
                  className="glass-soft flex items-center gap-3 px-4 py-3 text-xs text-white/85"
                >
                  <perk.icon size={16} className="shrink-0 text-cyan1" />
                  {perk.text}
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-6">
              <div className="hairline mb-3" />
              <p className="text-[11px] leading-6 text-muted/80">
                اجرا روی نسخه ۵ GTA با پلتفرم VMP — بدون نیاز به خرید بازی.
              </p>
            </div>
          </div>
        </aside>

        {/* Form card */}
        <div className="glass flex flex-col justify-center p-6 md:p-8">
          <LoginForm next={next} />
        </div>
      </div>
    </section>
  );
}
