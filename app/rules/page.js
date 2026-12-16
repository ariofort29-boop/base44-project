import Link from 'next/link';
import { AlertTriangle, BookOpen, ShieldCheck, Gavel, Car, Users } from 'lucide-react';
import { PageHeader } from '@/components/ui';

export const metadata = {
  title: 'قوانین شهر',
  description: 'قوانین عمومی، رول‌پلی، ارگان‌ها و رانندگی در شهر اومگا.',
};

const SECTIONS = [
  {
    icon: ShieldCheck,
    color: '#75A7FF',
    title: 'قوانین عمومی',
    rules: [
      'احترام به تمام بازیکنان و مدیران الزامی است؛ توهین، تبعیض و آزار در هر شکل باعث بن می‌شود.',
      'استفاده از هر نوع چیت، ماکرو یا نرم‌افزار کمکی ممنوع است.',
      'سوءاستفاده از باگ‌های بازی باید فوراً به پشتیبانی گزارش شود؛ استفاده از باگ جرم است.',
      'ساخت چند حساب برای دور زدن بن، منجر به بن دائمی می‌شود.',
      'اطلاعات شخصی بازیکنان (دکس) محرمانه است و انتشار آن بن دائمی دارد.',
    ],
  },
  {
    icon: BookOpen,
    color: '#8E5BD9',
    title: 'قوانین رول‌پلی',
    rules: [
      'شخصیت خود را جدا از زندگی واقعی نگه دارید؛ صحبت درباره مسائل بیرون از بازی (متاگیمینگ) ممنوع است.',
      'پاورگیمینگ: انجام کارهایی که در دنیای واقعی ممکن نیست، ممنوع است.',
      'رول‌پلی ترس (Fear RP): در موقعیت خطر باید رفتار واقعی و محتاطانه داشته باشید.',
      'ارزش زندگی (Value of Life): جان شخصیت شما ارزشمند است؛ خودکشی یا بی‌توجهی به تهدید ممنوع.',
      'آر پی غیرضروری و بی‌هدف که تجربه دیگران را خراب کند، تخلف است.',
    ],
  },
  {
    icon: Gavel,
    color: '#588CE2',
    title: 'قوانین ارگان‌ها',
    rules: [
      'هر عضو ارگان باید در محدوده اختیارات خود عمل کند.',
      'سوءاستفاده از قدرت (کیک، بن، جریمه ناعادلانه) تخلف سنگین است.',
      'حضور منظم در شیفت‌ها و ایونت‌های ارگان الزامی است.',
      'اطلاعات محرمانه ارگان نباید به بیرون درز کند.',
      'ترک ارگان باید با اطلاع فرمانده و به‌صورت درون بازی انجام شود.',
    ],
  },
  {
    icon: Car,
    color: '#FF9A5C',
    title: 'قوانین رانندگی و خیابان',
    rules: [
      'رانندگی پرخطر و تصادف عمدی با بازیکنان دیگر ممنوع است.',
      'مسابقات خیابانی فقط در مناطق مشخص‌شده برگزار می‌شود.',
      'پارک کردن در مسیر آمبولانس و پلیس تخلف است.',
      'رانندگی بدون گواهی‌نامه درون بازی برای جاب‌های حمل‌ونقل ممنوع است.',
    ],
  },
  {
    icon: Users,
    color: '#FF5C7A',
    title: 'قوانین گنگ‌ها',
    rules: [
      'جنگ گنگ‌ها فقط با هماهنگی و اعلام قبلی انجام می‌شود.',
      'حمله به پایگاه گنگ بدون دلیل رول‌پلی ممنوع است.',
      'استخدام عضو جدید باید از طریق آگهی‌های عضویت‌گیری انجام شود.',
      'کشتار بی‌دلیل (Deathmatch) در هر شرایطی ممنوع است.',
    ],
  },
];

export default function RulesPage() {
  return (
    <>
      <PageHeader
        kicker="قوانین"
        title="قوانین شهر اومگا"
        desc="رعایت این قوانین برای همه بازیکنان، اعضای ارگان‌ها و مدیران الزامی است. ناآگاهی از قانون، دلیل تخلف نیست."
      >
        <div className="mt-5 flex items-start gap-2 rounded-xl border border-orange1/25 bg-orange1/10 px-4 py-3 text-[11px] leading-6 text-orange1">
          <AlertTriangle size={15} className="mt-0.5 shrink-0" />
          تخلف از قوانین می‌تواند منجر به اخطار، بن موقت یا بن دائمی شود. تصمیم نهایی با تیم مدیریت است.
        </div>
      </PageHeader>

      <section className="wrap py-10 md:py-14">
        <div className="grid gap-4 lg:grid-cols-2">
          {SECTIONS.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.title} className="glass p-5 md:p-6">
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-10 w-10 place-items-center rounded-xl"
                    style={{ color: s.color, background: `${s.color}18`, border: `1px solid ${s.color}30` }}
                  >
                    <Icon size={18} />
                  </span>
                  <h2 className="text-sm font-bold text-white">{s.title}</h2>
                </div>
                <ol className="mt-4 grid gap-2.5">
                  {s.rules.map((r, i) => (
                    <li key={i} className="flex gap-2.5 text-[11.5px] leading-7 text-muted">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ background: s.color }}
                      />
                      {r}
                    </li>
                  ))}
                </ol>
              </div>
            );
          })}
        </div>

        <div className="glass mt-6 flex flex-col items-center justify-between gap-3 p-6 text-center md:flex-row md:text-right">
          <div>
            <p className="text-sm font-bold text-white">سؤالی درباره قوانین داری؟</p>
            <p className="mt-1 text-[11px] text-muted">تیکت بزن یا در دیسکورد از تیم پشتیبانی بپرس.</p>
          </div>
          <div className="flex gap-2">
            <Link href="/support" className="btn btn-primary btn-sm">ارسال تیکت</Link>
            <Link href="/join" className="btn btn-ghost btn-sm">راهنمای ورود</Link>
          </div>
        </div>
      </section>
    </>
  );
}
