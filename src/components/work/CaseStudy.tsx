import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useLang } from '@/i18n/useLang'
import { PROJECT_ORDER, isComingSoon, isReviewFlag } from '@/content/projects'
import type { ProjectId } from '@/content/types'
import { EASE_EXPO, EASE_QUART } from '@/lib/gsap'
import { setScrollLocked } from '@/lib/scroll'
import { cn, pad } from '@/lib/cn'
import Arrow from '@/components/ui/Arrow'
import ArrowSwap from '@/components/ui/ArrowSwap'
import LangToggle from '@/components/nav/LangToggle'
import MedarCaseStudy from './MedarCaseStudy'
import KarzounCaseStudy from './KarzounCaseStudy'
import ProjectCaseStudy from './ProjectCaseStudy'
import { CTP_CONTENT, EASYPREP_CONTENT, IDSC_CONTENT, NOTO_CONTENT, VLT_CONTENT } from './projectCaseContent'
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
  const index = PROJECT_ORDER.indexOf(id)
  const review = isReviewFlag()
  const comingSoon = isComingSoon(id) && !review
  // Next-case navigation skips coming-soon studies for normal visitors.
  let nextIndex = (index + 1) % PROJECT_ORDER.length
  while (!review && isComingSoon(PROJECT_ORDER[nextIndex])) {
    nextIndex = (nextIndex + 1) % PROJECT_ORDER.length
  }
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
        <div className="sticky top-0 z-30 flex items-center justify-between gap-4 bg-paper/85 px-6 py-3 backdrop-blur-md md:px-14 md:py-4 lg:px-20">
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
          <div className="flex items-center gap-4 sm:gap-6">
            {/* Language stays switchable while reading the case study —
                the home nav toggle sits under this dialog. */}
            <LangToggle className="[&_button]:px-1.5 [&_button]:py-2" />
            <button
              type="button"
              onClick={() => onNavigate(nextId)}
              className="group mono-label hidden min-h-11 items-center gap-2.5 sm:inline-flex"
            >
              {t.caseStudy.next}
              <ArrowSwap />
            </button>
          </div>
        </div>

        <motion.article
          key={id}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE_EXPO, delay: 0.35 }}
        >
          {comingSoon ? (
            <div className="mx-auto flex min-h-[70vh] max-w-[1440px] flex-col items-start justify-center px-6 py-24 md:px-14 lg:px-20">
              <span className="mono-label rounded-full bg-lime px-3.5 py-2 font-medium text-ink">
                {t.work.comingSoon}
              </span>
              <h2 id="case-title" className="mt-8 text-[clamp(2.6rem,7vw,6rem)] font-[850] uppercase leading-[0.9] tracking-[-0.04em] rtl:leading-[1.25]">
                {t.work.projects[id].name}
                <span className="text-electric">.</span>
              </h2>
              <p className="mt-6 max-w-[52ch] text-[17px] font-medium leading-[1.6] text-ink/65 rtl:leading-[1.9]">
                {t.work.comingSoonNote}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-10 inline-flex min-h-11 items-center gap-2.5 rounded-full bg-ink px-6 text-[15px] font-medium text-white transition-transform hover:-translate-y-0.5"
              >
                <Arrow className="rotate-180 rtl:rotate-0" />
                {t.caseStudy.back}
              </button>
            </div>
          ) : id === 'medar' ? (
            <MedarCaseStudy onClose={onClose} onNavigate={onNavigate} />
          ) : id === 'karzoun' ? (
            <KarzounCaseStudy onClose={onClose} onNavigate={onNavigate} />
          ) : (
            <ProjectCaseStudy
              id={id}
              content={
                id === 'noto'
                  ? NOTO_CONTENT
                  : id === 'easyprep'
                    ? EASYPREP_CONTENT
                    : id === 'climate-transformation-partners'
                      ? CTP_CONTENT
                      : id === 'idsc-app'
                        ? IDSC_CONTENT
                        : VLT_CONTENT
              }
              onClose={onClose}
              onNavigate={onNavigate}
            />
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
