import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  Scale,
  Shield,
  HeartPulse,
  Wrench,
  Car,
  Users,
  Crown,
  Sparkles,
  Play,
  MessageCircle,
  Store,
  Trophy,
  Images,
  Newspaper,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import ServerStatusCard from '@/components/ServerStatusCard';
import { SectionHeading, Avatar, StatusPill } from '@/components/ui';
import {
  getDepartments,
  getGangs,
  getPlayers,
  getRecruitmentAds,
  getGallery,
  getNews,
  getStats,
  getSettings,
  getServerStatus,
} from '@/lib/data';
import { faNum, formatDate, timeAgo } from '@/lib/utils';

const ICONS = { scale: Scale, shield: Shield, heart: HeartPulse, wrench: Wrench, car: Car };

export const metadata = {
  title: 'اومگا رول‌پلی | هر شب، یک داستان تازه در شهر اومگا',
  description:
    'تجربه نقش‌آفرینی آنلاین GTA بدون نیاز به خرید بازی، روی پلتفرم VMP. ارگان‌ها، گنگ‌ها، اقتصاد پویا و ایونت‌های کامیونیتی اومگا.',
};

export default async function HomePage() {
  const [departments, gangs, players, ads, gallery, news, stats, settings, statusData] =
    await Promise.all([
      getDepartments(),
      getGangs(),
      getPlayers({ sort: 'hours' }),
      getRecruitmentAds(),
      getGallery(),
      getNews(3),
      getStats(),
      getSettings(),
      getServerStatus(),
    ]);

  const topGangs = gangs.slice(0, 4);
  const topPlayers = players.slice(0, 5);
  const latestAds = ads.slice(0, 3);
  const galleryPreview = gallery.filter((g) => g.media_type === 'image').slice(0, 6);
  const online = statusData.status?.is_online && statusData.status?.api_url;

  return (
    <>
      {/* ================= HERO ================= */}
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src="/images/hero-city.jpg"
            alt="نمای شبانه شهر اومگا"
            className="h-full w-full object-cover object-center opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-[#070b16] via-[#070b16]/78 to-[#070b16]/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070b16] via-transparent to-[#070b16]/55" />
          <div
            className="absolute inset-0 opacity-[0.16]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(24,216,242,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(24,216,242,0.5) 1px, transparent 1px)',
              backgroundSize: '64px 64px',
              maskImage: 'radial-gradient(ellipse at 70% 40%, black, transparent 72%)',
              WebkitMaskImage: 'radial-gradient(ellipse at 70% 40%, black, transparent 72%)',
            }}
          />
          <div className="absolute -right-20 top-10 h-72 w-72 animate-pulseGlow rounded-full bg-cyan1/25 blur-[100px]" />
          <div className="absolute -left-24 bottom-0 h-72 w-72 animate-pulseGlow rounded-full bg-purple1/25 blur-[110px]" />
        </div>

        <div className="wrap relative flex min-h-[78vh] flex-col justify-center py-16 md:min-h-[86vh] md:py-24">
          <div className="max-w-2xl animate-fadeUp">
            <span className="kicker">
              <Sparkles size={12} /> سرور رسمی فارسی GTA RolePlay
            </span>

            <h1 className="mt-5 text-[28px] font-extrabold leading-[1.45] text-white sm:text-4xl md:text-5xl md:leading-[1.35]">
              هر شب، یک داستان تازه در{' '}
              <span className="bg-gradient-to-l from-cyan1 via-cyan2 to-blue1 bg-clip-text text-transparent">
                شهر اومگا
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-[13px] leading-7 text-muted md:text-base md:leading-8">
              تجربه نقش‌آفرینی آنلاین بدون نیاز به خرید بازی، روی پلتفرم VMP. وارد شهر شو، شغل
              انتخاب کن، به ارگان‌ها بپیوند و داستان خودت را بنویس.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="/join" className="btn btn-primary w-full sm:w-auto">
                <Play size={16} /> شروع بازی
              </Link>
              <Link href="/departments" className="btn btn-ghost w-full sm:w-auto">
                مشاهده امکانات شهر <ArrowLeft size={15} />
              </Link>
            </div>

            <div className="mt-9 flex items-center gap-5 text-[11px] text-muted md:gap-8">
              <div className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full ${online ? 'bg-cyan1 glow-dot' : 'bg-muted/50'}`}
                />
                {online ? 'شهر آنلاین است' : 'وضعیت اتصال: API تنظیم نشده'}
              </div>
              <div className="hidden items-center gap-2 sm:flex">
                <Users size={13} className="text-cyan1" />
                {faNum(stats.players)} بازیکن ثبت‌شده
              </div>
              <div className="hidden items-center gap-2 sm:flex">
                <Shield size={13} className="text-purple1" />
                {faNum(stats.departments)} ارگان رسمی
              </div>
            </div>
          </div>

          {/* floating stat card */}
          <div className="pointer-events-none absolute bottom-10 left-4 hidden xl:block">
            <div className="glass animate-float w-64 p-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] text-muted">گنگ‌های فعال</span>
                <Crown size={14} className="text-yellow1" />
              </div>
              <p className="mt-1 text-2xl font-extrabold text-white">{faNum(stats.gangs)}</p>
              <div className="mt-3 flex gap-1.5">
                {topGangs.map((g) => (
                  <span
                    key={g.id}
                    className="h-1.5 flex-1 rounded-full"
                    style={{ background: g.color }}
                  />
                ))}
              </div>
              <p className="mt-3 text-[10px] leading-5 text-muted/80">
                {faNum(stats.ads)} آگهی عضویت‌گیری باز در شهر
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= LIVE STATUS ================= */}
      <section className="wrap -mt-6 md:-mt-10">
        <ServerStatusCard
          initial={{
            connected: false,
            configured: Boolean(statusData.status?.api_url),
            is_online: statusData.status?.is_online || false,
            players_online: statusData.status?.players_online || 0,
            max_players: statusData.status?.max_players || 0,
            samples: statusData.samples,
            checked_at: statusData.status?.checked_at || null,
          }}
        />
      </section>

      {/* ================= DEPARTMENTS ================= */}
      <section className="wrap py-16 md:py-24">
        <SectionHeading
          kicker="ارگان‌های شهر"
          title="پنج ارگان رسمی، یک ساختار واقعی"
          desc="هر ارگان زنجیره فرماندهی، وظایف و مسیر عضویت مشخص دارد. درخواست عضویت را ثبت کن و منتظر بررسی مسئول ارگان بمان."
          action={
            <Link href="/departments" className="btn btn-ghost btn-sm self-start">
              همه ارگان‌ها <ArrowLeft size={14} />
            </Link>
          }
        />

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {departments.map((d) => {
            const Icon = ICONS[d.icon] || Shield;
            return (
              <Link
                key={d.id}
                href="/departments"
                className="glass group relative overflow-hidden p-5 transition-all duration-300 hover:-translate-y-1"
                style={{ boxShadow: `inset 0 0 0 1px ${d.color}12` }}
              >
                <span
                  className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background: d.color }}
                />
                <span
                  className="grid h-11 w-11 place-items-center rounded-xl"
                  style={{
                    color: d.color,
                    background: `${d.color}18`,
                    border: `1px solid ${d.color}35`,
                  }}
                >
                  <Icon size={20} />
                </span>
                <p className="mt-4 text-sm font-bold text-white">{d.name_fa}</p>
                <p className="mt-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-muted/70">
                  {d.name_en}
                </p>
                <p className="mt-2.5 text-[11px] leading-6 text-muted">{d.description}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-[10px] font-semibold" style={{ color: d.color }}>
                  {d.is_open ? 'در حال جذب' : 'بسته'}
                  <ArrowUpRight size={11} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ================= RECRUITMENT ADS ================= */}
      <section className="relative border-y border-white/5 bg-white/[0.015] py-16 md:py-24">
        <div className="wrap">
          <SectionHeading
            kicker="فرصت‌های شهر"
            title="آگهی‌های عضویت‌گیری"
            desc="گنگ‌ها و جاب‌های شهر نیرو جذب می‌کنند. شرایط را بخوان و درخواستت را ثبت کن."
            action={
              <Link href="/recruitment" className="btn btn-ghost btn-sm self-start">
                همه آگهی‌ها <ArrowLeft size={14} />
              </Link>
            }
          />

          {latestAds.length === 0 ? (
            <div className="glass p-10 text-center text-sm text-muted">
              در حال حاضر آگهی عضویت‌گیری فعالی وجود ندارد.
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-3">
              {latestAds.map((ad) => (
                <article
                  key={ad.id}
                  className="glass group overflow-hidden transition-transform duration-300 hover:-translate-y-1"
                >
                  <div className="relative h-36 overflow-hidden">
                    <img
                      src={ad.image_url || '/images/city-street.jpg'}
                      alt={ad.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120] via-[#0b1120]/30 to-transparent" />
                    <span className="absolute right-3 top-3 rounded-lg border border-white/15 bg-black/45 px-2 py-1 text-[10px] font-semibold text-white backdrop-blur">
                      {ad.type === 'gang' ? 'گنگ' : 'جاب'}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="line-clamp-1 text-sm font-bold text-white">{ad.title}</h3>
                    <p className="mt-2 line-clamp-2 text-[11px] leading-6 text-muted">{ad.description}</p>
                    <div className="mt-3 flex items-center justify-between text-[10px] text-muted">
                      <span className="inline-flex items-center gap-1">
                        <Users size={11} className="text-cyan1" />
                        {faNum(ad.filled)} / {faNum(ad.capacity)}
                      </span>
                      <span>{timeAgo(ad.published_at)}</span>
                    </div>
                    <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/8">
                      <div
                        className="h-full rounded-full bg-gradient-to-l from-cyan1 to-blue1"
                        style={{ width: `${Math.min(100, (ad.filled / Math.max(1, ad.capacity)) * 100)}%` }}
                      />
                    </div>
                    <Link
                      href={`/recruitment/${ad.id}`}
                      className="mt-4 flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] py-2 text-[11px] font-semibold text-white transition-colors hover:border-cyan1/40 hover:text-cyan1"
                    >
                      مشاهده جزئیات <ArrowLeft size={12} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section className="wrap py-16 md:py-24">
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="relative">
            <div className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-tr from-cyan1/20 via-transparent to-purple1/20 blur-2xl" />
            <div className="overflow-hidden rounded-[1.6rem] border border-white/10">
              <img
                src="/images/city-street.jpg"
                alt="خیابان‌های شهر اومگا"
                className="h-[280px] w-full object-cover md:h-[420px]"
              />
            </div>
            <div className="glass absolute -bottom-5 right-4 flex items-center gap-3 px-4 py-3 md:right-6">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-cyan1/15 text-cyan1">
                <MapPin size={16} />
              </span>
              <div>
                <p className="text-[11px] font-bold text-white">شهر اومگا</p>
                <p className="text-[9px] text-muted">پلتفرم VMP — بدون خرید بازی</p>
              </div>
            </div>
          </div>

          <div>
            <span className="kicker">معرفی اومگا</span>
            <h2 className="mt-4 text-2xl font-extrabold leading-snug text-white md:text-4xl">
              یک زندگی دوم، جدی و واقعی
            </h2>
            <p className="mt-4 text-[13px] leading-8 text-muted md:text-sm">
              اومگا فقط یک سرور نیست؛ یک شهر کامل با قانون، شغل، اقتصاد و آدم‌هایی است که هر شب
              داستان خودشان را بازی می‌کنند.
            </p>

            <ul className="mt-6 grid gap-3">
              {[
                { icon: Crown, title: 'گنگ‌ها، جاب‌ها و کسب‌وکارهای رقابتی', desc: 'قلمرو، نفوذ و اقتصاد در دست بازیکنان است.' },
                { icon: Store, title: 'فروشگاه ماشین، پت و آیتم با اقتصاد پویا', desc: 'قیمت‌ها بر اساس عرضه و تقاضای شهر تغییر می‌کنند.' },
                { icon: Trophy, title: 'لیدربورد و ایونت‌های کامیونیتی', desc: 'هر هفته رقابت‌های تازه با جوایز درون‌شهری.' },
              ].map((f) => {
                const Icon = f.icon;
                return (
                  <li key={f.title} className="flex items-start gap-3 rounded-xl border border-white/6 bg-white/[0.025] p-3.5">
                    <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-cyan1/12 text-cyan1">
                      <Icon size={15} />
                    </span>
                    <div>
                      <p className="text-[12.5px] font-bold text-white">{f.title}</p>
                      <p className="mt-1 text-[11px] leading-6 text-muted">{f.desc}</p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              <Link href="/gallery" className="btn btn-ghost btn-sm">
                <Images size={14} /> گالری تصاویر و ویدئو
              </Link>
              <Link href="/rules" className="btn btn-ghost btn-sm">
                <CheckCircle2 size={14} /> قوانین شهر
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ================= GANGS ================= */}
      <section className="relative border-y border-white/5 bg-white/[0.015] py-16 md:py-24">
        <div className="wrap">
          <SectionHeading
            kicker="قدرت‌های شهر"
            title="گنگ‌ها و قلمروها"
            desc="هر گنگ رنگ، لیدر و محدوده نفوذ خودش را دارد. نقشه قلمروها را ببین و جای خودت را پیدا کن."
            action={
              <div className="flex gap-2 self-start">
                <Link href="/territories" className="btn btn-ghost btn-sm">
                  نقشه قلمرو
                </Link>
                <Link href="/gangs" className="btn btn-ghost btn-sm">
                  همه گنگ‌ها <ArrowLeft size={14} />
                </Link>
              </div>
            }
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {topGangs.map((g) => (
              <Link
                key={g.id}
                href={`/gangs/${g.slug}`}
                className="group relative overflow-hidden rounded-2xl border border-white/8 bg-panel/60 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={g.image_url || '/images/gang-alley.jpg'}
                    alt={g.name}
                    className="h-full w-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1020] via-[#0a1020]/40 to-transparent" />
                  <span
                    className="absolute inset-x-0 bottom-0 h-[3px]"
                    style={{ background: g.color }}
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white">{g.name}</h3>
                    <StatusPill status={g.status} />
                  </div>
                  <div className="mt-3 flex items-center justify-between text-[10px] text-muted">
                    <span className="inline-flex items-center gap-1">
                      <Crown size={11} style={{ color: g.color }} /> {g.leader}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Users size={11} /> {faNum(g.members_count)} عضو
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= LEADERBOARD ================= */}
      <section className="wrap py-16 md:py-24">
        <SectionHeading
          kicker="لیدربورد"
          title="بهترین‌های شهر"
          desc="رتبه‌بندی بر اساس داده‌های واقعی فعالیت بازیکنان در سرور."
          action={
            <Link href="/players" className="btn btn-ghost btn-sm self-start">
              همه بازیکنان <ArrowLeft size={14} />
            </Link>
          }
        />

        <div className="glass overflow-hidden">
          <div className="hidden grid-cols-[48px_1.6fr_1fr_1fr_1fr] gap-3 border-b border-white/8 px-5 py-3 text-[10px] font-semibold text-muted md:grid">
            <span>رتبه</span>
            <span>بازیکن</span>
            <span>رتبه شغلی</span>
            <span>ساعت بازی</span>
            <span>سطح</span>
          </div>
          {topPlayers.map((p, i) => (
            <Link
              key={p.id}
              href={`/players/${p.player_uid}`}
              className="grid grid-cols-[40px_1fr_auto] items-center gap-3 border-b border-white/5 px-4 py-3 transition-colors last:border-0 hover:bg-white/[0.03] md:grid-cols-[48px_1.6fr_1fr_1fr_1fr] md:px-5"
            >
              <span
                className={`grid h-7 w-7 place-items-center rounded-lg text-[11px] font-bold ${
                  i === 0
                    ? 'bg-yellow1/15 text-yellow1'
                    : i === 1
                      ? 'bg-white/10 text-white'
                      : i === 2
                        ? 'bg-orange1/15 text-orange1'
                        : 'bg-white/5 text-muted'
                }`}
              >
                {faNum(i + 1)}
              </span>
              <span className="flex min-w-0 items-center gap-2.5">
                <Avatar name={p.character_name} src={p.avatar_url} size={34} color={p.gang_color || '#18D8F2'} />
                <span className="min-w-0">
                  <span className="block truncate text-[12.5px] font-semibold text-white">
                    {p.character_name}
                  </span>
                  <span className="block truncate text-[10px] text-muted">{p.player_uid}</span>
                </span>
              </span>
              <span className="hidden text-[11px] text-muted md:block">{p.rank_title || '—'}</span>
              <span className="hidden text-[11px] text-cyan1 md:block">{faNum(p.hours_played)} ساعت</span>
              <span className="text-[11px] font-semibold text-white md:text-[11px]">
                سطح {faNum(p.level)}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= GALLERY ================= */}
      <section className="relative border-y border-white/5 bg-white/[0.015] py-16 md:py-24">
        <div className="wrap">
          <SectionHeading
            kicker="گالری"
            title="شهر از نگاه بازیکنان"
            desc="تصاویر محیط بازی، ایونت‌ها و بازیکنان — مستقیم از داخل شهر."
            action={
              <Link href="/gallery" className="btn btn-ghost btn-sm self-start">
                گالری کامل <ArrowLeft size={14} />
              </Link>
            }
          />
          <div className="grid grid-cols-2 gap-2.5 md:grid-cols-3 md:gap-3">
            {galleryPreview.map((img, i) => (
              <Link
                key={img.id}
                href="/gallery"
                className={`group relative overflow-hidden rounded-xl border border-white/8 ${
                  i === 0 ? 'col-span-2 row-span-2 md:col-span-2' : ''
                }`}
              >
                <img
                  src={img.url}
                  alt={img.title}
                  className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                    i === 0 ? 'h-52 md:h-[290px]' : 'h-28 md:h-[140px]'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <span className="absolute bottom-2 right-2 text-[10px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                  {img.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ================= NEWS ================= */}
      <section className="wrap py-16 md:py-20">
        <SectionHeading
          kicker="اخبار"
          title="آخرین اطلاعیه‌های شهر"
          action={
            <Link href="/news" className="btn btn-ghost btn-sm self-start">
              همه اخبار <ArrowLeft size={14} />
            </Link>
          }
        />
        <div className="grid gap-4 md:grid-cols-3">
          {news.map((n) => (
            <Link
              key={n.id}
              href="/news"
              className="glass group flex gap-3 overflow-hidden p-3 transition-transform duration-300 hover:-translate-y-1"
            >
              <img
                src={n.image_url || '/images/city-street.jpg'}
                alt={n.title}
                className="h-20 w-24 shrink-0 rounded-lg object-cover"
              />
              <div className="min-w-0">
                <p className="line-clamp-2 text-[12.5px] font-bold leading-6 text-white">{n.title}</p>
                <p className="mt-1.5 line-clamp-2 text-[10.5px] leading-5 text-muted">{n.body}</p>
                <p className="mt-2 flex items-center gap-1 text-[9.5px] text-muted/70">
                  <Newspaper size={10} /> {formatDate(n.published_at)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="wrap pb-20">
        <div className="glass relative overflow-hidden p-6 md:p-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan1/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-purple1/15 blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
            <div>
              <span className="kicker">شروع مسیر</span>
              <h2 className="mt-4 text-2xl font-extrabold leading-snug text-white md:text-4xl">
                آماده‌ای وارد شهر بشی؟
              </h2>
              <p className="mt-3 max-w-md text-[13px] leading-7 text-muted">
                همین حالا متصل شو و اولین شب زندگی دومت را شروع کن.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/join" className="btn btn-primary">
                  <Play size={16} /> شروع بازی
                </Link>
                <a
                  href={settings.discord_url || 'https://discord.gg/omega'}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-ghost"
                >
                  <MessageCircle size={16} /> دیسکورد
                </a>
              </div>
            </div>

            <ol className="grid gap-2.5">
              {[
                { n: '01', t: 'آشنایی با اومگا', d: 'با ساختار شهر و کامیونیتی آشنا شو.' },
                { n: '02', t: 'مطالعه قوانین', d: 'قوانین رول‌پلی و رفتار در شهر را بخوان.' },
                { n: '03', t: 'آماده‌سازی VMP', d: 'پلتفرم را نصب و تنظیمات را انجام بده.' },
                { n: '04', t: 'ورود به شهر', d: 'وصل شو و شخصیتت را بساز.' },
              ].map((s) => (
                <li
                  key={s.n}
                  className="flex items-center gap-3 rounded-xl border border-white/8 bg-white/[0.03] p-3"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-cyan1/12 text-[11px] font-extrabold text-cyan1">
                    {s.n}
                  </span>
                  <div>
                    <p className="text-[12px] font-bold text-white">{s.t}</p>
                    <p className="mt-0.5 text-[10.5px] text-muted">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  );
}
