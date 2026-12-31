import { useState, type ReactNode } from 'react'
import { useLang } from '@/i18n/useLang'
import type { ProjectId } from '@/content/types'
import { cn, pad } from '@/lib/cn'
import Arrow from '@/components/ui/Arrow'
import CaseReveal from './CaseReveal'
import ProjectVisual from './ProjectVisual'
import {
  ClosingThumbs,
  DelayedSectionNav,
  Eyebrow,
  SectionHead,
  SolutionAccordion,
  STRUCTURE_EYEBROWS,
  STRUCTURE_NAV,
} from './CaseStructure'
/* Real NOTO screen mockup for inside the case study (the sofa shot
   is the cover; this tablet shot lives in the product/showcase). */
import notoScreen from '@/assets/noto-cover.webp'
/* Real CTP identity boards from Ashrqat's previous Framer portfolio. */
import ctpConcepts from '@/assets/ctp-concepts.webp'
import ctpApplications from '@/assets/ctp-applications.webp'
/* Real IDSC App screens supplied by Ashrqat (home, sectors, capital
   markets, commodities, prices, indicators, state budget, settings);
   the cover is her phone mockup. */
import idscCover from '@/assets/idsc-cover.webp'
import idscHome from '@/assets/idsc-screen-home.webp'
import idscSectors from '@/assets/idsc-screen-sectors.webp'
import idscMarkets from '@/assets/idsc-screen-markets.webp'
import idscCommodities from '@/assets/idsc-screen-commodities.webp'
import idscPrices from '@/assets/idsc-screen-prices.webp'
import idscIndicators from '@/assets/idsc-screen-indicators.webp'
import idscBudget from '@/assets/idsc-screen-budget.webp'
import idscSettings from '@/assets/idsc-screen-settings.webp'

/* Real imagery inside the case study, per project: product-section
   boards in order, then the closing showcase image. Projects without
   an entry keep labelled placeholders. */
const CASE_IMAGES: Partial<
  Record<
    ProjectId,
    { screens: (string | null)[]; showcase: string; fit: 'cover' | 'contain'; phone?: boolean }
  >
> = {
  noto: { screens: [notoScreen], showcase: notoScreen, fit: 'cover' },
  // Identity boards are shown whole (contain), never cropped.
  'climate-transformation-partners': { screens: [ctpConcepts, ctpApplications], showcase: ctpApplications, fit: 'contain' },
  'idsc-app': {
    screens: [idscHome, idscSectors, idscMarkets, idscCommodities, idscPrices, idscIndicators, idscBudget, idscSettings],
    showcase: idscCover,
    fit: 'contain',
    // Portrait phone screens (375×812 ratio): shown in a phone frame
    // at their own aspect instead of shrinking inside a 16/10 card.
    phone: true,
  },
}

/* Shared case-study template — the live MEDAR structure applied to
   every other project (Ashrqat, 2026-12-31): hero/meta, Overview
   with the hero visual below it, delayed sticky section nav,
   Problem (statement + story cards, white), Thinking
   (responsibilities + flow + IA), Challenge & Decision merged
   (challenge points + key decisions), Solution accordion (screens)
   with the system foundation under it, Process (workflow steps),
   and a dark Closing (current status + open-project thumbnails,
   excluding the project itself). Existing per-project content is
   rearranged into that order only — nothing invented, real covers
   where they exist, labelled placeholders elsewhere. The old
   per-project nav/eyebrow/showcase/prev-next copy fields stay in
   projectCaseContent.ts unused, so the previous order is restorable
   from git history. */

interface StoryCard {
  metric: string
  badge: string
  num: string
  title: string
  text: string
}
interface Screen {
  name: string
  purpose: string
  problem: string
  decision: string
}
interface Copy {
  nav: [string, string][]
  heroEyebrow: string
  heroName: string
  heroHeadline: string
  heroLead: string
  heroStatus: string
  meta: [string, string][]
  heroCaption: string
  screenPlaceholder: string
  screenNote: string
  overviewEyebrow: string
  overviewTitle: string[]
  overviewIntro: string
  overviewBody1: string
  overviewBody2: string
  respLabel: string
  responsibilities: string[]
  challengeEyebrow: string
  challengeTitle: string
  challengeIntro: string
  story: StoryCard[]
  challengePoints: [string, string][]
  strategyEyebrow: string
  strategyTitle: string[]
  strategyIntro: string
  flowLabel: string
  flow: string[]
  iaLabel: string
  ia: [string, string][]
  decisionsLabel: string
  decisions: [string, string][]
  productEyebrow: string
  productTitle: string[]
  productIntro: string
  purposeLabel: string
  problemLabel: string
  decisionLabel: string
  screens: Screen[]
  systemEyebrow: string
  systemTitle: string[]
  systemIntro: string
  systemItems: [string, string][]
  workflowEyebrow: string
  workflowTitle: string[]
  workflowIntro: string
  workflowItems: [string, string][]
  workflowNote: string
  outcomeEyebrow: string
  outcomeTitle: string[]
  outcomeIntro: string
  outcomes: [string, string][]
  showcaseEyebrow: string
  showcaseTitle: string[]
  closing: string
  walkthrough: string
  prevLabel: string
  backLabel: string
  nextLabel: string
}

const STORY_CLS = [
  { cls: 'bg-[#5d3fd3] text-white', badgeCls: 'bg-lime text-ink', numCls: 'text-lime', textCls: 'text-white/90' },
  { cls: 'bg-lime text-ink', badgeCls: 'bg-white text-ink', numCls: 'text-[#3d0bb8]', textCls: 'text-ink/80' },
  { cls: 'bg-[#17171c] text-white ring-1 ring-white/15', badgeCls: 'bg-lime text-ink', numCls: 'text-lime', textCls: 'text-white/80' },
]

function ScreenPlaceholder({
  label,
  note,
  dark,
  className,
  slug,
}: {
  label: string
  note: string
  dark?: boolean
  className?: string
  slug: string
}) {
  return (
    <figure className={cn('min-w-0 overflow-hidden rounded-[28px] ring-1', dark ? 'bg-white/5 ring-white/15' : 'bg-white ring-ink/10', className)}>
      <div aria-hidden="true" className={cn('flex items-center gap-2 border-b px-5 py-3.5', dark ? 'border-white/10' : 'border-ink/10')}>
        <span className="size-2.5 rounded-full bg-electric" />
        <span className={cn('size-2.5 rounded-full', dark ? 'bg-white/25' : 'bg-ink/15')} />
        <span className={cn('size-2.5 rounded-full', dark ? 'bg-white/25' : 'bg-ink/15')} />
        <span dir="ltr" className={cn('mono-label ms-3 truncate font-medium', dark ? 'text-white/40' : 'text-ink/40')}>
          {slug}
        </span>
      </div>
      <div
        className={cn(
          'flex aspect-[16/10] flex-col items-center justify-center gap-3 border border-dashed p-6 text-center',
          dark ? 'border-white/20' : 'border-ink/20',
        )}
      >
        <span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-electric text-[18px] text-white">
          ✦
        </span>
        <span className={cn('max-w-[34ch] text-[16px] font-medium leading-snug', dark ? 'text-white/85' : 'text-ink/75')}>{label}</span>
        <span className={cn('mono-label font-medium leading-relaxed', dark ? 'text-white/40' : 'text-ink/45')}>{note}</span>
      </div>
    </figure>
  )
}

/* IDSC Solution in MEDAR's live accordion style (Ashrqat, 2026-12-31:
   «وفي IDSC كمان» — same عرض as Karzoun): numbered-circle item list
   in one column, the real phone screen in the opposite panel swapping
   with the open item, Purpose / UX problem / Design decision under
   the open title. Scoped to IDSC only — every other project on this
   shared template keeps the full-width SolutionAccordion above. */
const IDSC_PANEL_TINTS = ['#e6e0fd', '#eef7d6', '#fdeee3']

function IdscSolutionAccordion({
  items,
  renderVisual,
}: {
  items: readonly {
    name: string
    rows: readonly (readonly [string, string])[]
  }[]
  renderVisual: (i: number) => ReactNode
}) {
  const [open, setOpen] = useState(0)
  const active = items[open]
  return (
    <CaseReveal delay={0.1} y={32} className="mt-12">
      <div className="grid gap-10 lg:grid-cols-[minmax(320px,0.8fr)_minmax(0,1.2fr)] lg:gap-12">
        <div className="flex min-w-0 flex-col">
          {items.map((item, i) => {
            const isOpen = i === open
            return (
              <div
                key={item.name}
                className={cn(
                  'relative flex flex-col justify-center transition-[flex-grow] duration-500 ease-expo motion-reduce:transition-none lg:flex-1',
                  i > 0 && 'border-t border-ink/15',
                )}
                style={{ flexGrow: isOpen ? 2 : 1 }}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`idsc-solution-panel-${i}`}
                  onClick={() => setOpen(i)}
                  className="flex w-full items-center gap-4 rounded-[8px] py-3.5 text-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-electric"
                >
                  <span
                    dir="ltr"
                    className={cn(
                      'flex size-6 shrink-0 items-center justify-center rounded-full text-[10.5px] font-medium',
                      isOpen ? 'bg-electric text-white' : 'bg-ink/10 text-ink/60',
                    )}
                  >
                    {pad(i + 1)}
                  </span>
                  <span
                    className={cn(
                      'min-w-0 text-[clamp(1.1rem,1.8vw,1.45rem)] font-medium leading-tight tracking-[-0.015em] [overflow-wrap:anywhere] rtl:leading-[1.5] rtl:tracking-normal',
                      isOpen ? 'text-ink' : 'text-ink/55',
                    )}
                  >
                    {item.name}
                  </span>
                </button>
                <div
                  id={`idsc-solution-panel-${i}`}
                  aria-hidden={!isOpen}
                  className="grid transition-[grid-template-rows] duration-500 ease-expo motion-reduce:transition-none"
                  style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                >
                  <div className="min-h-0 overflow-hidden">
                    <div className="pb-5 ps-10">
                      <dl className="space-y-4">
                        {item.rows.map(([label, text]) => (
                          <div key={label} className="min-w-0">
                            <dt className="mono-label font-medium text-ink/50">{label}</dt>
                            <dd className="mt-1.5 max-w-[52ch] text-[14.5px] font-medium leading-[1.55] text-ink/70 rtl:leading-[1.85]">
                              {text}
                            </dd>
                          </div>
                        ))}
                      </dl>
                      {isOpen && <div className="mt-5 lg:hidden">{renderVisual(i)}</div>}
                    </div>
                  </div>
                </div>
                {isOpen && (
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-electric" />
                )}
              </div>
            )
          })}
        </div>
        <div
          className="relative hidden min-w-0 flex-col overflow-hidden rounded-[28px] p-6 ring-1 ring-ink/10 transition-colors duration-700 motion-reduce:transition-none lg:flex"
          style={{ backgroundColor: IDSC_PANEL_TINTS[open % IDSC_PANEL_TINTS.length] }}
        >
          <div className="flex flex-1 items-center justify-center py-2">{renderVisual(open)}</div>
          <span className="mono-label mt-5 self-start rounded-full bg-ink/85 px-4 py-2 font-medium text-white backdrop-blur-sm">
            <span dir="ltr">{pad(open + 1)}</span> · {active.name}
          </span>
        </div>
      </div>
    </CaseReveal>
  )
}

export default function ProjectCaseStudy({
  id,
  content,
  onNavigate,
}: {
  id: ProjectId
  content: { en: Copy; ar: Copy }
  onClose: () => void
  onNavigate: (id: ProjectId) => void
}) {
  const { lang } = useLang()
  const c = content[lang]
  const caseImages = CASE_IMAGES[id]
  const eb = STRUCTURE_EYEBROWS[lang]
  const navLabels = STRUCTURE_NAV[lang]
  const sectionIds = ['overview', 'problem', 'thinking', 'challenge', 'solution', 'process']

  const screenVisual = (i: number) =>
    caseImages?.screens[i] ? (
      caseImages.phone ? (
        /* Phone frame at the screenshot's own 375/812 ratio: the
           screen fills it edge to edge (no crop, no zoom), and the
           frame's larger corner radius clips the black corners
           baked into the capture. */
        <div className="relative mx-auto aspect-[375/812] w-[min(80vw,320px)] overflow-hidden rounded-[40px] bg-white shadow-[0_24px_60px_-24px_rgba(0,0,0,0.35)] ring-1 ring-ink/10">
          <img
            src={caseImages.screens[i] as string}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      ) : (
        <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] ring-1 ring-ink/10">
          <img
            src={caseImages.screens[i] as string}
            alt=""
            loading="lazy"
            className={cn(
              'absolute inset-0 h-full w-full',
              caseImages.fit === 'contain' ? 'bg-white object-contain' : 'object-cover',
            )}
          />
        </div>
      )
    ) : i === 0 ? (
      <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] ring-1 ring-ink/10">
        <ProjectVisual id={id} />
      </div>
    ) : (
      <ScreenPlaceholder label={c.screenPlaceholder} note={c.screenNote} slug={id} className="bg-paper" />
    )

  return (
    <div className="overflow-x-clip bg-paper font-medium text-ink">
      {/* Hero — eyebrow, huge name, headline, lead, meta strip. */}
      <header className="mx-auto max-w-[1440px] px-6 pb-4 pt-12 md:px-14 md:pt-20 lg:px-20">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(300px,0.75fr)] lg:gap-24">
          <div className="min-w-0">
            <Eyebrow>{c.heroEyebrow}</Eyebrow>
            <h2
              id="case-title"
              dir="ltr"
              className="mt-6 text-start text-[clamp(3.2rem,8.6vw,8rem)] font-[850] uppercase leading-[0.92] tracking-[-0.045em]"
            >
              {c.heroName}
              <span className="text-electric">.</span>
            </h2>
            <p className="mt-6 max-w-[24ch] text-[clamp(1.6rem,3vw,2.6rem)] font-medium leading-[1.12] tracking-[-0.02em] rtl:leading-[1.45]">
              {c.heroHeadline}
            </p>
          </div>
          <div className="min-w-0">
            <p className="text-[clamp(1.2rem,1.9vw,1.7rem)] font-medium leading-[1.25] tracking-[-0.015em] rtl:leading-[1.6]">{c.heroLead}</p>
            <p className="mt-6 flex items-center gap-2.5 text-[13.5px] leading-snug text-ink/60">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-[#58b51f]" />
              <span className="min-w-0">{c.heroStatus}</span>
            </p>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 border-y border-ink/15 md:mt-[72px] lg:grid-cols-[1fr_1.05fr_0.7fr_1.1fr_1.6fr]">
          {c.meta.map(([label, value], i) => (
            <div
              key={label}
              className={cn(
                'min-w-0 border-ink/15 px-[18px] py-5',
                i > 0 && 'border-s',
                i === 0 && 'ps-0',
                i === 4 && 'col-span-2 border-t lg:col-span-1 lg:border-t-0',
                i === 2 && 'border-s-0 ps-0 lg:border-s lg:ps-[18px]',
              )}
            >
              <dt className="mono-label font-medium text-ink/55">{label}</dt>
              <dd className="mt-3 text-[clamp(1rem,1.25vw,1.125rem)] font-medium leading-[1.35] [overflow-wrap:anywhere]">{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      {/* 01 Overview — text first, hero visual below it (MEDAR order). */}
      <section id={`${id}-overview`} className="mx-auto max-w-[1440px] scroll-mt-36 px-6 pb-[clamp(72px,9vw,120px)] pt-[clamp(36px,4.5vw,56px)] md:px-14 lg:px-20">
        <SectionHead eyebrow={eb[0]} title={c.overviewTitle} intro={c.overviewIntro} />
        <CaseReveal className="mt-10">
          <div className="grid gap-8 md:grid-cols-2 md:gap-16 lg:gap-24">
            <p className="text-[clamp(1.05rem,1.35vw,1.2rem)] font-medium leading-[1.55] rtl:leading-[1.9]">{c.overviewBody1}</p>
            <p className="text-[clamp(1.05rem,1.35vw,1.2rem)] font-medium leading-[1.55] text-ink/60 rtl:leading-[1.9]">{c.overviewBody2}</p>
          </div>
        </CaseReveal>
        <CaseReveal className="mt-12 md:mt-14" y={36}>
          <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] ring-1 ring-ink/10">
            <ProjectVisual id={id} />
          </div>
          <figcaption className="mono-label mt-4 font-medium leading-relaxed text-ink/45">{c.heroCaption}</figcaption>
        </CaseReveal>
      </section>

      {/* Project nav appears only after Overview + hero visual. */}
      <DelayedSectionNav
        label={`${c.heroName} sections`}
        items={sectionIds.map((sid, i) => [`${id}-${sid}`, navLabels[i]] as const)}
      />

      {/* 02 Problem — statement + story cards on white. */}
      <section id={`${id}-problem`} className="scroll-mt-32 border-t border-ink/10 bg-white">
        <div className="mx-auto max-w-[1440px] px-6 py-[clamp(72px,9vw,120px)] md:px-14 lg:px-20">
          <SectionHead eyebrow={eb[1]} title={c.challengeTitle} intro={c.challengeIntro} />
          <div className="mt-14 grid gap-4 lg:grid-cols-3">
            {c.story.map((card, i) => (
              <CaseReveal
                key={card.num}
                delay={i * 0.08}
                className={cn('flex min-h-[360px] min-w-0 flex-col rounded-[36px] p-7 sm:p-8 lg:min-h-[440px]', STORY_CLS[i % STORY_CLS.length].cls)}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <span dir="ltr" className="text-[clamp(3rem,4.4vw,4.25rem)] font-[650] leading-[1] tracking-[-0.045em]">
                    {card.metric}
                  </span>
                  <span className={cn('mono-label mt-2 max-w-full rounded-full px-3.5 py-2 text-center font-medium leading-snug', STORY_CLS[i % STORY_CLS.length].badgeCls)}>
                    {card.badge}
                  </span>
                </div>
                <div className="mt-auto pt-16 lg:pt-24">
                  <p dir="ltr" className={cn('mono-label text-start font-medium', STORY_CLS[i % STORY_CLS.length].numCls)}>
                    {card.num}
                  </p>
                  <h4 className="mt-3.5 flex min-h-[2.2em] items-end text-[clamp(1.2rem,1.7vw,1.55rem)] font-bold uppercase leading-[1.14] tracking-[-0.018em] [overflow-wrap:anywhere] rtl:leading-[1.4]">
                    {card.title}
                  </h4>
                  <p className={cn('mt-3.5 text-[15px] font-medium leading-[1.55] rtl:leading-[1.85]', STORY_CLS[i % STORY_CLS.length].textCls)}>{card.text}</p>
                </div>
              </CaseReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 03 Thinking — responsibilities, flow, core structure. */}
      <section id={`${id}-thinking`} className="mx-auto max-w-[1440px] scroll-mt-36 px-6 py-[clamp(72px,9vw,120px)] md:px-14 lg:px-20">
        <SectionHead eyebrow={eb[2]} title={c.strategyTitle} intro={c.strategyIntro} />
        <p className="mono-label mt-14 font-medium text-electric">{c.respLabel}</p>
        <ul className="mt-5 grid gap-x-10 border-t border-ink/15 sm:grid-cols-2 lg:grid-cols-3">
          {c.responsibilities.map((r, i) => (
            <li key={r} className="flex min-w-0 items-baseline gap-4 border-b border-ink/15 py-3.5">
              <span dir="ltr" className="mono-label shrink-0 font-medium text-electric">
                {pad(i + 1)}
              </span>
              <span className="min-w-0 text-[15.5px] font-medium leading-snug rtl:leading-[1.8]">{r}</span>
            </li>
          ))}
        </ul>
        <p className="mono-label mt-14 font-medium text-electric">{c.flowLabel}</p>
        <ol className="mt-5 flex flex-wrap items-stretch gap-2.5">
          {c.flow.map((step, i) => (
            <li key={step} className="flex min-w-0 items-stretch gap-2.5">
              <span
                className={cn(
                  'flex min-h-[64px] items-center rounded-[18px] px-5 py-3 text-[15px] font-medium leading-snug ring-1',
                  i === c.flow.length - 1 ? 'bg-electric text-white ring-electric' : 'bg-white text-ink ring-ink/10',
                )}
              >
                {step}
              </span>
              {i < c.flow.length - 1 && (
                <span aria-hidden="true" className="flex items-center text-ink/35 rtl:rotate-180">
                  →
                </span>
              )}
            </li>
          ))}
        </ol>
        <p className="mono-label mt-14 font-medium text-electric">{c.iaLabel}</p>
        <div className="mt-5 grid gap-px overflow-hidden rounded-[28px] bg-ink/15 ring-1 ring-ink/15 sm:grid-cols-2 lg:grid-cols-4">
          {c.ia.map(([title, text]) => (
            <div key={title} className="min-w-0 bg-paper p-6 sm:p-8">
              <h4 className="text-[1.2rem] font-medium leading-snug tracking-[-0.015em] [overflow-wrap:anywhere]">{title}</h4>
              <p className="mt-3 text-[15px] font-medium leading-[1.55] text-ink/65 rtl:leading-[1.85]">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 04 Challenge & Decision merged — challenge points, then the
          key decisions they led to. */}
      <section id={`${id}-challenge`} className="mx-auto max-w-[1440px] scroll-mt-36 px-6 pb-[clamp(72px,9vw,120px)] md:px-14 lg:px-20">
        <SectionHead eyebrow={eb[3]} title={c.decisionsLabel} />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {c.challengePoints.map(([title, text], i) => (
            <CaseReveal key={title} delay={i * 0.08} y={24} className="flex min-h-[200px] min-w-0 flex-col rounded-[24px] bg-[#fdfbf3] p-6 ring-1 ring-ink/5">
              <span dir="ltr" className="mono-label font-medium text-electric">
                {pad(i + 1)}
              </span>
              <h4 className="mt-5 text-[clamp(1.15rem,1.5vw,1.4rem)] font-medium leading-[1.4] tracking-[-0.02em] [overflow-wrap:anywhere] rtl:leading-[1.8]">
                {title}
              </h4>
              <p className="mt-3 text-[14px] font-medium leading-[1.6] text-ink/65 rtl:leading-[1.85]">{text}</p>
            </CaseReveal>
          ))}
        </div>
        <div className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {c.decisions.map(([title, text], i) => (
            <div key={title} className="min-w-0 border-t border-ink/15 py-7">
              <span dir="ltr" className="mono-label font-medium text-electric">
                {pad(i + 1)}
              </span>
              <h4 className="mt-4 text-[1.35rem] font-medium leading-snug tracking-[-0.015em] [overflow-wrap:anywhere]">{title}</h4>
              <p className="mt-2 text-[15px] font-medium leading-[1.55] text-ink/65 rtl:leading-[1.85]">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 05 Solution — screens accordion, system foundation under it. */}
      <section id={`${id}-solution`} className="scroll-mt-36 border-t border-ink/10">
        <div className="mx-auto max-w-[1440px] px-6 py-[clamp(72px,9vw,120px)] md:px-14 lg:px-20">
          <SectionHead eyebrow={eb[4]} title={c.productTitle} intro={c.productIntro} />
          {id === 'idsc-app' ? (
            <IdscSolutionAccordion
              renderVisual={screenVisual}
              items={c.screens.map((screen) => ({
                name: screen.name,
                rows: [
                  [c.purposeLabel, screen.purpose],
                  [c.problemLabel, screen.problem],
                  [c.decisionLabel, screen.decision],
                ] as const,
              }))}
            />
          ) : (
            <SolutionAccordion
              items={c.screens.map((screen, i) => ({
                name: screen.name,
                visual: screenVisual(i),
                rows: [
                  [c.purposeLabel, screen.purpose],
                  [c.problemLabel, screen.problem],
                  [c.decisionLabel, screen.decision],
                ] as const,
              }))}
            />
          )}
          <CaseReveal y={24} className="mt-16">
            <h4 className="text-[clamp(1.4rem,2.2vw,1.9rem)] font-[650] leading-[1.15] tracking-[-0.02em] rtl:leading-[1.5] rtl:tracking-normal">
              {c.systemTitle.join(' ')}
            </h4>
            <p className="mt-3 max-w-[72ch] text-[15px] font-medium leading-[1.6] text-ink/65 rtl:leading-[1.85]">{c.systemIntro}</p>
          </CaseReveal>
          <div className="mt-8 grid gap-px overflow-hidden rounded-[28px] bg-ink/15 ring-1 ring-ink/15 sm:grid-cols-2 lg:grid-cols-3">
            {c.systemItems.map(([title, text], i) => (
              <div key={title} className="min-w-0 bg-paper p-6 sm:p-8">
                <span dir="ltr" className="mono-label font-medium text-electric">
                  {pad(i + 1)}
                </span>
                <h4 className="mt-4 text-[1.25rem] font-medium leading-snug tracking-[-0.015em] [overflow-wrap:anywhere]">{title}</h4>
                <p className="mt-2.5 text-[15px] font-medium leading-[1.55] text-ink/65 rtl:leading-[1.85]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 06 Process — workflow steps on white. */}
      <section id={`${id}-process`} className="scroll-mt-32 border-t border-ink/10 bg-white">
        <div className="mx-auto max-w-[1440px] px-6 py-[clamp(72px,9vw,120px)] md:px-14 lg:px-20">
          <SectionHead eyebrow={eb[5]} title={c.workflowTitle} intro={c.workflowIntro} />
          <ol className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
            {c.workflowItems.map(([tool, text], i) => (
              <CaseReveal as="li" key={tool} delay={(i % 4) * 0.08} y={24} className="min-w-0 border-t border-ink/15 py-7">
                <span dir="ltr" className="mono-label font-medium text-electric">
                  {pad(i + 1)}
                </span>
                <h4 className="mt-4 text-[1.35rem] font-bold leading-snug [overflow-wrap:anywhere]">{tool}</h4>
                <p className="mt-2 text-[15px] font-medium leading-[1.55] text-ink/65 rtl:leading-[1.85]">{text}</p>
              </CaseReveal>
            ))}
          </ol>
          <p className="mt-10 max-w-[72ch] text-[16px] font-medium leading-[1.6] text-ink/70 rtl:leading-[1.9]">{c.workflowNote}</p>
        </div>
      </section>

      {/* Closing — current status, outcomes, more work thumbnails. */}
      <section id={`${id}-closing`} className="scroll-mt-32 bg-ink py-[clamp(72px,9vw,120px)] text-white">
        <CaseReveal y={30} className="mx-auto max-w-[1440px] px-6 md:px-14 lg:px-20">
          <Eyebrow dark>{eb[6]}</Eyebrow>
          <h3 className="mt-5 text-[clamp(2.2rem,5.4vw,5rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.03em] [overflow-wrap:anywhere] rtl:leading-[1.3] rtl:tracking-normal">
            {c.outcomeTitle.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </h3>
          <p className="mt-8 max-w-[60ch] text-[17px] font-medium leading-[1.6] text-white/75 rtl:leading-[1.9]">{c.outcomeIntro}</p>
          <div className="mt-12 grid gap-px overflow-hidden rounded-[28px] bg-white/15 ring-1 ring-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {c.outcomes.map(([title, text]) => (
              <div key={title} className="min-w-0 bg-ink p-6 sm:p-8">
                <h4 className="text-[clamp(1.25rem,1.8vw,1.6rem)] font-medium leading-snug tracking-[-0.02em] text-lime [overflow-wrap:anywhere]">
                  {title}
                </h4>
                <p className="mt-4 text-[15px] font-medium leading-[1.55] text-white/70 rtl:leading-[1.85]">{text}</p>
              </div>
            ))}
          </div>
          <p className="mt-12 max-w-[60ch] text-[clamp(1.25rem,2vw,1.7rem)] font-medium leading-[1.35] tracking-[-0.015em] text-white/90 rtl:leading-[1.7]">
            {c.closing}
          </p>
          <div>
            <a
              href={`mailto:ashrqat.m19@gmail.com?subject=${encodeURIComponent(c.heroName)}%20walkthrough`}
              className="mt-10 inline-flex max-w-full items-center justify-center gap-3 rounded-full bg-lime px-6 py-3.5 text-center text-[15px] font-medium leading-snug text-ink transition-transform hover:-translate-y-0.5 sm:px-7"
            >
              {c.walkthrough}
              <Arrow direction="up-right" />
            </a>
          </div>
          <ClosingThumbs currentId={id} onNavigate={onNavigate} />
        </CaseReveal>
      </section>
    </div>
  )
}

export type { Copy as ProjectCaseCopy }
