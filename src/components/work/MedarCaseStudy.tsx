import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useLang } from '@/i18n/useLang'
import { medarCaseStudyContent, type MedarScreenCategory, type MedarSector } from '@/content/medarCaseStudy'
import type { ProjectId } from '@/content/types'
import { EASE_EXPO } from '@/lib/gsap'
import { cn, pad } from '@/lib/cn'
import Arrow from '@/components/ui/Arrow'
import ArrowSwap from '@/components/ui/ArrowSwap'
import LineReveal from '@/components/ui/LineReveal'
import PlaceholderTag from '@/components/ui/PlaceholderTag'
import Reveal from '@/components/ui/Reveal'
import SectionLabel from '@/components/ui/SectionLabel'
import dashboardRetail from '@/assets/medar/dashboard-retail.avif'
import inventoryItems from '@/assets/medar/inventory-items.avif'
import hospitalDashboard from '@/assets/medar/hospital-dashboard.png'
import retailDashboard from '@/assets/medar/retail-pos.png'
import foodDashboard from '@/assets/medar/food portal.png'

/** Real product screens. Add more entries here as screenshots arrive; any code
 *  without an entry keeps its placeholder frame. */
const MEDAR_SCREENS: Record<string, { src: string; alt: string }> = {
  A: {
    src: hospitalDashboard,
    alt: 'MEDAR Hospital executive dashboard with occupancy, available beds, admissions, emergency cases and revenue cards beside the module navigation',
  },
  B: {
    src: foodDashboard,
    alt: 'MEDAR Food operations dashboard in Arabic RTL showing the right-hand module navigation, KPI cards and sales performance chart',
  },
  C: {
    src: inventoryItems,
    alt: 'MEDAR items and inventory table with SKU, brand, category, branch, purchase and sale price, stock on hand and item status',
  },
  D: {
    src: retailDashboard,
    alt: 'MEDAR Retail dashboard in Arabic RTL with branch sales, stock value, sales performance by department and the latest POS invoices',
  },
  E: {
    src: dashboardRetail,
    alt: 'MEDAR Retail dashboard on a tablet in Arabic RTL with KPI cards, sales chart and POS invoice overview',
  },
}

/** Real sector screens. Sectors without an entry keep their placeholder frame. */
const MEDAR_SECTOR_SCREENS: Record<string, { src: string; alt: string }> = {
  food: {
    src: foodDashboard,
    alt: 'MEDAR Food operations dashboard in Arabic RTL with kitchen and operations KPIs and sales performance',
  },
  retail: {
    src: retailDashboard,
    alt: 'MEDAR Retail dashboard in Arabic RTL with branch sales, stock value and POS invoice overview',
  },
  hospital: {
    src: hospitalDashboard,
    alt: 'MEDAR Hospital executive dashboard with occupancy and admissions overview',
  },
}

interface ZoomTarget {
  title: string
  subtitle: string
  placeholder: string
  image?: string
  accent?: string
  elements?: string[]
}

function Lightbox({ target, closeLabel, onClose }: { target: ZoomTarget | null; closeLabel: string; onClose: () => void }) {
  useEffect(() => {
    if (!target) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onClose()
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [target, onClose])

  return (
    <AnimatePresence>
      {target && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={target.title}
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-md md:p-10"
        >
          <motion.div
            onClick={(e) => e.stopPropagation()}
            initial={{ scale: 0.96, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 16 }}
            transition={{ duration: 0.35, ease: EASE_EXPO }}
            className="w-full max-w-[1240px] overflow-hidden rounded-[24px] bg-paper text-ink shadow-2xl md:rounded-[32px]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-ink/10 px-5 py-4 md:px-8">
              <div>
                <p className="mono-label text-ink/50">{target.subtitle}</p>
                <h4 className="mt-1 text-xl font-bold tracking-[-0.02em] md:text-2xl">{target.title}</h4>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="mono-label inline-flex min-h-10 items-center gap-2 rounded-full border border-ink/20 px-4 transition-colors hover:bg-ink hover:text-white"
              >
                {closeLabel}
              </button>
            </div>

            <div className="p-5 md:p-8">
              <div
                className="relative flex aspect-[16/9] w-full flex-col items-center justify-center overflow-hidden rounded-[20px] border border-dashed border-ink/25 bg-white p-8 text-center"
                style={target.accent ? { borderColor: `${target.accent}45` } : undefined}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(17,17,17,0.08)_1px,transparent_1px)] [background-size:20px_20px]"
                />
                {target.image ? (
                  <img
                    src={target.image}
                    alt={target.title}
                    className="absolute inset-0 h-full w-full object-contain"
                  />
                ) : (
                  <PlaceholderTag className="relative">{target.placeholder}</PlaceholderTag>
                )}
                {!target.image && target.elements && target.elements.length > 0 && (
                  <ul className="relative mt-6 flex flex-wrap justify-center gap-2">
                    {target.elements.map((el) => (
                      <li key={el} className="mono-label rounded-full bg-paper px-3.5 py-2 text-ink/75 ring-1 ring-ink/10">
                        {el}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function InteractiveEcosystemDiagram({
  sectors,
  hint,
}: {
  sectors: MedarSector[]
  hint: string
}) {
  const [selectedId, setSelectedId] = useState<string>(sectors[0]?.id ?? 'food')
  const selected = sectors.find((s) => s.id === selectedId) ?? sectors[0]

  return (
    <div className="grid gap-8 rounded-[28px] border border-ink/10 bg-white p-6 md:p-10 lg:grid-cols-12 lg:items-center">
      <div className="lg:col-span-7">
        <div className="relative mx-auto aspect-[4/3] w-full max-w-[680px] overflow-hidden rounded-[22px] bg-[#f4f5f6] bg-[radial-gradient(rgba(17,17,17,0.1)_1px,transparent_1px)] [background-size:20px_20px] p-4">
          <svg viewBox="0 0 680 480" className="h-full w-full">
            {sectors.map((sector, i) => {
              const angle = ((-90 + i * 60) * Math.PI) / 180
              const x = 340 + Math.cos(angle) * 215
              const y = 240 + Math.sin(angle) * 165
              const isActive = sector.id === selected.id
              return (
                <g key={sector.id}>
                  <line
                    x1={340}
                    y1={240}
                    x2={x}
                    y2={y}
                    stroke={isActive ? sector.accent : '#111111'}
                    strokeOpacity={isActive ? 0.85 : 0.16}
                    strokeWidth={isActive ? 2.5 : 1.25}
                    strokeDasharray={isActive ? undefined : '4 5'}
                  />
                </g>
              )
            })}
            <circle cx={340} cy={240} r={82} fill="none" stroke="#4F10FD" strokeOpacity={0.22} />
            <circle cx={340} cy={240} r={66} fill="#4F10FD" />
            <text x={340} y={238} textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="800">
              MEDAR
            </text>
            <text x={340} y={258} textAnchor="middle" fill="#D9F45A" fontSize="10" letterSpacing="2">
              CORE ERP
            </text>

            {sectors.map((sector, i) => {
              const angle = ((-90 + i * 60) * Math.PI) / 180
              const x = 340 + Math.cos(angle) * 215
              const y = 240 + Math.sin(angle) * 165
              const isActive = sector.id === selected.id
              return (
                <g
                  key={sector.id}
                  transform={`translate(${x} ${y})`}
                  onClick={() => setSelectedId(sector.id)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setSelectedId(sector.id)
                    }
                  }}
                  aria-label={sector.name}
                >
                  <rect
                    x={-72}
                    y={-24}
                    width={144}
                    height={48}
                    rx={24}
                    fill={isActive ? sector.accent : '#FFFFFF'}
                    stroke={isActive ? sector.accent : '#111111'}
                    strokeOpacity={isActive ? 1 : 0.16}
                  />
                  <text
                    x={0}
                    y={5}
                    textAnchor="middle"
                    fill={isActive ? '#FFFFFF' : '#111111'}
                    fontSize="12"
                    fontWeight="700"
                  >
                    {sector.name}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>
      </div>

      <div className="lg:col-span-5">
        <p className="mono-label text-ink/45">{hint}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {sectors.map((sector) => (
            <button
              key={sector.id}
              type="button"
              onClick={() => setSelectedId(sector.id)}
              className={cn(
                'mono-label rounded-full px-3.5 py-2 transition-colors duration-300',
                selected.id === sector.id ? 'bg-ink text-white' : 'bg-paper text-ink/70 hover:bg-ink/10',
              )}
            >
              {sector.name}
            </button>
          ))}
        </div>

        <div className="mt-8 rounded-[22px] p-6 transition-colors duration-500" style={{ backgroundColor: selected.surface }}>
          <p className="mono-label" style={{ color: selected.accent }}>
            {selected.tagline}
          </p>
          <h3 className="mt-2 text-3xl font-extrabold tracking-[-0.02em] text-ink">{selected.name}</h3>
          <p className="mt-3 text-[15px] leading-[1.6] text-ink/75">{selected.description}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {selected.focusAreas.map((area) => (
              <li key={area} className="rounded-full bg-white/85 px-3 py-1.5 text-[12.5px] font-medium text-ink ring-1 ring-ink/10">
                {area}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

function DesignSystemShowcase({
  content,
  sectors,
}: {
  content: (typeof medarCaseStudyContent)['en']['designSystem']
  sectors: MedarSector[]
}) {
  const [tab, setTab] = useState<'identity' | 'colors' | 'type' | 'components'>('identity')
  const [sampleToggle, setSampleToggle] = useState(true)

  return (
    <div className="mt-12">
      <div role="tablist" aria-label={content.label} className="flex flex-wrap gap-2 border-b border-ink/15 pb-6">
        {content.tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            onClick={() => setTab(item.id)}
            className={cn(
              'mono-label min-h-11 rounded-full px-5 transition-colors duration-300',
              tab === item.id ? 'bg-electric text-white' : 'bg-white text-ink/70 ring-1 ring-ink/15 hover:text-ink',
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-8 rounded-[28px] bg-white p-6 ring-1 ring-ink/10 md:p-10">
        {tab === 'identity' && (
          <div className="grid gap-8">
            <p className="max-w-[56ch] text-[16px] leading-[1.6] text-ink/70">{content.identityNote}</p>
            <div className="grid gap-4 md:grid-cols-12">
              <div className="flex min-h-[220px] flex-col justify-between rounded-[22px] bg-[#4F10FD] p-6 text-white md:col-span-5">
                <PlaceholderTag tone="dark">{content.logoPlaceholder}</PlaceholderTag>
                <div>
                  <p className="text-4xl font-extrabold tracking-[-0.02em]">MEDAR</p>
                  <p className="mono-label mt-2 text-white/65">CORE PLATFORM IDENTITY</p>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 md:col-span-7 lg:grid-cols-3">
                {sectors.map((s) => (
                  <div
                    key={s.id}
                    className="flex min-h-[140px] flex-col justify-between rounded-[20px] border border-dashed border-ink/20 p-4"
                    style={{ backgroundColor: s.surface }}
                  >
                    <span className="size-3 rounded-full" style={{ backgroundColor: s.accent }} />
                    <div>
                      <p className="font-bold tracking-[-0.015em] text-ink">{s.name}</p>
                      <p className="mono-label mt-1 text-[10px] text-ink/50">{content.logoPlaceholder}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'colors' && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {content.colorGroups.map((color) => (
              <div key={color.name} className="overflow-hidden rounded-[20px] ring-1 ring-ink/10">
                <div className="h-36 w-full" style={{ backgroundColor: color.hex }} />
                <div className="p-4">
                  <p className="font-bold tracking-[-0.015em]">{color.name}</p>
                  <p dir="ltr" className="mono-label mt-1 text-ink/55">
                    {color.hex}
                  </p>
                  <p className="mt-2.5 text-[13px] leading-[1.45] text-ink/65">{color.role}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === 'type' && (
          <div className="divide-y divide-ink/10">
            {content.typeSpecimens.map((spec) => (
              <div key={spec.role} className="grid gap-3 py-6 md:grid-cols-12 md:items-baseline">
                <div className="md:col-span-4">
                  <p className="mono-label text-ink/55">{spec.role}</p>
                  <p dir="ltr" className="mono-label mt-1 text-electric">
                    {spec.meta}
                  </p>
                </div>
                <p className="text-[clamp(1.4rem,2.8vw,2.6rem)] font-bold tracking-[-0.02em] md:col-span-8">{spec.sample}</p>
              </div>
            ))}
          </div>
        )}

        {tab === 'components' && (
          <div className="grid gap-8">
            <p className="max-w-[60ch] text-[15px] leading-[1.6] text-ink/70">{content.componentNote}</p>
            <div className="grid gap-6 lg:grid-cols-2">
              {/* Buttons & Controls */}
              <div className="rounded-[20px] bg-paper p-6 ring-1 ring-ink/10">
                <p className="mono-label text-ink/50">Buttons, Status & Controls</p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-[#4F10FD] px-5 py-2.5 text-sm font-semibold text-white">Primary Action</span>
                  <span className="rounded-full bg-electric px-5 py-2.5 text-sm font-semibold text-white">Module Action</span>
                  <span className="rounded-full border border-ink/25 bg-white px-5 py-2.5 text-sm font-semibold text-ink">Secondary</span>
                  <button
                    type="button"
                    onClick={() => setSampleToggle((v) => !v)}
                    aria-pressed={sampleToggle}
                    className={cn(
                      'inline-flex h-8 w-14 items-center rounded-full p-1 transition-colors',
                      sampleToggle ? 'bg-[#4F10FD]' : 'bg-ink/20',
                    )}
                  >
                    <span
                      className={cn(
                        'size-6 rounded-full bg-white transition-transform',
                        sampleToggle ? 'translate-x-6 rtl:-translate-x-6' : 'translate-x-0',
                      )}
                    />
                  </button>
                </div>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-ink/15 bg-white px-3.5 py-2.5 text-sm text-ink/50">Search module records...</div>
                  <div className="rounded-xl border border-[#4F10FD]/40 bg-white px-3.5 py-2.5 text-sm font-medium text-ink">Sector: Food ERP</div>
                </div>
              </div>

              {/* Table & Card Pattern */}
              <div className="rounded-[20px] bg-paper p-6 ring-1 ring-ink/10">
                <p className="mono-label text-ink/50">Dashboard Card & Table Pattern</p>
                <div className="mt-5 rounded-xl bg-white p-4 ring-1 ring-ink/10">
                  <div className="flex items-center justify-between border-b border-ink/10 pb-3">
                    <span className="text-sm font-semibold">Module Operations Shell</span>
                    <span className="mono-label rounded-full bg-[#EDE9FE] px-2.5 py-1 text-[10px] text-[#4F10FD]">Active Pattern</span>
                  </div>
                  <div className="mt-3 space-y-2.5">
                    {['Inventory Flow', 'Supplier Orders', 'Branch Sync'].map((row, idx) => (
                      <div key={row} className="flex items-center justify-between text-sm">
                        <span className="font-medium text-ink/80">{row}</span>
                        <span className="mono-label text-[10px] text-ink/45">0{idx + 1}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function ScreenPlaceholderFrame({
  category,
  image,
  zoomLabel,
  onZoom,
}: {
  category: MedarScreenCategory
  image?: { src: string; alt: string }
  zoomLabel: string
  onZoom: () => void
}) {
  return (
    <button
      type="button"
      onClick={onZoom}
      className={cn(
        'group relative flex aspect-[16/10] w-full flex-col items-center justify-center overflow-hidden rounded-[24px] bg-white p-6 text-center transition-[border-color,transform] duration-500 ease-expo md:rounded-[30px]',
        image ? 'border border-ink/10' : 'border border-dashed border-ink/25 hover:border-electric',
      )}
    >
      {image ? (
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-expo group-hover:scale-[1.03]"
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(17,17,17,0.08)_1px,transparent_1px)] [background-size:20px_20px] transition-transform duration-700 ease-expo group-hover:scale-[1.03]"
        />
      )}
      {!image && <PlaceholderTag className="relative">{category.placeholderLabel}</PlaceholderTag>}
      <span
        className={cn(
          'mono-label relative mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-white transition-colors duration-300 group-hover:bg-electric',
          image && 'absolute bottom-4 end-4 mt-0 bg-ink/85 backdrop-blur-sm',
        )}
      >
        {zoomLabel}
        <Arrow direction="up-right" />
      </span>
    </button>
  )
}

export default function MedarCaseStudy({
  onClose,
  onNavigate,
}: {
  onClose: () => void
  onNavigate: (id: ProjectId) => void
}) {
  const { lang } = useLang()
  const c = medarCaseStudyContent[lang]
  const [zoomTarget, setZoomTarget] = useState<ZoomTarget | null>(null)

  return (
    <div className="bg-paper text-ink">
      {/* 01 — PROJECT COVER / HERO */}
      <header className="mx-auto max-w-[1680px] px-5 pb-16 pt-10 md:px-10 md:pb-24 md:pt-16">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="mono-label text-[#4F10FD]">{c.cover.eyebrow}</p>
          <p className="mono-label flex items-center gap-2 text-ink/55">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-electric" />
            {c.cover.scrollCue}
          </p>
        </div>

        <h2
          id="case-title"
          className="mt-6 text-[clamp(3.8rem,13.5vw,14rem)] font-[800] uppercase leading-[0.82] tracking-[-0.03em] text-ink rtl:font-bold rtl:leading-[1.15]"
        >
          {c.cover.title}
        </h2>

        <LineReveal
          as="p"
          disableInView
          lines={c.cover.headline}
          accentFrom={1}
          accentClass="text-[#4F10FD]"
          className="mt-6 text-[clamp(2rem,4.5vw,4.6rem)] font-[750] uppercase leading-[0.94] tracking-[-0.025em] rtl:font-bold rtl:leading-[1.25]"
        />

        <div className="mt-10 grid gap-10 border-t border-ink/15 pt-8 md:mt-14 md:grid-cols-12">
          <p className="text-[clamp(1.2rem,2vw,1.9rem)] font-medium leading-[1.3] tracking-[-0.01em] text-ink/85 md:col-span-5 rtl:leading-[1.7]">
            {c.cover.description}
          </p>
          <dl className="mono-label grid gap-6 sm:grid-cols-2 md:col-span-6 md:col-start-7">
            <div>
              <dt className="text-ink/45">{c.cover.meta.roleLabel}</dt>
              <dd className="mt-2 text-ink">{c.cover.meta.role}</dd>
            </div>
            <div>
              <dt className="text-ink/45">{c.cover.meta.industryLabel}</dt>
              <dd className="mt-2 text-ink">{c.cover.meta.industry}</dd>
            </div>
            <div>
              <dt className="text-ink/45">{c.cover.meta.scopeLabel}</dt>
              <dd className="mt-2 text-ink">{c.cover.meta.scope}</dd>
            </div>
            <div>
              <dt className="text-ink/45">{c.cover.meta.projectLabel}</dt>
              <dd className="mt-2 text-ink">{c.cover.meta.project}</dd>
            </div>
          </dl>
        </div>

        {/* Hero visual composition */}
        <div className="mt-12 md:mt-16">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] sm:aspect-[16/9] md:rounded-[36px]">
            <img
              src={MEDAR_SCREENS.A.src}
              alt={MEDAR_SCREENS.A.alt}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </header>

      {/* 02 — PROJECT OVERVIEW */}
      <section className="border-t border-ink/10 bg-white py-20 md:py-28">
        <div className="mx-auto max-w-[1680px] px-5 md:px-10">
          <SectionLabel index={c.overview.index} className="text-ink/60">
            {c.overview.label}
          </SectionLabel>
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <LineReveal
              lines={c.overview.headline}
              accentFrom={2}
              accentClass="text-electric"
              className="text-[clamp(2.2rem,5.4vw,5.8rem)] font-[800] uppercase leading-[0.9] tracking-[-0.025em] lg:col-span-7 rtl:font-bold rtl:leading-[1.25]"
            />
            <Reveal className="lg:col-span-5">
              <p className="text-[17px] leading-[1.65] text-ink/75 rtl:leading-[1.9]">{c.overview.body}</p>
            </Reveal>
          </div>
          <div className="mt-14">
            <InteractiveEcosystemDiagram sectors={c.ecosystem.sectors} hint={c.overview.ecosystemHint} />
          </div>
        </div>
      </section>

      {/* 03 — THE CHALLENGE */}
      <section className="bg-ink py-20 text-white md:py-28">
        <div className="mx-auto max-w-[1680px] px-5 md:px-10">
          <SectionLabel index={c.challenge.index} className="text-white/65">
            {c.challenge.label}
          </SectionLabel>
          <LineReveal
            lines={c.challenge.headline}
            accentFrom={2}
            accentClass="text-lime"
            className="mt-8 text-[clamp(2.2rem,5.6vw,6rem)] font-[800] uppercase leading-[0.9] tracking-[-0.025em] rtl:font-bold rtl:leading-[1.25]"
          />
          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {c.challenge.items.map((item, i) => (
              <Reveal
                key={item.num}
                delay={i * 0.08}
                className="flex min-h-[260px] flex-col justify-between rounded-[24px] border border-white/15 bg-white/[0.03] p-7 md:p-8"
              >
                <span dir="ltr" className="mono-label text-lime">
                  {item.num} —
                </span>
                <div className="mt-8">
                  <h3 className="text-2xl font-bold uppercase tracking-[-0.02em]">{item.title}</h3>
                  <p className="mt-3 text-[15px] leading-[1.6] text-white/70 rtl:leading-[1.85]">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 04 — PRODUCT VISION & STRATEGY / ARCHITECTURE */}
      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-[1680px] px-5 md:px-10">
          <SectionLabel index={c.strategy.index} className="text-ink/60">
            {c.strategy.label}
          </SectionLabel>
          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <LineReveal
              lines={c.strategy.headline}
              accentFrom={1}
              accentClass="text-[#4F10FD]"
              className="text-[clamp(2.2rem,5.4vw,5.8rem)] font-[800] uppercase leading-[0.9] tracking-[-0.025em] lg:col-span-7 rtl:font-bold rtl:leading-[1.25]"
            />
            <Reveal className="lg:col-span-5">
              <p className="text-[17px] leading-[1.65] text-ink/75 rtl:leading-[1.9]">{c.strategy.body}</p>
            </Reveal>
          </div>

          <div className="mt-14 grid gap-4">
            {c.strategy.layers.map((layer, idx) => (
              <Reveal
                key={layer.step}
                delay={idx * 0.08}
                className={cn(
                  'grid gap-6 rounded-[24px] p-6 md:grid-cols-12 md:items-center md:p-8',
                  idx === 1 ? 'bg-[#4F10FD] text-white' : 'bg-white text-ink ring-1 ring-ink/10',
                )}
              >
                <div className="md:col-span-4">
                  <p dir="ltr" className={cn('mono-label', idx === 1 ? 'text-lime' : 'text-electric')}>
                    {layer.step}
                  </p>
                  <h3 className="mt-2 text-2xl font-bold tracking-[-0.02em]">{layer.title}</h3>
                  <p className={cn('mt-2 text-sm leading-[1.55]', idx === 1 ? 'text-white/75' : 'text-ink/65')}>{layer.subtitle}</p>
                </div>
                <ul className="flex flex-wrap gap-2 md:col-span-8 md:justify-end">
                  {layer.items.map((item) => (
                    <li
                      key={item}
                      className={cn(
                        'rounded-full px-4 py-2 text-[13px] font-medium',
                        idx === 1 ? 'bg-white/10 text-white ring-1 ring-white/20' : 'bg-paper text-ink ring-1 ring-ink/10',
                      )}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — PRODUCT ECOSYSTEM (6 SECTORS) */}
      <section className="border-t border-ink/10 bg-white py-20 md:py-28">
        <div className="mx-auto max-w-[1680px] px-5 md:px-10">
          <SectionLabel index={c.ecosystem.index} className="text-ink/60">
            {c.ecosystem.label}
          </SectionLabel>
          <LineReveal
            lines={c.ecosystem.headline}
            accentFrom={1}
            accentClass="text-electric"
            className="mt-8 text-[clamp(2.2rem,5.6vw,6rem)] font-[800] uppercase leading-[0.9] tracking-[-0.025em] rtl:font-bold rtl:leading-[1.25]"
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {c.ecosystem.sectors.map((sector, i) => (
              <Reveal
                key={sector.id}
                delay={(i % 2) * 0.08}
                className="flex flex-col justify-between overflow-hidden rounded-[26px] border border-ink/10 p-6 md:p-8"
                // Alternating subtle surface tint per sector
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="mono-label inline-flex items-center gap-2" style={{ color: sector.accent }}>
                      <span className="size-2.5 rounded-full" style={{ backgroundColor: sector.accent }} />
                      {pad(i + 1)} — {sector.tagline}
                    </span>
                    <span className="mono-label rounded-full border border-dashed border-ink/25 px-3 py-1 text-[10px] text-ink/55">
                      {c.ecosystem.sectorLogoPlaceholder}
                    </span>
                  </div>
                  <h3 className="mt-5 text-3xl font-extrabold uppercase tracking-[-0.02em] md:text-4xl">{sector.name}</h3>
                  <p className="mt-3 text-[16px] leading-[1.55] text-ink/70">{sector.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {sector.focusAreas.map((area) => (
                      <li key={area} className="rounded-full px-3 py-1.5 text-[12.5px] font-medium" style={{ backgroundColor: sector.surface, color: sector.accent }}>
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setZoomTarget({
                      title: sector.name,
                      subtitle: sector.tagline,
                      placeholder: `${c.ecosystem.sectorScreenPlaceholder} (${sector.name})`,
                      accent: sector.accent,
                      elements: sector.focusAreas,
                      image: MEDAR_SECTOR_SCREENS[sector.id]?.src,
                    })
                  }
                  className="group relative mt-7 flex aspect-[16/9] w-full flex-col items-center justify-center overflow-hidden rounded-[18px] border border-dashed border-ink/20 p-5 text-center transition-colors hover:border-ink/45"
                  style={{ backgroundColor: sector.surface }}
                >
                  {MEDAR_SECTOR_SCREENS[sector.id] ? (
                    <img
                      src={MEDAR_SECTOR_SCREENS[sector.id].src}
                      alt={MEDAR_SECTOR_SCREENS[sector.id].alt}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-expo group-hover:scale-[1.03]"
                    />
                  ) : (
                    <PlaceholderTag>{c.ecosystem.sectorScreenPlaceholder}</PlaceholderTag>
                  )}
                  <span className="mono-label mt-3 inline-flex items-center gap-1.5 text-ink/60 group-hover:text-ink">
                    {c.screens.zoomLabel}
                    <Arrow direction="up-right" />
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 06 — UX & PRODUCT DESIGN PROCESS */}
      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-[1680px] px-5 md:px-10">
          <SectionLabel index={c.process.index} className="text-ink/60">
            {c.process.label}
          </SectionLabel>
          <LineReveal
            lines={c.process.headline}
            accentFrom={1}
            accentClass="text-[#4F10FD]"
            className="mt-8 text-[clamp(2.2rem,5.4vw,5.8rem)] font-[800] uppercase leading-[0.9] tracking-[-0.025em] rtl:font-bold rtl:leading-[1.25]"
          />
          <ol className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {c.process.stages.map((stage, i) => (
              <Reveal
                as="li"
                key={stage.num}
                delay={(i % 3) * 0.08}
                className="flex flex-col justify-between rounded-[24px] bg-white p-6 ring-1 ring-ink/10 md:p-8"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span dir="ltr" className="mono-label text-electric">
                      {stage.num} —
                    </span>
                    <span className="mono-label text-[10px] text-ink/45">{stage.deliverable}</span>
                  </div>
                  <h3 className="mt-5 text-2xl font-bold uppercase tracking-[-0.02em]">{stage.title}</h3>
                  <p className="mt-3 text-[15px] leading-[1.6] text-ink/70 rtl:leading-[1.85]">{stage.text}</p>
                </div>
                <div className="mt-7 rounded-[14px] border border-dashed border-ink/20 bg-paper px-4 py-5 text-center">
                  <span className="mono-label text-[10px] text-ink/50">{c.process.evidencePlaceholder}</span>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 07 — DESIGN SYSTEM & BRAND IDENTITY */}
      <section className="border-t border-ink/10 bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-[1680px] px-5 md:px-10">
          <SectionLabel index={c.designSystem.index} className="text-ink/60">
            {c.designSystem.label}
          </SectionLabel>
          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <LineReveal
              lines={c.designSystem.headline}
              accentFrom={1}
              accentClass="text-electric"
              className="text-[clamp(2.2rem,5.4vw,5.8rem)] font-[800] uppercase leading-[0.9] tracking-[-0.025em] lg:col-span-7 rtl:font-bold rtl:leading-[1.25]"
            />
            <Reveal className="lg:col-span-5">
              <p className="text-[17px] leading-[1.65] text-ink/75 rtl:leading-[1.9]">{c.designSystem.body}</p>
            </Reveal>
          </div>
          <DesignSystemShowcase content={c.designSystem} sectors={c.ecosystem.sectors} />
        </div>
      </section>

      {/* 08 — INSIDE THE PRODUCT (SCREEN SHOWCASE + LIGHTBOX) */}
      <section className="border-t border-ink/10 bg-white py-20 md:py-28">
        <div className="mx-auto max-w-[1680px] px-5 md:px-10">
          <SectionLabel index={c.screens.index} className="text-ink/60">
            {c.screens.label}
          </SectionLabel>
          <LineReveal
            lines={c.screens.headline}
            accentFrom={1}
            accentClass="text-[#4F10FD]"
            className="mt-8 text-[clamp(2.6rem,7vw,7.8rem)] font-[800] uppercase leading-[0.88] tracking-[-0.025em] rtl:font-bold rtl:leading-[1.25]"
          />

          <div className="mt-16 space-y-20 md:space-y-28">
            {c.screens.categories.map((cat) => {
              const openZoom = () =>
                setZoomTarget({
                  title: `${cat.code}. ${cat.title}`,
                  subtitle: c.screens.label,
                  placeholder: cat.placeholderLabel,
                  image: MEDAR_SCREENS[cat.code]?.src,
                  elements: cat.elements,
                })

              if (cat.layout === 'full') {
                return (
                  <Reveal key={cat.code} className="space-y-8 border-t border-ink/15 pt-10">
                    <div className="grid gap-8 lg:grid-cols-12">
                      <div className="lg:col-span-5">
                        <p dir="ltr" className="mono-label text-electric">
                          {cat.code} — {c.screens.label}
                        </p>
                        <h3 className="mt-3 text-[clamp(1.8rem,3.2vw,3.2rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.02em]">
                          {cat.title}
                        </h3>
                      </div>
                      <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
                        <div>
                          <p className="mono-label text-ink/45">{c.screens.purposeLabel}</p>
                          <p className="mt-2 text-[15px] leading-[1.6] text-ink/75">{cat.purpose}</p>
                        </div>
                        <div>
                          <p className="mono-label text-ink/45">{c.screens.decisionLabel}</p>
                          <p className="mt-2 text-[15px] leading-[1.6] text-ink/75">{cat.uxDecision}</p>
                        </div>
                      </div>
                    </div>
                    <ScreenPlaceholderFrame
                      category={cat}
                      image={MEDAR_SCREENS[cat.code]}
                      zoomLabel={c.screens.zoomLabel}
                      onZoom={openZoom}
                    />
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="mono-label me-2 text-ink/45">{c.screens.elementsLabel}:</span>
                      {cat.elements.map((el) => (
                        <span key={el} className="rounded-full bg-paper px-3.5 py-1.5 text-[12.5px] font-medium ring-1 ring-ink/10">
                          {el}
                        </span>
                      ))}
                    </div>
                  </Reveal>
                )
              }

              const textFirst = cat.layout === 'split-left'
              return (
                <Reveal key={cat.code} className="grid gap-10 border-t border-ink/15 pt-10 lg:grid-cols-12 lg:items-center">
                  <div className={cn('space-y-6 lg:col-span-5', !textFirst && 'lg:order-2')}>
                    <div>
                      <p dir="ltr" className="mono-label text-electric">
                        {cat.code} — {c.screens.label}
                      </p>
                      <h3 className="mt-3 text-[clamp(1.8rem,3vw,3rem)] font-extrabold uppercase leading-[0.96] tracking-[-0.02em]">
                        {cat.title}
                      </h3>
                    </div>
                    <div>
                      <p className="mono-label text-ink/45">{c.screens.purposeLabel}</p>
                      <p className="mt-2 text-[15px] leading-[1.6] text-ink/75">{cat.purpose}</p>
                    </div>
                    <div>
                      <p className="mono-label text-ink/45">{c.screens.decisionLabel}</p>
                      <p className="mt-2 text-[15px] leading-[1.6] text-ink/75">{cat.uxDecision}</p>
                    </div>
                    <ul className="flex flex-wrap gap-2 pt-2">
                      {cat.elements.map((el) => (
                        <li key={el} className="rounded-full bg-paper px-3.5 py-1.5 text-[12.5px] font-medium ring-1 ring-ink/10">
                          {el}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className={cn('lg:col-span-7', !textFirst && 'lg:order-1')}>
                    <ScreenPlaceholderFrame
                      category={cat}
                      image={MEDAR_SCREENS[cat.code]}
                      zoomLabel={c.screens.zoomLabel}
                      onZoom={openZoom}
                    />
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* 09 — DESIGN DECISIONS */}
      <section className="bg-paper py-20 md:py-28">
        <div className="mx-auto max-w-[1680px] px-5 md:px-10">
          <SectionLabel index={c.decisions.index} className="text-ink/60">
            {c.decisions.label}
          </SectionLabel>
          <LineReveal
            lines={c.decisions.headline}
            accentFrom={1}
            accentClass="text-electric"
            className="mt-8 text-[clamp(2.2rem,5.4vw,5.8rem)] font-[800] uppercase leading-[0.9] tracking-[-0.025em] rtl:font-bold rtl:leading-[1.25]"
          />
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {c.decisions.items.map((item, i) => (
              <Reveal key={item.num} delay={(i % 3) * 0.06} className="rounded-[24px] bg-white p-6 ring-1 ring-ink/10 md:p-8">
                <span dir="ltr" className="mono-label text-[#4F10FD]">
                  {item.num}
                </span>
                <h3 className="mt-4 text-xl font-bold tracking-[-0.015em]">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.6] text-ink/70 rtl:leading-[1.85]">{item.reasoning}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10 — FINAL EXPERIENCE */}
      <section className="relative overflow-hidden bg-[#4F10FD] py-20 text-white md:py-32">
        <div aria-hidden="true" className="noise pointer-events-none absolute inset-0 opacity-[0.08]" />
        <div className="relative mx-auto max-w-[1680px] px-5 md:px-10">
          <SectionLabel index={c.finalShowcase.index} className="text-white/70">
            {c.finalShowcase.label}
          </SectionLabel>
          <LineReveal
            lines={c.finalShowcase.headline}
            accentFrom={2}
            accentClass="text-lime"
            className="mt-8 text-[clamp(2.4rem,6.5vw,7.4rem)] font-[800] uppercase leading-[0.88] tracking-[-0.025em] rtl:font-bold rtl:leading-[1.25]"
          />
          <p className="mt-8 max-w-[52ch] text-[17px] leading-[1.6] text-white/80">{c.finalShowcase.caption}</p>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {c.ecosystem.sectors.map((s) => (
              <div key={s.id} className="rounded-[20px] border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
                <span className="mono-label text-lime">{s.tagline}</span>
                <p className="mt-3 text-lg font-bold">{s.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11 — REFLECTION / CLOSING & NAVIGATION */}
      <section className="bg-ink py-20 text-white md:py-28">
        <div className="mx-auto max-w-[1680px] px-5 md:px-10">
          <SectionLabel index={c.reflection.index} className="text-white/60">
            {c.reflection.label}
          </SectionLabel>
          <LineReveal
            lines={c.reflection.headline}
            accentFrom={1}
            accentClass="text-lime"
            className="mt-8 text-[clamp(2.4rem,5.8vw,6.4rem)] font-[800] uppercase leading-[0.88] tracking-[-0.025em] rtl:font-bold rtl:leading-[1.25]"
          />
          <p className="mt-8 max-w-[60ch] text-[clamp(1.15rem,1.8vw,1.6rem)] leading-[1.45] text-white/80 rtl:leading-[1.8]">
            {c.reflection.body}
          </p>

          <div className="mt-16 border-t border-white/15 pt-12">
            <p className="text-[clamp(2.8rem,7vw,6.5rem)] font-[800] uppercase leading-none tracking-[-0.03em] text-white">
              {c.reflection.signatureTitle}
            </p>
            <p className="mono-label mt-3 text-lime">{c.reflection.signatureSub}</p>
          </div>

          <nav
            aria-label="Case study navigation"
            className="mt-16 grid gap-4 border-t border-white/15 pt-10 sm:grid-cols-3"
          >
            <button
              type="button"
              onClick={() => onNavigate('vlt')}
              className="group flex flex-col items-start rounded-[20px] border border-white/15 p-6 text-start transition-colors hover:border-lime"
            >
              <span className="mono-label text-white/50">{c.reflection.prevLabel}</span>
              <span className="mt-3 inline-flex items-center gap-3 text-2xl font-bold tracking-[-0.02em] group-hover:text-lime">
                <Arrow className="rotate-180" />
                VLT Brand
              </span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="flex flex-col items-center justify-center rounded-[20px] bg-white/10 p-6 text-center transition-colors hover:bg-white hover:text-ink"
            >
              <span className="mono-label">{c.reflection.backLabel}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('karzoun')}
              className="group flex flex-col items-end rounded-[20px] border border-white/15 p-6 text-end transition-colors hover:border-lime"
            >
              <span className="mono-label text-white/50">{c.reflection.nextLabel}</span>
              <span className="mt-3 inline-flex items-center gap-3 text-2xl font-bold tracking-[-0.02em] group-hover:text-lime">
                Karzoun
                <ArrowSwap />
              </span>
            </button>
          </nav>
        </div>
      </section>

      <Lightbox target={zoomTarget} closeLabel={c.screens.closeZoom} onClose={() => setZoomTarget(null)} />
    </div>
  )
}
