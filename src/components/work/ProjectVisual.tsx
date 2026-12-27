import { useId } from 'react'
import type { ProjectId } from '@/content/types'
import karzounCover from '@/assets/karzoun-cover.webp'
/* New MEDAR cover (EDUCATION purple mockup), uploaded by Ashrqat;
   GitHub stored it under this exact filename. */
import medarCover from '@/assets/medar-cover (1).webp'
/* Final NOTO cover (laptop on the orange sofa), uploaded by Ashrqat
   under this exact filename. */
import notoCover from '@/assets/notoخ-cover.webp'
import easyprepCover from '@/assets/easyprep-cover.webp'
import ctpCover from '@/assets/ctp-cover.webp'
import idscCover from '@/assets/idsc-cover.webp'

function useSvgId(name: string) {
  return `${name}-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
}

const MONO = 'Geist Mono, IBM Plex Sans Arabic, ui-monospace, monospace'
const SANS = 'Inter Tight, IBM Plex Sans Arabic, ui-sans-serif, sans-serif'

/*
 * Art-directed placeholder compositions. They are drawn in code (no fabricated
 * screenshots or numbers) and are labelled as placeholders by the card that
 * hosts them. Each SVG uses `meet` so it adapts to any card proportion.
 */

function MedarVisual() {
  return (
    <img
      src={medarCover}
      alt=""
      loading="lazy"
      className="absolute inset-0 h-full w-full object-cover"
    />
  )
}

function KarzounVisual() {
  return (
    <img
      src={karzounCover}
      alt=""
      loading="lazy"
      className="absolute inset-0 h-full w-full object-cover"
    />
  )
}

function NotoVisual() {
  return (
    <img
      src={notoCover}
      alt=""
      loading="lazy"
      className="absolute inset-0 h-full w-full object-cover"
    />
  )
}

function VltVisual() {
  const shadow = useSvgId('vlt-shadow')
  return (
    <div className="absolute inset-0 bg-electric">
      <div className="noise pointer-events-none absolute inset-0 opacity-[0.1]" />
      <svg viewBox="0 0 800 686" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full">
        <defs>
          <filter id={shadow} x="-20%" y="-20%" width="140%" height="160%">
            <feDropShadow dx="0" dy="22" stdDeviation="18" floodColor="#05003a" floodOpacity="0.45" />
          </filter>
        </defs>
        <g stroke="#fff" strokeOpacity="0.13">
          {Array.from({ length: 11 }, (_, i) => (
            <path key={`v${i}`} d={`M${i * 80} 0v686`} />
          ))}
          {Array.from({ length: 9 }, (_, i) => (
            <path key={`h${i}`} d={`M0 ${i * 80 + 23}h800`} />
          ))}
          <circle cx="290" cy="360" r="210" fill="none" />
          <circle cx="290" cy="360" r="120" fill="none" strokeDasharray="4 8" />
          <path d="M80 570 500 150M80 150l420 420" />
        </g>
        <text x="40" y="560" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="2" fontFamily={SANS} fontWeight="800" fontSize="420" letterSpacing="-24">
          Aa
        </text>
        {/* Stationery */}
        <g transform="rotate(7 560 450)" filter={`url(#${shadow})`}>
          <rect x="410" y="360" width="300" height="172" rx="12" fill="#111" />
          <circle cx="660" cy="410" r="22" fill="#4F10FD" />
          <rect x="440" y="486" width="120" height="8" rx="4" fill="#fff" fillOpacity="0.35" />
        </g>
        <g transform="rotate(-8 520 300)" filter={`url(#${shadow})`}>
          <rect x="370" y="214" width="300" height="172" rx="12" fill="#fff" />
          <circle cx="414" cy="258" r="16" fill="#4F10FD" />
          <rect x="436" y="242" width="32" height="32" rx="8" fill="#111" />
          <rect x="400" y="332" width="140" height="9" rx="4.5" fill="#111" />
          <rect x="400" y="350" width="96" height="7" rx="3.5" fill="#111" fillOpacity="0.3" />
          <rect x="600" y="340" width="44" height="18" rx="9" fill="#4F10FD" />
        </g>
        {/* Swatches */}
        {['#ffffff', '#111111', '#c8cdd5', '#4F10FD'].map((color, i) => (
          <rect key={color} x="680" y={70 + i * 66} width="56" height="56" rx="14" fill={color} stroke="#fff" strokeOpacity="0.25" />
        ))}
        <circle cx="610" cy="120" r="46" fill="#4F10FD" />
        <text x="610" y="134" textAnchor="middle" fill="#fff" fontFamily={SANS} fontWeight="800" fontSize="40">
          ®
        </text>
      </svg>
    </div>
  )
}

export default function ProjectVisual({ id, sectors }: { id: ProjectId; sectors?: string[] }) {
  if (id === 'medar') return <MedarVisual />
  if (id === 'karzoun') return <KarzounVisual />
  if (id === 'noto') return <NotoVisual />
  if (id === 'climate-transformation-partners')
    return <img src={ctpCover} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
  if (id === 'idsc-app')
    return <img src={idscCover} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
  if (id === 'easyprep')
    /* Expand the Inventor mockup so it fills the card frame edge to edge,
       cropping the pale/teal margins baked into the cover (2026-12-27). */
    return (
      <img
        src={easyprepCover}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full scale-[1.22] object-cover object-[50%_42%]"
      />
    )
  return <VltVisual />
}
