import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useLang } from '@/i18n/useLang'
import { PROJECT_ORDER } from '@/content/projects'
import { mailto } from '@/content/links'
import type { ProjectId } from '@/content/types'
import { EASE_EXPO, EASE_QUART } from '@/lib/gsap'
import { setScrollLocked } from '@/lib/scroll'
import { cn, pad } from '@/lib/cn'
import Arrow from '@/components/ui/Arrow'
import ArrowSwap from '@/components/ui/ArrowSwap'
import Cta from '@/components/ui/Cta'
import Magnetic from '@/components/ui/Magnetic'
import PlaceholderTag from '@/components/ui/PlaceholderTag'
import ProjectVisual from './ProjectVisual'
import { PROJECT_LAYOUT } from './projectLayout'
import MedarCaseStudy from './MedarCaseStudy'
import KarzounCaseStudy from './KarzounCaseStudy'
import Contact from '@/components/sections/Contact'
import SiteFooter from '@/components/sections/SiteFooter'

function CaseStudyPanel({
  id,
  onClose,
  onNavigate,
}: {
  id: ProjectId
  onClose: () => void
  onNavigate: (id: ProjectId) => void
}) {
  const { t } = useLang()
  const project = t.work.projects[id]
  const index = PROJECT_ORDER.indexOf(id)
  const nextIndex = (index + 1) % PROJECT_ORDER.length
  const nextId = PROJECT_ORDER[nextIndex]
  const scroller = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    setScrollLocked(true)
    closeRef.current?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      setScrollLocked(false)
      previous?.focus?.({ preventScroll: true })
    }
  }, [onClose])

  useEffect(() => {
    scroller.current?.scrollTo({ top: 0 })
  }, [id])

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-title"
      className="fixed inset-0 z-[60]"
      exit={{ opacity: 1, transition: { duration: 1 } }}
    >
      {/* Electric-blue wipe leads the page transition. */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 bg-electric"
        initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        exit={{ clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: 0.65, ease: EASE_QUART, delay: 0.3 } }}
        transition={{ duration: 0.65, ease: EASE_QUART }}
      />
      <motion.div
        ref={scroller}
        data-lenis-prevent
        className="absolute inset-0 overflow-y-auto overscroll-contain bg-paper text-ink"
        initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 0.8, ease: EASE_QUART, delay: 0.2 } }}
        exit={{ clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: 0.6, ease: EASE_QUART } }}
      >
        <div className="sticky top-0 z-30 flex items-center justify-between gap-4 bg-paper/85 px-4 py-3 backdrop-blur-md md:px-8 md:py-4">
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="mono-label inline-flex min-h-11 items-center gap-2.5 rounded-full border border-ink/20 px-4 transition-colors duration-300 hover:bg-ink hover:text-white"
          >
            <Arrow className="rotate-180" />
            {t.caseStudy.back}
          </button>
          <span dir="ltr" className="mono-label text-ink/50">
            {pad(index + 1)} / {pad(PROJECT_ORDER.length)}
          </span>
          <button
            type="button"
            onClick={() => onNavigate(nextId)}
            className="group mono-label hidden min-h-11 items-center gap-2.5 sm:inline-flex"
          >
            {t.caseStudy.next}
            <ArrowSwap />
          </button>
        </div>

        <motion.article
          key={id}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE_EXPO, delay: 0.35 }}
        >
          {id === 'medar' ? (
            <MedarCaseStudy onClose={onClose} onNavigate={onNavigate} />
          ) : id === 'karzoun' ? (
            <KarzounCaseStudy onClose={onClose} onNavigate={onNavigate} />
          ) : (
            <>
              <header className="mx-auto max-w-[1680px] px-5 pt-10 md:px-10 md:pt-16">
            <p className="mono-label text-ink/50">{project.category}</p>
            <h2
              id="case-title"
              className="mt-4 text-[clamp(3.2rem,11vw,12rem)] font-[800] uppercase leading-[0.84] tracking-[-0.03em] rtl:font-bold rtl:leading-[1.2]"
            >
              {project.name}
            </h2>
            <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-12">
              <p className="text-[clamp(1.3rem,2.2vw,2.2rem)] font-medium leading-[1.25] tracking-[-0.01em] md:col-span-7 rtl:leading-[1.65]">
                {project.description}
              </p>
              <dl className="mono-label grid content-start gap-6 md:col-span-4 md:col-start-9">
                <div>
                  <dt className="text-ink/45">{t.caseStudy.role}</dt>
                  <dd className="mt-2 text-ink">{project.role}</dd>
                </div>
                {project.sectors && (
                  <div>
                    <dt className="text-ink/45">{t.caseStudy.sectors}</dt>
                    <dd className="mt-2 text-ink">{project.sectors.join(' | ')}</dd>
                  </div>
                )}
              </dl>
            </div>
          </header>

          <div className="mx-auto mt-12 max-w-[1680px] px-3 md:mt-16 md:px-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] sm:aspect-[16/10] md:rounded-[36px]">
              <ProjectVisual id={id} sectors={project.sectors} />
              <PlaceholderTag tone={PROJECT_LAYOUT[id].tone} className="absolute start-4 top-4 md:start-6 md:top-6">
                {t.work.placeholder}
              </PlaceholderTag>
            </div>
          </div>

          <section aria-labelledby="case-scope" className="mx-auto grid max-w-[1680px] gap-8 px-5 py-16 md:grid-cols-12 md:px-10 md:py-24">
            <h3 id="case-scope" className="mono-label text-ink/50 md:col-span-3">
              {t.caseStudy.scope}
            </h3>
            <ul className="grid border-t border-ink/15 sm:grid-cols-2 sm:gap-x-8 md:col-span-9">
              {project.highlights.map((highlight, i) => (
                <li
                  key={highlight}
                  className="flex items-baseline gap-4 border-b border-ink/15 py-5 text-[clamp(1.2rem,2vw,1.9rem)] font-semibold tracking-[-0.01em]"
                >
                  <span dir="ltr" className="mono-label text-electric">
                    {pad(i + 1)}
                  </span>
                  {highlight}
                </li>
              ))}
            </ul>
          </section>

          <section className="mx-auto max-w-[1680px] px-5 md:px-10">
            <div className="grid gap-8 rounded-[28px] border border-dashed border-ink/30 p-7 md:grid-cols-12 md:items-end md:p-12">
              <div className="md:col-span-8">
                <p className="mono-label inline-flex items-center gap-2 text-ink/60">
                  <span aria-hidden="true" className="size-2 rounded-full bg-acid ring-1 ring-ink/20" />
                  {t.caseStudy.status}
                </p>
                <p className="mt-5 text-[clamp(1.8rem,3.4vw,3.4rem)] font-[750] uppercase leading-[0.95] tracking-[-0.02em] rtl:font-bold rtl:leading-[1.4]">
                  {t.caseStudy.statusTitle}
                </p>
                <p className="mt-4 max-w-[52ch] text-[16px] leading-[1.6] text-ink/65 rtl:leading-[1.85]">{t.caseStudy.statusText}</p>
              </div>
              <div className="md:col-span-4 md:flex md:justify-end">
                <Magnetic>
                  <Cta href={mailto(`${t.caseStudy.requestSubject} — ${project.name}`)} variant="dark" size="lg">
                    {t.caseStudy.request}
                  </Cta>
                </Magnetic>
              </div>
            </div>
          </section>

          <button
            type="button"
            onClick={() => onNavigate(nextId)}
            className="group mt-16 block w-full bg-ink px-5 py-16 text-start text-white md:mt-24 md:px-10 md:py-24"
          >
            <span className="mx-auto flex max-w-[1680px] flex-col gap-5">
              <span className="mono-label text-white/50">
                {t.caseStudy.next} — <span dir="ltr">{pad(nextIndex + 1)}</span>
              </span>
              <span className="flex items-center justify-between gap-6">
                <span
                  className={cn(
                    'text-[clamp(2.6rem,8vw,9rem)] font-[800] uppercase leading-[0.86] tracking-[-0.025em] transition-transform duration-700 ease-expo group-hover:translate-x-4',
                    'rtl:font-bold rtl:leading-[1.25] rtl:group-hover:-translate-x-4',
                  )}
                >
                  {t.work.projects[nextId].name}
                </span>
                <span className="grid size-16 shrink-0 place-items-center rounded-full bg-acid text-[26px] text-white md:size-24 md:text-[36px]">
                  <ArrowSwap />
                </span>
              </span>
            </span>
          </button>
            </>
          )}
        </motion.article>

        {/* Same Contact + footer as the home page, on every case study. */}
        <Contact embedded />
        <SiteFooter onBackToTop={() => scroller.current?.scrollTo({ top: 0, behavior: 'smooth' })} />
      </motion.div>
    </motion.div>
  )
}

/** Case studies open as a full-screen "page" with a blue wipe transition. */
export default function CaseStudy({
  id,
  onClose,
  onNavigate,
}: {
  id: ProjectId | null
  onClose: () => void
  onNavigate: (id: ProjectId) => void
}) {
  return <AnimatePresence>{id && <CaseStudyPanel key="case-study" id={id} onClose={onClose} onNavigate={onNavigate} />}</AnimatePresence>
}
