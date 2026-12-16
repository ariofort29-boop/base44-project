import './globals.css';
import { getCurrentUser } from '@/lib/auth';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import FloatingActions from '@/components/FloatingActions';

export const metadata = {
  metadataBase: new URL('https://omega-rp.ir'),
  title: {
    default: 'اومگا رول‌پلی | Omega RolePlay',
    template: '%s | اومگا رول‌پلی',
  },
  description:
    'اومگا رول‌پلی؛ تجربه نقش‌آفرینی آنلاین GTA بدون نیاز به خرید بازی، روی پلتفرم VMP. ارگان‌ها، گنگ‌ها، اقتصاد پویا و ایونت‌های کامیونیتی.',
  keywords: ['رول پلی', 'GTA RP', 'اومگا', 'Omega RolePlay', 'VMP', 'سرور فارسی'],
  openGraph: {
    title: 'اومگا رول‌پلی | Omega RolePlay',
    description: 'هر شب، یک داستان تازه در شهر اومگا.',
    type: 'website',
    locale: 'fa_IR',
  },
  icons: { icon: '/favicon.svg' },
};

export const viewport = {
  themeColor: '#060C18',
  width: 'device-width',
  initialScale: 1,
};

export default async function RootLayout({ children }) {
  const user = await getCurrentUser().catch(() => null);

  return (
    <html lang="fa" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <SiteHeader user={user} />
        <main className="min-h-[70vh]">{children}</main>
        <SiteFooter />
        <FloatingActions />
      </body>
    </html>
  );
}
