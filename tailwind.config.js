/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // پالت لوکس سرمه‌ای / آبی / بنفش / طلایی
        ink: '#060C18',
        navy: '#0D1835',
        panel: '#111B31',
        elevated: '#161A2B',
        purpleBg: '#211344',
        plum: '#7139A6',
        cyan1: '#75A7FF',
        cyan2: '#588CE2',
        muted: '#929DB8',
        muted2: '#687895',
        purple1: '#8E5BD9',
        blue1: '#588CE2',
        red1: '#FF5C7A',
        orange1: '#FF9A5C',
        yellow1: '#F5C34D',
        gold: '#F5C34D',
        goldHover: '#FFD66B',
        line: '#202D4B',
      },
      // Extra opacity steps used by the design system for hairline borders
      // and translucent surfaces (e.g. border-white/8, bg-cyan1/12).
      opacity: {
        6: '0.06',
        8: '0.08',
        12: '0.12',
        15: '0.15',
        35: '0.35',
        45: '0.45',
        85: '0.85',
      },
      fontFamily: {
        sans: ['Vazirmatn', 'system-ui', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 24px rgba(117,167,255,0.35)',
        glowSm: '0 0 12px rgba(117,167,255,0.25)',
        card: '0 18px 40px -20px rgba(0,0,0,0.9)',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseGlow: {
          '0%,100%': { opacity: '0.45' },
          '50%': { opacity: '0.85' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(14px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        shimmer: {
          '100%': { transform: 'translateX(-100%)' },
        },
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        pulseGlow: 'pulseGlow 6s ease-in-out infinite',
        fadeUp: 'fadeUp .5s ease-out both',
        shimmer: 'shimmer 1.6s infinite',
      },
    },
  },
  plugins: [],
};
