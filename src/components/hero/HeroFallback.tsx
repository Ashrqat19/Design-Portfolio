/**
 * Shown only when WebGL is unavailable: a layered vector rendition of the
 * chrome monogram that still floats, so the hero never becomes a flat poster.
 */
export default function HeroFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <svg viewBox="0 0 400 340" className="h-[62%] max-w-[80%] animate-float drop-shadow-[0_30px_40px_rgba(3,0,40,0.45)]">
        <defs>
          <linearGradient id="chrome-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.28" stopColor="#c8cdd5" />
            <stop offset="0.46" stopColor="#3a3f63" />
            <stop offset="0.6" stopColor="#f4f6fb" />
            <stop offset="0.8" stopColor="#8d93b8" />
            <stop offset="1" stopColor="#ffffff" />
          </linearGradient>
          <linearGradient id="chrome-b" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#eef0f6" />
            <stop offset="0.5" stopColor="#5b5fa0" />
            <stop offset="1" stopColor="#ffffff" />
          </linearGradient>
        </defs>
        <path d="M110 300V170a90 90 0 0 1 180 0v130" fill="none" stroke="url(#chrome-a)" strokeWidth="58" strokeLinecap="round" />
        <path d="M70 228h260" stroke="url(#chrome-b)" strokeWidth="34" strokeLinecap="round" />
        <circle cx="112" cy="228" r="26" fill="url(#chrome-a)" />
        <rect x="300" y="28" width="68" height="68" rx="16" fill="url(#chrome-b)" transform="rotate(-14 334 62)" />
        <ellipse cx="290" cy="270" rx="70" ry="20" fill="none" stroke="url(#chrome-a)" strokeWidth="9" />
      </svg>
    </div>
  )
}
