import Link from 'next/link';
import Logo from '@/components/Logo';
import RegisterForm from '@/components/RegisterForm';

export const metadata = {
  title: 'ثبت‌نام',
  description: 'ساخت حساب کاربری در اومگا رول‌پلی؛ سرور نقش‌آفرینی فارسی GTA.',
};

export default function RegisterPage() {
  return (
    <section className="wrap py-8 md:py-14">
      <div className="mx-auto w-full max-w-xl">
        <div className="glass p-6 md:p-8">
          <div className="flex items-center justify-between gap-3">
            <Link href="/" className="flex items-center gap-2.5" aria-label="اومگا رول‌پلی">
              <Logo size={40} />
              <span className="flex flex-col leading-none">
                <span className="text-[15px] font-extrabold text-white">اومگا</span>
                <span className="mt-1 text-[8px] font-semibold uppercase tracking-[0.22em] text-cyan1/80">
                  Omega RolePlay
                </span>
              </span>
            </Link>
            <span className="kicker">ساخت حساب جدید</span>
          </div>

          <RegisterForm />
        </div>

        <p className="mt-5 text-center text-xs leading-6 text-muted">
          با ثبت‌نام، قوانین سرور اومگا را می‌پذیری. حساب داری؟{' '}
          <Link href="/login" className="font-semibold text-cyan1 hover:text-white">
            وارد شو
          </Link>
        </p>
      </div>
    </section>
  );
}