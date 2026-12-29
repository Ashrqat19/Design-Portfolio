import { useLang } from '@/i18n/useLang'
import { PROJECT_ORDER } from '@/content/projects'
import type { ProjectId } from '@/content/types'
import { cn, pad } from '@/lib/cn'
import Arrow from '@/components/ui/Arrow'
import ArrowSwap from '@/components/ui/ArrowSwap'
import CaseReveal from './CaseReveal'
import ProjectVisual from './ProjectVisual'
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

/* Shared case-study template — the exact MEDAR / Karzoun rhythm
   (paper hero, hairline meta strip, sticky section nav, numbered
   sections alternating paper/white, dark challenge panel with story
   cards, ink closing with prev/back/next) applied to every other
   project so all case studies read as one system. Content is
   per-project and honest: CV facts and Ashrqat's own words only,
   real covers where they exist, labelled placeholders elsewhere,
   no invented metrics. */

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

function Eyebrow({ children, dark }: { children: string; dark?: boolean }) {
  return (
    <p className={cn('mono-label flex items-center gap-2.5 font-medium', dark ? 'text-white/60' : 'text-ink/55')}>
      <span aria-hidden="true" className="size-[7px] shrink-0 rounded-full bg-electric" />
      <span className="min-w-0">{children}</span>
    </p>
  )
}

function SectionHead({
  eyebrow,
  title,
  intro,
  dark,
}: {
  eyebrow: string
  title: string | readonly string[]
  intro: string
  dark?: boolean
}) {
  const lines = Array.isArray(title) ? title : [title]
  return (
    <CaseReveal y={26}>
    <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(260px,0.65fr)] lg:gap-10">
      <div className="min-w-0">
        <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
        <h3 className="mt-5 text-[clamp(2rem,4.2vw,3.5rem)] font-extrabold uppercase leading-[1.02] tracking-[-0.03em] [overflow-wrap:anywhere] rtl:leading-[1.25]">
          {lines.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </h3>
      </div>
      <p className={cn('max-w-[52ch] text-[16px] font-medium leading-[1.55] rtl:leading-[1.85]', dark ? 'text-white/65' : 'text-ink/60')}>
        {intro}
      </p>
    </div>
    </CaseReveal>
  )
}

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

export default function ProjectCaseStudy({
  id,
  content,
  onClose,
  onNavigate,
}: {
  id: ProjectId
  content: { en: Copy; ar: Copy }
  onClose: () => void
  onNavigate: (id: ProjectId) => void
}) {
  const { lang, t } = useLang()
  const c = content[lang]
  const caseImages = CASE_IMAGES[id]
  const index = PROJECT_ORDER.indexOf(id)
  const prevId = PROJECT_ORDER[(index - 1 + PROJECT_ORDER.length) % PROJECT_ORDER.length]
  const nextId = PROJECT_ORDER[(index + 1) % PROJECT_ORDER.length]
  const jump = (sectionId: string) =>
    document.getElementById(`${id}-${sectionId}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <div className="overflow-x-clip bg-paper font-medium text-ink">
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

        <CaseReveal className="mt-12 md:mt-14">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] ring-1 ring-ink/10">
            <ProjectVisual id={id} />
          </div>
          <figcaption className="mono-label mt-4 font-medium leading-relaxed text-ink/45">{c.heroCaption}</figcaption>
        </CaseReveal>
      </header>

      <nav
        aria-label={`${c.heroName} sections`}
        className="sticky top-[68px] z-20 mt-14 border-y border-ink/10 bg-paper/90 backdrop-blur-md md:top-[76px]"
      >
        <div className="scrollbar-none mx-auto flex max-w-[1440px] gap-1 overflow-x-auto px-6 py-2.5 md:px-14 lg:px-20">
          {c.nav.map(([sectionId, label]) => (
            <button
              key={sectionId}
              type="button"
              onClick={() => jump(sectionId)}
              className="mono-label min-h-10 shrink-0 rounded-full px-4 font-medium text-ink/60 transition-colors hover:bg-ink hover:text-white"
            >
              {label}
            </button>
          ))}
        </div>
      </nav>

      <section id={`${id}-overview`} className="mx-auto max-w-[1440px] scroll-mt-36 px-6 py-[clamp(72px,9vw,120px)] md:px-14 lg:px-20">
        <SectionHead eyebrow={c.overviewEyebrow} title={c.overviewTitle} intro={c.overviewIntro} />
        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-24">
          <div className="min-w-0 space-y-6">
            <p className="text-[clamp(1.05rem,1.35vw,1.2rem)] font-medium leading-[1.55] rtl:leading-[1.9]">{c.overviewBody1}</p>
            <p className="text-[clamp(1.05rem,1.35vw,1.2rem)] font-medium leading-[1.55] text-ink/60 rtl:leading-[1.9]">{c.overviewBody2}</p>
          </div>
          <div className="min-w-0">
            <p className="mono-label font-medium text-electric">{c.respLabel}</p>
            <ul className="mt-5 border-t border-ink/15">
              {c.responsibilities.map((r, i) => (
                <li key={r} className="flex min-w-0 items-baseline gap-4 border-b border-ink/15 py-3.5">
                  <span dir="ltr" className="mono-label shrink-0 font-medium text-electric">
                    {pad(i + 1)}
                  </span>
                  <span className="min-w-0 text-[15.5px] font-medium leading-snug rtl:leading-[1.8]">{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id={`${id}-challenge`} className="mx-2 scroll-mt-32 rounded-[clamp(28px,4vw,48px)] bg-ink py-[clamp(72px,9vw,120px)] text-white md:mx-6">
        <div className="mx-auto max-w-[1440px] px-6 md:px-14 lg:px-20">
          <SectionHead eyebrow={c.challengeEyebrow} title={c.challengeTitle} intro={c.challengeIntro} dark />
          <div className="mt-14 grid gap-4 lg:grid-cols-3">
            {c.story.map((card, i) => (
              <CaseReveal
                key={card.num}
                delay={i * 0.08}
                className={cn('flex min-h-[400px] min-w-0 flex-col rounded-[36px] p-7 sm:p-8 lg:min-h-[500px]', STORY_CLS[i].cls)}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <span dir="ltr" className="text-[clamp(3rem,4.4vw,4.25rem)] font-[650] leading-[1] tracking-[-0.045em]">
                    {card.metric}
                  </span>
                  <span className={cn('mono-label mt-2 max-w-full rounded-full px-3.5 py-2 text-center font-medium leading-snug', STORY_CLS[i].badgeCls)}>
                    {card.badge}
                  </span>
                </div>
                <div className="mt-auto pt-16 lg:pt-24">
                  <p dir="ltr" className={cn('mono-label text-start font-medium', STORY_CLS[i].numCls)}>
                    {card.num}
                  </p>
                  <h4 className="mt-3.5 flex min-h-[2.2em] items-end text-[clamp(1.2rem,1.7vw,1.55rem)] font-bold uppercase leading-[1.14] tracking-[-0.018em] [overflow-wrap:anywhere] rtl:leading-[1.4]">
                    {card.title}
                  </h4>
                  <p className={cn('mt-3.5 text-[15px] font-medium leading-[1.55] rtl:leading-[1.85]', STORY_CLS[i].textCls)}>{card.text}</p>
                </div>
              </CaseReveal>
            ))}
          </div>
          <div className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {c.challengePoints.map(([title, text], i) => (
              <div key={title} className="min-w-0 border-t border-white/15 py-7">
                <span dir="ltr" className="mono-label font-medium text-lime">
                  {pad(i + 1)}
                </span>
                <h4 className="mt-4 text-[1.35rem] font-medium leading-snug tracking-[-0.015em] [overflow-wrap:anywhere]">{title}</h4>
                <p className="mt-2 text-[15px] font-medium leading-[1.55] text-white/65 rtl:leading-[1.85]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id={`${id}-strategy`} className="mx-auto max-w-[1440px] scroll-mt-36 px-6 py-[clamp(72px,9vw,120px)] md:px-14 lg:px-20">
        <SectionHead eyebrow={c.strategyEyebrow} title={c.strategyTitle} intro={c.strategyIntro} />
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
        <p className="mono-label mt-14 font-medium text-electric">{c.decisionsLabel}</p>
        <div className="mt-5 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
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

      <section id={`${id}-product`} className="scroll-mt-32 border-t border-ink/10 bg-white py-[clamp(72px,9vw,120px)]">
        <div className="mx-auto max-w-[1440px] px-6 md:px-14 lg:px-20">
          <SectionHead eyebrow={c.productEyebrow} title={c.productTitle} intro={c.productIntro} />
          <div className="mt-16 space-y-20 md:space-y-24">
            {c.screens.map((screen, i) => (
              <div key={screen.name} className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(300px,0.8fr)] lg:gap-16">
                <CaseReveal className={cn('min-w-0', i % 2 === 1 && 'lg:order-2')}>
                  {caseImages?.screens[i] ? (
                    caseImages.phone ? (
                      /* Phone frame at the screenshot's own 375/812 ratio:
                         the screen fills it edge to edge (no crop, no zoom),
                         and the frame's larger corner radius clips the black
                         corners baked into the capture. */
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
                  )}
                </CaseReveal>
                <div className={cn('min-w-0', i % 2 === 1 && 'lg:order-1')}>
                  <span dir="ltr" className="mono-label font-medium text-electric">
                    {pad(i + 1)}
                  </span>
                  <h4 className="mt-4 text-[clamp(1.6rem,2.6vw,2.4rem)] font-medium leading-[1.12] tracking-[-0.02em] [overflow-wrap:anywhere] rtl:leading-[1.4]">
                    {screen.name}
                  </h4>
                  <dl className="mt-7 space-y-5">
                    {[
                      [c.purposeLabel, screen.purpose],
                      [c.problemLabel, screen.problem],
                      [c.decisionLabel, screen.decision],
                    ].map(([label, text]) => (
                      <div key={label} className="min-w-0 border-t border-ink/12 pt-4">
                        <dt className="mono-label font-medium text-ink/50">{label}</dt>
                        <dd className="mt-2 text-[15.5px] font-medium leading-[1.55] text-ink/75 rtl:leading-[1.85]">{text}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id={`${id}-system`} className="mx-auto max-w-[1440px] scroll-mt-36 px-6 py-[clamp(72px,9vw,120px)] md:px-14 lg:px-20">
        <SectionHead eyebrow={c.systemEyebrow} title={c.systemTitle} intro={c.systemIntro} />
        <div className="mt-14 grid gap-px overflow-hidden rounded-[28px] bg-ink/15 ring-1 ring-ink/15 sm:grid-cols-2 lg:grid-cols-3">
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
      </section>

      <section id={`${id}-workflow`} className="scroll-mt-32 border-t border-ink/10 bg-white py-[clamp(72px,9vw,120px)]">
        <div className="mx-auto max-w-[1440px] px-6 md:px-14 lg:px-20">
          <SectionHead eyebrow={c.workflowEyebrow} title={c.workflowTitle} intro={c.workflowIntro} />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.workflowItems.map(([tool, text], i) => (
              <CaseReveal
                key={tool}
                delay={i * 0.07}
                className={cn(
                  'flex min-h-[260px] min-w-0 flex-col rounded-[28px] p-6 sm:p-7',
                  i === 0 && 'bg-[#5d3fd3] text-white',
                  i === 1 && 'bg-lime text-ink',
                  i === 2 && 'bg-[#17171c] text-white ring-1 ring-ink/15',
                  i === 3 && 'bg-paper text-ink ring-1 ring-ink/12',
                )}
              >
                <span dir="ltr" className={cn('mono-label font-medium', i === 1 || i === 3 ? 'text-electric' : 'text-lime')}>
                  {pad(i + 1)}
                </span>
                <h4 dir="ltr" className="mt-auto pt-14 text-start text-[1.5rem] font-medium leading-tight tracking-[-0.02em]">
                  {tool}
                </h4>
                <p className={cn('mt-2.5 text-[15px] font-medium leading-[1.55] rtl:leading-[1.85]', i === 0 || i === 2 ? 'text-white/80' : 'text-ink/70')}>
                  {text}
                </p>
              </CaseReveal>
            ))}
          </div>
          <p className="mt-10 max-w-[72ch] text-[16px] font-medium leading-[1.6] text-ink/70 rtl:leading-[1.9]">{c.workflowNote}</p>
        </div>
      </section>

      <section id={`${id}-outcome`} className="mx-auto max-w-[1440px] scroll-mt-36 px-6 py-[clamp(72px,9vw,120px)] md:px-14 lg:px-20">
        <SectionHead eyebrow={c.outcomeEyebrow} title={c.outcomeTitle} intro={c.outcomeIntro} />
        <div className="mt-14 grid gap-px overflow-hidden rounded-[28px] bg-ink/15 ring-1 ring-ink/15 sm:grid-cols-2 lg:grid-cols-4">
          {c.outcomes.map(([title, text]) => (
            <div key={title} className="min-w-0 bg-paper p-6 sm:p-8">
              <h4 className="text-[clamp(1.25rem,1.8vw,1.6rem)] font-medium leading-snug tracking-[-0.02em] text-electric [overflow-wrap:anywhere]">
                {title}
              </h4>
              <p className="mt-4 text-[15px] font-medium leading-[1.55] text-ink/70 rtl:leading-[1.85]">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ink py-[clamp(72px,9vw,120px)] text-white">
        <div className="mx-auto max-w-[1440px] px-6 md:px-14 lg:px-20">
          <SectionHead eyebrow={c.showcaseEyebrow} title={c.showcaseTitle} intro={c.closing} dark />
          <div className="mt-14 grid gap-4 lg:grid-cols-2">
            <CaseReveal className="min-w-0">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] ring-1 ring-white/15">
                <ProjectVisual id={id} />
              </div>
            </CaseReveal>
            <CaseReveal delay={0.08} className="min-w-0">
              {caseImages ? (
                <div className="relative aspect-[16/10] overflow-hidden rounded-[28px] ring-1 ring-white/15">
                  <img
                    src={caseImages.showcase}
                    alt=""
                    loading="lazy"
                    className={cn(
                      'absolute inset-0 h-full w-full',
                      caseImages.fit === 'contain' ? 'bg-white object-contain' : 'object-cover',
                    )}
                  />
                </div>
              ) : (
                <ScreenPlaceholder label={c.screenPlaceholder} note={c.screenNote} slug={id} dark />
              )}
            </CaseReveal>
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

          <nav aria-label="Case study navigation" className="mt-20 grid gap-4 border-t border-white/15 pt-10 sm:grid-cols-3">
            <button
              type="button"
              onClick={() => onNavigate(prevId)}
              className="group flex min-w-0 flex-col items-start rounded-[20px] border border-white/15 p-6 text-start transition-colors hover:border-lime"
            >
              <span className="mono-label font-medium text-white/50">{c.prevLabel}</span>
              <span className="mt-3 inline-flex items-center gap-3 text-2xl font-bold tracking-[-0.02em] group-hover:text-lime">
                <Arrow className="rotate-180 rtl:rotate-0" />
                {t.work.projects[prevId].name}
              </span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex min-w-0 flex-col items-center justify-center rounded-[20px] bg-white/10 p-6 text-center transition-colors hover:bg-white hover:text-ink"
            >
              <span className="mono-label font-medium">{c.backLabel}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate(nextId)}
              className="group flex min-w-0 flex-col items-end rounded-[20px] border border-white/15 p-6 text-end transition-colors hover:border-lime"
            >
              <span className="mono-label font-medium text-white/50">{c.nextLabel}</span>
              <span className="mt-3 inline-flex items-center gap-3 text-2xl font-bold tracking-[-0.02em] group-hover:text-lime">
                {t.work.projects[nextId].name}
                <ArrowSwap />
              </span>
            </button>
          </nav>
        </div>
      </section>
    </div>
  )
}

export type { Copy as ProjectCaseCopy }
