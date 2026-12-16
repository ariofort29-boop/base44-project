'use client';

import { useEffect, useRef } from 'react';

// صحنه هلیکوپتر پلیس — لایه پس‌زمینه بخش میانی صفحه اصلی
// حرکت هلیکوپتر، زاویه نورافکن و نور سطح صفحه با پیشرفت اسکرول همان بخش همگام است
const DUST = [
  { left: '12%', top: '26%', delay: '0s', size: 3 },
  { left: '28%', top: '62%', delay: '-2.4s', size: 2 },
  { left: '44%', top: '18%', delay: '-4.1s', size: 4 },
  { left: '58%', top: '70%', delay: '-1.2s', size: 2 },
  { left: '71%', top: '34%', delay: '-5.6s', size: 3 },
  { left: '84%', top: '58%', delay: '-3.3s', size: 2 },
  { left: '93%', top: '22%', delay: '-6.8s', size: 3 },
];

export default function HelicopterScene() {
  const ref = useRef(null);

  useEffect(() => {
    const scene = ref.current;
    const section = scene?.parentElement;
    if (!scene || !section) return undefined;

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const p = (vh - rect.top) / (vh + rect.height);
      // --hp روی خود بخش تنظیم می‌شود تا هم لایه پس‌زمینه و هم لایه نور بالای محتوا از آن بخوانند
      section.style.setProperty('--hp', Math.min(1, Math.max(0, p)).toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      section.style.removeProperty('--hp');
    };
  }, []);

  return (
    <>
      <div ref={ref} className="heli-scene" aria-hidden>
        <div className="heli-scene__scrim" />
        <div className="heli-scene__sweep" />
        <div className="heli-scene__fog heli-scene__fog--a" />
        <div className="heli-scene__fog heli-scene__fog--b" />

        <div className="heli-scene__craft">
          <div className="heli-scene__rotor" />
          <div className="heli-scene__tail" />
          <img className="heli-scene__body" src="/images/heli/police-helicopter.webp" alt="" />
          <span className="heli-scene__light heli-scene__light--red" />
          <span className="heli-scene__light heli-scene__light--blue" />
        </div>

        <div className="heli-scene__particles">
          {DUST.map((d, i) => (
            <span
              key={i}
              style={{
                left: d.left,
                top: d.top,
                width: d.size,
                height: d.size,
                animationDelay: d.delay,
              }}
            />
          ))}
        </div>
      </div>

      {/* نورافکن بالای محتوا: پرتو حجمی و لکه نور، همگام با موقعیت هلیکوپتر */}
      <div className="heli-wash" aria-hidden>
        <div className="heli-wash__craft">
          <div className="heli-wash__cone">
            <span className="heli-wash__pool" />
          </div>
        </div>
      </div>
    </>
  );
}
