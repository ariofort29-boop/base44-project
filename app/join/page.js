import Link from 'next/link';
import { Download, BookOpen, Users, Play, CheckCircle2, MessageCircle, ArrowLeft } from 'lucide-react';
import { PageHeader } from '@/components/ui';
import { getSettings } from '@/lib/data';

export const metadata = {
  title: 'راهنمای ورود به شهر',
  description: 'در چهار مرحله وارد شهر اومگا شوید: آشنایی، قوانین، آماده‌سازی VMP و ورود.',
};

const STEPS = [
  {
    n: '01',
    icon: Users,
    title: 'آشنایی با اومگا',
    body: 'با ساختار شهر، ارگان‌ها و کامیونیتی آشنا شوید. دیسکورد بهترین جای شروع است.',
    action: { href: '/departments', label: 'ارگان‌ها را ببینید' },
  },
  {
    n: '02',
    icon: BookOpen,
    title: 'مطالعه قوانین',
    body: 'قوانین رول‌پلی، رفتار در شهر و قوانین ارگان‌ها را کامل بخوانید تا از بن جلوگیری کنید.',
    action: { href: '/rules', label: 'قوانین شهر' },
  },
  {
    n: '03',
    icon: Download,
    title: 'آماده‌سازی VMP',
    body: 'پلتفرم VMP را نصب کنید، تنظیمات گرافیک و کنترل را انجام دهید و از اتصال اینترنت پایدار مطمئن شوید.',
    action: { href: 'https://vmp.gg', label: 'دریافت VMP', external: true },
  },
  {
    n: '04',
    icon: Play,
    title: 'ورود به شهر',
    body: 'شخصیت خود را بسازید، اولین شغل قانونی را انتخاب کنید و وارد شهر شوید.',
    action: { href: '/players', label: 'لیدربورد بازیکنان' },
  },
];

export default async function JoinPage() {
  const settings = await getSettings();
  const connectUrl = settings.connect_url || 'vmp://connect/omega';

  return (
    <>
      <PageHeader
        kicker="شروع بازی"
        title="در چهار مرحله وارد شهر شو"
        desc="بدون نیاز به خرید بازی، فقط با پلتفرم VMP. این مسیر را به ترتیب طی کن تا ورود بدون مشکل انجام شود."
      >
        <div className="mt-6 flex flex-wrap gap-2">
          <a href={connectUrl} className="btn btn-primary">
            <Play size={15} /> اتصال به سرور
          </a>
          <a
            href={settings.discord_url || 'https://discord.gg/omega'}
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost"
          >
            <MessageCircle size={15} /> دیسکورد
          </a>
        </div>
      </PageHeader>

      <section className="wrap py-10 md:py-14">
        <div className="grid gap-4 md:grid-cols-2">
          {STEPS.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.n} className="glass relative overflow-hidden p-5 md:p-6">
                <span className="absolute -left-2 -top-4 text-6xl font-extrabold text-white/[0.04]">
                  {s.n}
                </span>
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-cyan1/25 bg-cyan1/10 text-cyan1">
                    <Icon size={18} />
                  </span>
                  <h2 className="text-sm font-bold text-white">{s.title}</h2>
                </div>
                <p className="mt-3 text-[12px] leading-7 text-muted">{s.body}</p>
                <Link
                  href={s.action.href}
                  target={s.action.external ? '_blank' : undefined}
                  rel={s.action.external ? 'noreferrer' : undefined}
                  className="mt-4 inline-flex items-center gap-1 text-[11px] font-semibold text-cyan1"
                >
                  {s.action.label} <ArrowLeft size={12} />
                </Link>
              </div>
            );
          })}
        </div>

        <div className="glass mt-6 p-5 md:p-7">
          <h2 className="text-sm font-bold text-white">پیش‌نیازهای ورود</h2>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {[
              'ویندوز ۱۰ یا بالاتر با ۸ گیگ رم',
              'نصب پلتفرم VMP و ورود به حساب آن',
              'اینترنت پایدار با پینگ مناسب',
              'میکروفن برای رول‌پلی صوتی',
              'مطالعه کامل قوانین شهر',
              'عضویت در دیسکورد رسمی',
            ].map((r) => (
              <li key={r} className="flex items-center gap-2 text-[11.5px] text-muted">
                <CheckCircle2 size={14} className="shrink-0 text-cyan1" /> {r}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
