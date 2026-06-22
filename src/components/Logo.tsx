// Clean geometric Æ ligature — no container, pure logo mark
export default function Logo({ className = "h-9" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 70 44"
      className={className}
      fill="none"
    >
      <defs>
        <linearGradient id="ae-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--primary, #4f8ef7)" />
          <stop offset="100%" stopColor="var(--accent, #8b5cf6)" />
        </linearGradient>
        <filter id="ae-glow">
          <feGaussianBlur stdDeviation="1.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* === A shape === */}
      {/* Left leg of A */}
      <path d="M 2 42 L 22 2" stroke="url(#ae-grad)" strokeWidth="3.5" strokeLinecap="round" filter="url(#ae-glow)" />
      {/* Shared vertical spine (right leg of A = left edge of E) */}
      <path d="M 22 2 L 22 42" stroke="url(#ae-grad)" strokeWidth="3.5" strokeLinecap="round" filter="url(#ae-glow)" />
      {/* Crossbar — runs continuously from midpoint of A all the way through E middle */}
      <path d="M 12 24 L 62 24" stroke="url(#ae-grad)" strokeWidth="3.5" strokeLinecap="round" filter="url(#ae-glow)" />

      {/* === E shape (shares the spine at x=22) === */}
      {/* Top bar */}
      <path d="M 22 2 L 68 2" stroke="url(#ae-grad)" strokeWidth="3.5" strokeLinecap="round" filter="url(#ae-glow)" />
      {/* Bottom bar */}
      <path d="M 22 42 L 68 42" stroke="url(#ae-grad)" strokeWidth="3.5" strokeLinecap="round" filter="url(#ae-glow)" />
    </svg>
  );
}
