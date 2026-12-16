export default function Logo({ size = 40, withRing = true }) {
  return (
    <span
      className="relative inline-flex shrink-0 items-center justify-center rounded-2xl"
      style={{ width: size, height: size }}
    >
      <span
        className="absolute inset-0 rounded-2xl opacity-90"
        style={{
          background:
            'linear-gradient(150deg, rgba(117,167,255,0.22), rgba(142,91,217,0.16) 60%, rgba(245,195,77,0.14))',
          border: '1px solid rgba(117,167,255,0.35)',
          boxShadow: '0 0 22px -6px rgba(117,167,255,0.65)',
        }}
      />
      <svg
        viewBox="0 0 48 48"
        width={size * 0.62}
        height={size * 0.62}
        className="relative"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="omegaGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F5C34D" />
            <stop offset="55%" stopColor="#75A7FF" />
            <stop offset="100%" stopColor="#8E5BD9" />
          </linearGradient>
        </defs>
        <path
          d="M24 7c-8.6 0-15 6.6-15 15.2 0 5.9 2.7 10.6 7.4 13.6l3.4-4.4c-3.2-2-5.2-5.3-5.2-9.2 0-5.6 4.1-9.7 9.4-9.7s9.4 4.1 9.4 9.7c0 3.9-2 7.2-5.2 9.2l3.4 4.4c4.7-3 7.4-7.7 7.4-13.6C39 13.6 32.6 7 24 7Z"
          fill="url(#omegaGold)"
        />
        <path d="M19.5 39.5h9l-4.5-6-4.5 6Z" fill="#75A7FF" opacity="0.85" />
        {withRing && (
          <circle cx="24" cy="22" r="15.5" fill="none" stroke="rgba(117,167,255,0.25)" strokeWidth="0.8" />
        )}
      </svg>
    </span>
  );
}
