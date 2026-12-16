'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Play, ArrowLeft, Users, Shield, Sparkles, ChevronDown } from 'lucide-react';
import { faNum } from '@/lib/utils';

// فریم‌های شفاف استخراج‌شده از ویدیوی تعقیب (پس‌زمینه سبز حذف شده)
const FRAME_SETS = {
  desktop: { base: '/hero/chase/desktop/frame-', count: 40 },
  mobile: { base: '/hero/chase/mobile/frame-', count: 40 },
};

const pad = (n) => String(n).padStart(3, '0');

export default function CinematicHero({ stats = {}, online = false }) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!section || !stage || !canvas) return undefined;

    const ctx = canvas.getContext('2d');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmall = window.matchMedia('(max-width: 767px)').matches;
    const set = isSmall ? FRAME_SETS.mobile : FRAME_SETS.desktop;
    // دستگاه‌های کم‌حافظه فقط یک‌سوم فریم‌ها را بارگذاری می‌کنند
    const memory = navigator.deviceMemory || 8;
    const step = memory <= 4 ? 2 : 1;
    const total = Math.ceil(set.count / step);
    const images = new Array(total);

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let current = -1;
    let raf = 0;

    const srcFor = (i) => `${set.base}${pad(i * step + 1)}.webp`;

    const sizeCanvas = () => {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
    };

    const draw = (i) => {
      let img = images[i];
      if (!img || !img.complete || !img.naturalWidth) {
        img = null;
        for (let d = 1; d < total && !img; d += 1) {
          const back = images[i - d];
          if (back && back.complete && back.naturalWidth) img = back;
          else {
            const fwd = images[i + d];
            if (fwd && fwd.complete && fwd.naturalWidth) img = fwd;
          }
        }
        if (!img) return;
      }

      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const ar = img.naturalWidth / img.naturalHeight;
      let drawW = w * (w < 768 ? 1.5 : 1.06);
      let drawH = drawW / ar;
      const maxH = h * (w < 768 ? 0.6 : 0.88);
      if (drawH > maxH) {
        drawH = maxH;
        drawW = drawH * ar;
      }
      const dx = (w - drawW) / 2;
      const dy = h * (w < 768 ? 0.56 : 0.6) - drawH / 2;
      ctx.drawImage(img, dx, dy, drawW, drawH);
      current = i;
    };

    const progress = () => {
      const rect = section.getBoundingClientRect();
      const distance = rect.height - window.innerHeight;
      if (distance <= 0) return 0;
      return Math.min(1, Math.max(0, -rect.top / distance));
    };

    const update = () => {
      raf = 0;
      const p = progress();
      stage.style.setProperty('--oh-p', p.toFixed(4));
      const i = Math.round(p * (total - 1));
      if (i !== current) draw(i);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const onResize = () => {
      sizeCanvas();
      if (current >= 0) draw(current);
    };

    const load = (i) => {
      if (images[i]) return;
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        if (i === 0) {
          setReady(true);
          sizeCanvas();
          draw(0);
          update();
        }
      };
      img.src = srcFor(i);
      images[i] = img;
    };

    sizeCanvas();

    if (reduceMotion) {
      const img = new Image();
      img.onload = () => {
        images[total - 1] = img;
        setReady(true);
        sizeCanvas();
        draw(total - 1);
      };
      img.src = srcFor(total - 1);
      window.addEventListener('resize', onResize);
      return () => window.removeEventListener('resize', onResize);
    }

    load(0);
    // بارگذاری تدریجی بقیه فریم‌ها بدون بلوکه کردن صفحه
    let cursor = 1;
    const pump = () => {
      if (cursor >= total) return;
      const end = Math.min(total, cursor + 4);
      for (; cursor < end; cursor += 1) load(cursor);
      if ('requestIdleCallback' in window) {
        window.requestIdleCallback(pump, { timeout: 1500 });
      } else {
        setTimeout(pump, 240);
      }
    };
    const pumpTimer = setTimeout(pump, 400);

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    return () => {
      clearTimeout(pumpTimer);
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section ref={sectionRef} className="oh-cine" aria-label="صحنه سینمایی تعقیب در شهر اومگا">
      <div ref={stageRef} className="oh-cine__stage">
        <div className="oh-cine__sky" aria-hidden />
        <div className="oh-cine__city" aria-hidden />
        <div className="oh-cine__glow oh-cine__glow--red" aria-hidden />
        <div className="oh-cine__glow oh-cine__glow--blue" aria-hidden />
        <div className="oh-cine__grid" aria-hidden />
        <div className="oh-cine__vignette" aria-hidden />

        <canvas
          ref={canvasRef}
          className={`oh-cine__canvas${ready ? ' is-ready' : ''}`}
          aria-hidden
        />

        <div className="oh-cine__content wrap">
          <div className="oh-cine__copy">
            <span className="kicker">
              <Sparkles size={12} /> سرور رسمی فارسی GTA RolePlay
            </span>

            <h1 className="oh-cine__title">
              هر شب، یک داستان تازه در{' '}
              <span className="oh-cine__grad">شهر اومگا</span>
            </h1>

            <p className="oh-cine__desc">
              تجربه نقش‌آفرینی آنلاین بدون نیاز به خرید بازی، روی پلتفرم VMP. وارد شهر شو، شغل
              انتخاب کن، به ارگان‌ها بپیوند و داستان خودت را بنویس.
            </p>
          </div>

          <div className="oh-cine__bottom">
            <div className="oh-cine__actions">
              <Link href="/join" className="btn btn-primary">
                <Play size={16} /> شروع بازی
              </Link>
              <Link href="/departments" className="btn btn-ghost">
                مشاهده امکانات شهر <ArrowLeft size={15} />
              </Link>
            </div>

            <div className="oh-cine__meta">
              <span className="oh-cine__meta-item">
                <span className={`oh-cine__dot${online ? ' is-online' : ''}`} />
                {online ? 'شهر آنلاین است' : 'وضعیت اتصال: API تنظیم نشده'}
              </span>
              <span className="oh-cine__meta-item">
                <Users size={13} /> {faNum(stats.players)} بازیکن ثبت‌شده
              </span>
              <span className="oh-cine__meta-item">
                <Shield size={13} /> {faNum(stats.departments)} ارگان رسمی
              </span>
            </div>
          </div>
        </div>

        <div className="oh-cine__hint" aria-hidden>
          <span>برای شروع تعقیب اسکرول کن</span>
          <ChevronDown size={16} />
        </div>

        <div className="oh-cine__bar" aria-hidden />
      </div>
    </section>
  );
}
