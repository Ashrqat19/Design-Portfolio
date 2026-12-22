/** Line-art glyphs for the Think / Design / Build cards. Animate on card hover. */
export default function IntroGlyph({ kind }: { kind: 0 | 1 | 2 }) {
  if (kind === 0) {
    return (
      <svg viewBox="0 0 240 240" fill="none" aria-hidden="true" className="h-full w-full">
        <g stroke="currentColor">
          <circle cx="120" cy="120" r="104" strokeOpacity="0.16" />
          <circle cx="120" cy="120" r="76" strokeOpacity="0.3" />
          <circle cx="120" cy="120" r="48" strokeOpacity="0.55" />
          <path d="M120 4v232M4 120h232" strokeOpacity="0.14" strokeDasharray="2 5" />
        </g>
        <g className="origin-center animate-spin-slow">
          <circle cx="120" cy="16" r="7" fill="#4F10FD" />
        </g>
        <g className="origin-center transition-transform duration-[1200ms] ease-expo group-hover:-rotate-[140deg]">
          <circle cx="196" cy="120" r="5" fill="currentColor" />
          <path d="M196 120h-28" stroke="currentColor" strokeOpacity="0.5" />
        </g>
        <circle cx="120" cy="120" r="14" fill="currentColor" className="origin-center transition-transform duration-700 ease-expo group-hover:scale-125" />
      </svg>
    )
  }

  if (kind === 1) {
    return (
      <svg viewBox="0 0 240 240" fill="none" aria-hidden="true" className="h-full w-full">
        <g fill="currentColor" fillOpacity="0.3">
          {Array.from({ length: 36 }, (_, i) => (
            <circle key={i} cx={30 + (i % 6) * 36} cy={30 + Math.floor(i / 6) * 36} r="1.5" />
          ))}
        </g>
        <rect x="36" y="58" width="168" height="124" rx="28" stroke="currentColor" strokeOpacity="0.45" strokeDasharray="4 6" />
        <path d="M40 178C78 40 162 40 202 118" stroke="currentColor" strokeWidth="3" />
        <g className="transition-transform duration-700 ease-expo group-hover:-translate-y-3">
          <path d="M40 178 80 52M202 118 162 52" stroke="currentColor" strokeOpacity="0.55" />
          <circle cx="80" cy="52" r="7" fill="#4F10FD" />
          <circle cx="162" cy="52" r="7" fill="#4F10FD" />
        </g>
        <rect x="32" y="170" width="16" height="16" rx="3" fill="#4F10FD" stroke="currentColor" strokeWidth="2" />
        <rect x="194" y="110" width="16" height="16" rx="3" fill="#4F10FD" stroke="currentColor" strokeWidth="2" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 240 240" fill="none" aria-hidden="true" className="h-full w-full">
      <path d="M120 20v200" stroke="currentColor" strokeOpacity="0.14" strokeDasharray="2 5" />
      <rect x="40" y="56" width="120" height="34" rx="17" fill="currentColor" className="transition-transform duration-700 ease-expo group-hover:translate-x-[20px]" />
      <rect x="80" y="103" width="120" height="34" rx="17" fill="#4F10FD" className="transition-transform duration-700 ease-expo group-hover:-translate-x-[20px]" />
      <rect
        x="56"
        y="150"
        width="120"
        height="34"
        rx="17"
        stroke="currentColor"
        strokeOpacity="0.6"
        strokeWidth="2"
        className="transition-transform duration-700 ease-expo group-hover:translate-x-[4px]"
      />
      <path d="M100 206l-10 8 10 8M140 206l10 8-10 8M126 202l-12 24" stroke="currentColor" strokeOpacity="0.6" strokeWidth="2" />
    </svg>
  )
}
