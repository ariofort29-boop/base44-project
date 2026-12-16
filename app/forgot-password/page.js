import Logo from '@/components/Logo';
import ForgotForm from '@/components/ForgotForm';

export const metadata = {
  title: 'فراموشی رمز عبور',
  description: 'بازیابی رمز عبور حساب اومگا رول‌پلی از طریق تیکت پشتیبانی.',
};

export default function ForgotPasswordPage() {
  return (
    <section className="wrap py-8 md:py-14">
      <div className="mx-auto w-full max-w-xl">
        <div className="glass p-6 md:p-8">
          <div className="flex items-center justify-between gap-3">
            <Logo size={40} />
            <span className="kicker">بازیابی حساب</span>
          </div>

          <h1 className="mt-5 text-xl font-extrabold text-white md:text-2xl">
            فراموشی رمز عبور
          </h1>
          <p className="mt-2 text-[13px] leading-7 text-muted">
            در اومگا رول‌پلی سامانه ایمیل خودکار نداریم؛ پس درخواست بازیابی تو به‌صورت یک تیکت
            پشتیبانی برای کادر سرور ثبت می‌شود تا در سریع‌ترین زمان رمز عبور حساب تو را بازنشانی
            کنند.
          </p>

          <ForgotForm />
        </div>
      </div>
    </section>
  );
}