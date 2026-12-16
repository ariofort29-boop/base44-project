/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#070B16',
        panel: '#101827',
        cyan1: '#18D8F2',
        cyan2: '#27CBDC',
        muted: '#929BAB',
        purple1: '#A98AFF',
        blue1: '#69A8FF',
        red1: '#FF6687',
        orange1: '#FF984D',
        yellow1: '#F6D34D',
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
        glow: '0 0 24px rgba(24,216,242,0.35)',
        glowSm: '0 0 12px rgba(24,216,242,0.25)',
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
