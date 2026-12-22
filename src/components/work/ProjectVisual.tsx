import { useId } from 'react'
import type { ProjectId } from '@/content/types'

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

function MedarVisual({ sectors }: { sectors: string[] }) {
  const glow = useSvgId('medar-glow')
  const cx = 400
  const cy = 330
  const rx = 270
  const ry = 205
  const nodes = sectors.map((label, i) => {
    const a = ((-90 + i * 60) * Math.PI) / 180
    return { label, x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry }
  })

  return (
    <div className="absolute inset-0 bg-[#e9eaee] bg-[radial-gradient(rgba(17,17,17,0.13)_1.2px,transparent_1.3px)] [background-size:22px_22px]">
      <svg viewBox="0 0 800 660" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full">
        <defs>
          <radialGradient id={glow}>
            <stop offset="0" stopColor="#4F10FD" stopOpacity="0.22" />
            <stop offset="1" stopColor="#4F10FD" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx={cx} cy={cy} r="210" fill={`url(#${glow})`} />
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke="#111" strokeOpacity="0.14" />
        <ellipse cx={cx} cy={cy} rx={rx * 0.6} ry={ry * 0.6} fill="none" stroke="#111" strokeOpacity="0.12" strokeDasharray="3 7" />
        <polygon points={nodes.map((n) => `${n.x},${n.y}`).join(' ')} fill="none" stroke="#111" strokeOpacity="0.1" />
        {nodes.map((n, i) => (
          <g key={`line-${n.label}`}>
            <line x1={cx} y1={cy} x2={n.x} y2={n.y} stroke="#111" strokeOpacity="0.2" />
            <line
              x1={cx}
              y1={cy}
              x2={n.x}
              y2={n.y}
              stroke="#4F10FD"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray="14 420"
              className="animate-travel"
              style={{ animationDelay: `${i * -0.55}s` }}
            />
          </g>
        ))}
        <circle cx={cx} cy={cy} r="106" fill="none" stroke="#4F10FD" strokeOpacity="0.3" />
        <circle cx={cx} cy={cy} r="86" fill="#4F10FD" />
        <text x={cx} y={cy + 4} textAnchor="middle" fill="#fff" fontFamily={SANS} fontWeight="800" fontSize="30" letterSpacing="-1">
          MEDAR
        </text>
        <text x={cx} y={cy + 30} textAnchor="middle" fill="#4F10FD" fontFamily={MONO} fontSize="12" letterSpacing="3">
          ERP
        </text>
        {nodes.map((n, i) => (
          <g key={`node-${n.label}`} transform={`translate(${n.x} ${n.y})`}>
            <rect x="-78" y="-25" width="156" height="50" rx="25" fill="#fff" stroke="#111" strokeOpacity="0.12" />
            <circle cx="-52" cy="0" r="6" fill={i % 2 ? '#4F10FD' : '#4F10FD'} stroke="#111" strokeOpacity="0.2" />
            <text x="10" y="5" textAnchor="middle" fill="#111" fontFamily={MONO} fontSize="13" letterSpacing="1.4">
              {n.label.toUpperCase()}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}

function KarzounVisual() {
  const area = useSvgId('kz-area')
  const rows = [0, 1, 2, 3]
  return (
    <div className="absolute inset-0 overflow-hidden bg-[#0c0c12]">
      <div className="absolute -end-[25%] -top-[30%] size-[90%] rounded-full bg-electric/45 blur-[90px]" />
      <div className="absolute -bottom-[35%] -start-[20%] size-[70%] rounded-full bg-[#2b1bff]/25 blur-[80px]" />
      <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id={area} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#4f3cff" stopOpacity="0.5" />
            <stop offset="1" stopColor="#4f3cff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* App window */}
        <rect x="40" y="70" width="520" height="400" rx="18" fill="#15151e" stroke="#fff" strokeOpacity="0.09" />
        <path d="M58 70h62v400H58a18 18 0 0 1-18-18V88a18 18 0 0 1 18-18Z" fill="#111118" />
        <rect x="66" y="96" width="28" height="28" rx="8" fill="#4F10FD" />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x="68" y={150 + i * 44} width="24" height="24" rx="7" fill={i === 1 ? '#4F10FD' : '#ffffff'} fillOpacity={i === 1 ? 1 : 0.1} />
        ))}
        <rect x="150" y="96" width="190" height="24" rx="12" fill="#fff" fillOpacity="0.06" />
        <circle cx="530" cy="108" r="12" fill="#c8cdd5" />
        <rect x="150" y="142" width="150" height="14" rx="7" fill="#fff" fillOpacity="0.85" />
        <rect x="150" y="164" width="96" height="8" rx="4" fill="#fff" fillOpacity="0.25" />
        {/* Chart card */}
        <rect x="150" y="190" width="272" height="150" rx="12" fill="#1c1c28" />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M166 ${222 + i * 28}h240`} stroke="#fff" strokeOpacity="0.06" strokeDasharray="3 5" />
        ))}
        <path d="M166 314C200 300 214 262 248 270s50 30 82 6 46-56 76-58v96H166Z" fill={`url(#${area})`} />
        <path d="M166 314C200 300 214 262 248 270s50 30 82 6 46-56 76-58" fill="none" stroke="#6d5cff" strokeWidth="3" strokeLinecap="round" />
        <circle cx="406" cy="218" r="6" fill="#4F10FD" />
        {/* Side cards */}
        {[0, 1].map((i) => (
          <g key={i} transform={`translate(436 ${190 + i * 80})`}>
            <rect width="108" height="70" rx="12" fill="#1c1c28" />
            <circle cx="28" cy="35" r="14" fill="none" stroke="#fff" strokeOpacity="0.12" strokeWidth="5" />
            <circle
              cx="28"
              cy="35"
              r="14"
              fill="none"
              stroke={i ? '#4F10FD' : '#6d5cff'}
              strokeWidth="5"
              strokeDasharray={i ? '48 88' : '64 88'}
              strokeLinecap="round"
              transform="rotate(-90 28 35)"
            />
            <rect x="52" y="26" width="42" height="7" rx="3.5" fill="#fff" fillOpacity="0.7" />
            <rect x="52" y="39" width="28" height="6" rx="3" fill="#fff" fillOpacity="0.2" />
          </g>
        ))}
        {/* Table */}
        {rows.map((i) => (
          <g key={i} transform={`translate(150 ${360 + i * 26})`}>
            <circle cx="8" cy="8" r="7" fill="#fff" fillOpacity="0.16" />
            <rect x="24" y="4" width={110 - i * 12} height="8" rx="4" fill="#fff" fillOpacity="0.3" />
            <rect x="170" y="4" width="70" height="8" rx="4" fill="#fff" fillOpacity="0.12" />
            <rect x="300" y="1" width="46" height="14" rx="7" fill={i % 2 ? '#4F10FD' : '#4f3cff'} fillOpacity={i % 2 ? 0.85 : 0.6} />
          </g>
        ))}
        {/* Component library panel */}
        <g transform="rotate(-5 445 480)">
          <rect x="330" y="404" width="236" height="152" rx="16" fill="#fff" />
          <rect x="350" y="424" width="84" height="10" rx="5" fill="#111" />
          {['#4F10FD', '#111111', '#c8cdd5', '#4F10FD'].map((color, i) => (
            <circle key={color} cx={362 + i * 30} cy="462" r="11" fill={color} stroke="#111" strokeOpacity="0.12" />
          ))}
          <rect x="484" y="450" width="46" height="24" rx="12" fill="#4F10FD" />
          <circle cx="518" cy="462" r="9" fill="#fff" />
          <rect x="350" y="498" width="78" height="26" rx="13" fill="#111" />
          <rect x="438" y="498" width="78" height="26" rx="13" fill="none" stroke="#111" strokeOpacity="0.3" />
          <rect x="484" y="420" width="46" height="18" rx="9" fill="#c8cdd5" />
          <circle cx="494" cy="429" r="6" fill="#fff" />
        </g>
        <path d="M520 520l0 34 9-9 7 15 7-3-7-15h13Z" fill="#fff" stroke="#111" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    </div>
  )
}

function NotoVisual() {
  const shadow = useSvgId('noto-shadow')
  return (
    <div className="absolute inset-0 bg-chrome bg-[linear-gradient(90deg,rgba(17,17,17,0.06)_1px,transparent_1px)] [background-size:44px_100%]">
      <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full">
        <defs>
          <filter id={shadow} x="-20%" y="-20%" width="140%" height="150%">
            <feDropShadow dx="0" dy="18" stdDeviation="16" floodColor="#111" floodOpacity="0.22" />
          </filter>
        </defs>
        {/* Desktop — left to right */}
        <g filter={`url(#${shadow})`}>
          <rect x="36" y="96" width="430" height="296" rx="14" fill="#fff" />
        </g>
        <circle cx="58" cy="116" r="4.5" fill="#111" fillOpacity="0.18" />
        <circle cx="73" cy="116" r="4.5" fill="#111" fillOpacity="0.18" />
        <circle cx="88" cy="116" r="4.5" fill="#111" fillOpacity="0.18" />
        <rect x="170" y="108" width="170" height="16" rx="8" fill="#111" fillOpacity="0.06" />
        <path d="M36 134h430" stroke="#111" strokeOpacity="0.08" />
        <rect x="58" y="152" width="44" height="10" rx="5" fill="#111" />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={330 + i * 40} y="153" width="30" height="8" rx="4" fill="#111" fillOpacity="0.3" />
        ))}
        <rect x="58" y="186" width="200" height="22" rx="4" fill="#111" />
        <rect x="58" y="214" width="160" height="22" rx="4" fill="#111" />
        <rect x="58" y="248" width="170" height="7" rx="3.5" fill="#111" fillOpacity="0.25" />
        <rect x="58" y="262" width="130" height="7" rx="3.5" fill="#111" fillOpacity="0.25" />
        <rect x="58" y="284" width="78" height="24" rx="12" fill="#4F10FD" />
        <rect x="282" y="182" width="162" height="130" rx="10" fill="#4F10FD" />
        <circle cx="330" cy="262" r="34" fill="#4F10FD" />
        <path d="M372 226a40 40 0 0 1 56 56" fill="none" stroke="#fff" strokeWidth="14" strokeLinecap="round" />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={58 + i * 132} y="330" width="120" height="44" rx="8" fill="#111" fillOpacity="0.06" />
        ))}
        <g transform="translate(36 52)">
          <rect width="86" height="28" rx="14" fill="#111" />
          <text x="43" y="18.5" textAnchor="middle" fill="#fff" fontFamily={MONO} fontSize="11" letterSpacing="1.5">
            LTR →
          </text>
        </g>
        <g transform="translate(366 52)">
          <rect width="100" height="28" rx="14" fill="#fff" />
          <text x="50" y="19" textAnchor="middle" fill="#111" fontFamily={SANS} fontSize="14" fontWeight="700">
            Ab / أب
          </text>
        </g>
        {/* Mobile — mirrored right to left */}
        <g filter={`url(#${shadow})`}>
          <rect x="392" y="236" width="172" height="330" rx="30" fill="#111" />
        </g>
        <rect x="401" y="245" width="154" height="312" rx="23" fill="#fff" />
        <rect x="456" y="254" width="44" height="7" rx="3.5" fill="#111" />
        <rect x="503" y="276" width="34" height="9" rx="4.5" fill="#111" />
        <rect x="417" y="278" width="20" height="5" rx="2.5" fill="#111" fillOpacity="0.3" />
        <rect x="417" y="300" width="120" height="86" rx="10" fill="#4F10FD" />
        <circle cx="508" cy="343" r="24" fill="#4F10FD" />
        <rect x="447" y="402" width="90" height="16" rx="4" fill="#111" />
        <rect x="467" y="424" width="70" height="16" rx="4" fill="#111" />
        <rect x="447" y="450" width="90" height="6" rx="3" fill="#111" fillOpacity="0.25" />
        <rect x="467" y="462" width="70" height="6" rx="3" fill="#111" fillOpacity="0.25" />
        <rect x="481" y="482" width="56" height="20" rx="10" fill="#4F10FD" />
        <rect x="417" y="516" width="120" height="26" rx="8" fill="#111" fillOpacity="0.06" />
        <g transform="translate(300 560)">
          <rect width="86" height="28" rx="14" fill="#4F10FD" />
          <text x="43" y="18.5" textAnchor="middle" fill="#fff" fontFamily={MONO} fontSize="11" letterSpacing="1.5">
            ← RTL
          </text>
        </g>
      </svg>
    </div>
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
  if (id === 'medar') return <MedarVisual sectors={sectors ?? []} />
  if (id === 'karzoun') return <KarzounVisual />
  if (id === 'noto') return <NotoVisual />
  return <VltVisual />
}
