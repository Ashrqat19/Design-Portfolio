import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useLang } from '@/i18n/useLang'
import { PROJECT_ORDER, isComingSoon } from '@/content/projects'
import type { ProjectId } from '@/content/types'
import { cn, pad } from '@/lib/cn'
import ArrowSwap from '@/components/ui/ArrowSwap'
import CaseReveal from './CaseReveal'
import ProjectVisual from './ProjectVisual'

/* Shared MEDAR case-study structure (applied to every other study at
   Ashrqat's direction, 2026-12-31: «طبق اتراكشر مدار ع كل الكيس
   استديز»): the live MEDAR rhythm — title-dominant section heads with
   a short explanation beside them, a sticky section nav that appears
   only after the Overview, a Solution accordion, and a dark Closing
   with current status + open-project thumbnails. MEDAR itself keeps
   its own copy of these pieces; content stays per-project and honest,
   this file only carries structure. */

export function Eyebrow({ children, dark }: { children: string; dark?: boolean }) {
  return (
    <p className={cn('mono-label flex items-center gap-2.5 font-medium', dark ? 'text-white/60' : 'text-ink/55')}>
      <span aria-hidden="true" className="size-[7px] shrink-0 rounded-full bg-electric" />
      <span className="min-w-0">{children}</span>
    </p>
  )
}

export function SectionHead({
  eyebrow,
  title,
  intro,
  dark,
  oneLine,
}: {
  eyebrow: string
  title: string | readonly string[]
  intro?: string
  dark?: boolean
  oneLine?: boolean
}) {
  const lines = Array.isArray(title) ? title : [title]
  return (
    <CaseReveal y={26}>
      <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(240px,0.5fr)] lg:gap-10">
        <div className="min-w-0">
          <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
          <h3
            className={cn(
              'mt-5 text-[clamp(2.05rem,4.35vw,3.65rem)] font-[850] uppercase leading-[0.94] tracking-[-0.025em] [overflow-wrap:anywhere] rtl:leading-[1.25] rtl:tracking-normal',
              oneLine && 'lg:whitespace-nowrap',
            )}
          >
            {lines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </h3>
        </div>
        {intro ? (
          <p
            className={cn(
              'max-w-[42ch] self-end text-[14px] font-medium leading-[1.55] rtl:leading-[1.8] lg:pb-[0.35em]',
              dark ? 'text-white/65' : 'text-ink/60',
            )}
          >
            {intro}
          </p>
        ) : null}
      </div>
    </CaseReveal>
  )
}

/* MEDAR section eyebrows, numbered in structure order. Labels only —
   every title/intro beside them stays the project's own copy. */
export const STRUCTURE_EYEBROWS = {
  en: [
    '01 · Overview',
    '02 · The problem',
    '03 · Product thinking',
    '04 · The challenge & decision',
    '05 · The solution',
    '06 · The process',
    '07 · Current status',
  ],
  ar: [
    '01 · نظرة عامة',
    '02 · المشكلة',
    '03 · التفكير في المنتج',
    '04 · التحدي والقرار',
    '05 · الحل',
    '06 · العملية',
    '07 · الحالة الحالية',
  ],
} as const

export const STRUCTURE_NAV = {
  en: ['Overview', 'Problem', 'Thinking', 'Challenge', 'Solution', 'Process'],
  ar: ['نظرة عامة', 'المشكلة', 'التفكير', 'التحدي', 'الحل', 'العملية'],
} as const

export const MORE_WORK_LABEL = { en: 'More work', ar: 'أعمال أخرى' } as const

/* Sticky section nav that arrives only once the Overview (+ hero
   visual) is scrolled past, sticks from there, and leaves again on
   the way back up — the live MEDAR behaviour. Place it in the flow
   right after the Overview block. */
export function DelayedSectionNav({
  items,
  label,
}: {
  items: readonly (readonly [string, string])[]
  label: string
}) {
  const navRef = useRef<HTMLElement>(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = navRef.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setShown(entry.isIntersecting), {
      threshold: 0.1,
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  const jump = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  return (
    <nav
      ref={navRef}
      aria-label={label}
      aria-hidden={!shown}
      className={cn(
        'sticky top-[68px] z-20 border-y border-ink/10 bg-paper/90 backdrop-blur-md transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none md:top-[76px]',
        !shown && 'pointer-events-none translate-y-3 opacity-0',
      )}
    >
      <div className="scrollbar-none mx-auto flex max-w-[1440px] gap-1 overflow-x-auto px-6 py-2.5 md:px-14 lg:px-20">
        {items.map(([id, text]) => (
          <button
            key={id}
            type="button"
            tabIndex={shown ? undefined : -1}
            onClick={() => jump(id)}
            className="mono-label min-h-10 shrink-0 rounded-full px-4 font-medium text-ink/60 transition-colors hover:bg-ink hover:text-white"
          >
            {text}
          </button>
        ))}
      </div>
    </nav>
  )
}

export interface AccordionItem {
  name: string
  visual: ReactNode
  rows: readonly (readonly [string, string])[]
}

/* Solution accordion, MEDAR-style: compact title rows so every title
   stays reachable whichever item is open; the open panel carries the
   visual beside its purpose/problem/decision rows. */
export function SolutionAccordion({ items }: { items: readonly AccordionItem[] }) {
  const [open, setOpen] = useState(0)
  return (
    <div className="mt-12 border-t border-ink/15">
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.name} className="border-b border-ink/15">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="flex w-full items-center gap-4 py-4 text-start sm:gap-6 sm:py-5"
            >
              <span dir="ltr" className="mono-label shrink-0 font-medium text-electric">
                {pad(i + 1)}
              </span>
              <span
                className={cn(
                  'min-w-0 flex-1 text-[clamp(1.15rem,2vw,1.6rem)] font-medium leading-tight tracking-[-0.02em] [overflow-wrap:anywhere] rtl:leading-[1.5]',
                  isOpen ? 'text-ink' : 'text-ink/55',
                )}
              >
                {item.name}
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  'grid size-9 shrink-0 place-items-center rounded-full text-[18px] leading-none transition-colors',
                  isOpen ? 'bg-electric text-white' : 'bg-ink/5 text-ink/60',
                )}
              >
                {isOpen ? '−' : '+'}
              </span>
            </button>
            {isOpen && (
              <div className="grid items-start gap-8 pb-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(300px,0.8fr)] lg:gap-16">
                <div className="min-w-0">{item.visual}</div>
                <dl className="min-w-0 space-y-5">
                  {item.rows.map(([label, text]) => (
                    <div key={label} className="min-w-0 border-t border-ink/12 pt-4">
                      <dt className="mono-label font-medium text-ink/50">{label}</dt>
                      <dd className="mt-2 text-[15.5px] font-medium leading-[1.55] text-ink/75 rtl:leading-[1.85]">
                        {text}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

/* Closing thumbnails: the open case studies in Work order, excluding
   the project itself (Ashrqat, 2026-12-31 — a page never thumbnails
   itself). Coming-soon studies do not appear. Two balanced columns at
   every width above mobile, exactly like MEDAR's own More work grid —
   with only two other open studies, a third column made these
   thumbnails smaller here than on MEDAR (Ashrqat, 2026-12-31:
   «ليه حجمهم مختلف ف كل صفحة»). */
export function ClosingThumbs({
  currentId,
  onNavigate,
}: {
  currentId: ProjectId
  onNavigate: (id: ProjectId) => void
}) {
  const { lang, t } = useLang()
  const ids = PROJECT_ORDER.filter((id) => !isComingSoon(id) && id !== currentId)
  if (ids.length === 0) return null
  return (
    <>
      <p className="mono-label mt-14 font-medium text-white/60">{MORE_WORK_LABEL[lang]}</p>
      <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-8 min-[560px]:grid-cols-2">
        {ids.map((id, i) => {
          const project = t.work.projects[id]
          return (
            <li key={id}>
              <CaseReveal delay={(i % 5) * 0.07} y={24}>
                <a
                  href={`/work/${id}`}
                  aria-label={`${project.name} — ${t.work.viewCase}`}
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate(id)
                  }}
                  className="group block rounded-[20px] focus-visible:outline-offset-[6px]"
                >
                  <span className="relative block aspect-[4/3] overflow-hidden rounded-[20px] ring-1 ring-white/10">
                    <span className="absolute inset-0 transition-transform duration-[1400ms] ease-expo group-hover:scale-[1.045] motion-reduce:transition-none">
                      <ProjectVisual id={id} sectors={project.sectors} />
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent opacity-0 transition-opacity duration-700 ease-expo group-hover:opacity-100"
                    />
                  </span>
                  <span className="mt-4 flex items-start justify-between gap-3">
                    <span>
                      <span className="block text-[20px] font-bold leading-tight">
                        {project.cardName ?? project.name}
                      </span>
                      <span className="mt-1.5 block text-[14px] font-medium leading-snug text-white/60">
                        {project.category}
                      </span>
                      <span className="mono-label mt-2 block text-white/55">{project.role}</span>
                    </span>
                    <ArrowSwap className="mt-1 shrink-0 text-white/50 transition-colors group-hover:text-lime" />
                  </span>
                </a>
              </CaseReveal>
            </li>
          )
        })}
      </ul>
    </>
  )
}
