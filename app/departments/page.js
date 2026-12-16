import Link from 'next/link';
import { ArrowLeft, ClipboardList, UserCheck, BadgeCheck, LifeBuoy, Megaphone } from 'lucide-react';
import { getDepartments } from '@/lib/data';
import { getCurrentUser } from '@/lib/auth';
import { PageHeader, SectionHeading } from '@/components/ui';
import DepartmentsGrid from '@/components/DepartmentsGrid';
import { faNum } from '@/lib/utils';

export const metadata = {
  title: 'ارگان‌های شهر',
  description: 'ساختار پنج ارگان رسمی شهر اومگا؛ وظایف، شرایط عضویت و مسیر درخواست.',
};

const STEPS = [
  {
    icon: ClipboardList,
    title: 'ثبت درخواست',
    desc: 'فرم درخواست عضویت ارگان مورد نظر را کامل کنید و توضیحات خود را بنویسید.',
  },
  {
    icon: UserCheck,
    title: 'بررسی توسط مسئول ارگان',
    desc: 'مسئول ارگان اطلاعات، ساعت بازی و سابقه شما را بررسی می‌کند.',
  },
  {
    icon: BadgeCheck,
    title: 'پاسخ نهایی',
    desc: 'نتیجه تأیید یا رد درخواست از طریق پنل کاربری به شما اعلام می‌شود.',
  },
];

export default async function DepartmentsPage() {
  const [departments, user] = await Promise.all([
    getDepartments(),
    getCurrentUser().catch(() => null),
  ]);

  const openCount = departments.filter((d) => d.is_open).length;

  return (
    <>
      <PageHeader
        kicker="ارگان‌های شهر"
        title="ساختار ارگان‌های اومگا"
        desc="پنج ارگان رسمی شهر، هر کدام با وظایف، زنجیره فرماندهی و مسیر عضویت مشخص."
      >
        <p className="mt-4 text-xs text-muted">
          {faNum(departments.length)} ارگان فعال در شهر — {faNum(openCount)} ارگان در حال جذب نیرو
        </p>
      </PageHeader>

      <section className="wrap py-8 md:py-12">
        <DepartmentsGrid departments={departments} user={user} />

        {/* فرایند بررسی درخواست */}
        <div className="mt-14 md:mt-20">
          <SectionHeading
            kicker="مسیر عضویت"
            title="فرایند بررسی درخواست"
            desc="از ثبت فرم تا پاسخ نهایی، درخواست شما طی سه مرحله بررسی می‌شود."
            center
          />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {STEPS.map((step, i) => (
              <div key={step.title} className="glass relative overflow-hidden p-5">
                <span className="pointer-events-none absolute -left-2 -top-4 text-6xl font-extrabold text-white/5">
                  {faNum(i + 1)}
                </span>
                <div className="relative flex items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-cyan1/25 bg-cyan1/10 text-cyan1">
                    <step.icon size={20} />
                  </span>
                  <h3 className="text-sm font-bold text-white">
                    مرحله {faNum(i + 1)} — {step.title}
                  </h3>
                </div>
                <p className="relative mt-3 text-xs leading-6 text-muted">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href="/recruitment" className="btn btn-primary">
            <Megaphone size={16} />
            مشاهده آگهی‌های عضویت‌گیری
          </Link>
          <Link href="/support" className="btn btn-ghost">
            <LifeBuoy size={16} />
            پشتیبانی و راهنما
          </Link>
        </div>
        <p className="mt-4 flex items-center justify-center gap-1.5 text-[11px] text-muted">
          برای اطلاع از وضعیت درخواست‌ها به
          <Link href="/dashboard/applications" className="link-muted inline-flex items-center gap-1">
            پنل کاربری <ArrowLeft size={12} />
          </Link>
          سر بزنید.
        </p>
      </section>
    </>
  );
}