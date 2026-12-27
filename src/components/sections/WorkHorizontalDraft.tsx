import { useEffect, useRef } from 'react'
import { PROJECT_ORDER } from '@/content/projects'
import type { ProjectId } from '@/content/types'
import { useLang } from '@/i18n/useLang'
import useMediaQuery from '@/hooks/useMediaQuery'
import ProjectCard from '@/components/work/ProjectCard'

/**
 * DRAFT (2026-12-27, awaiting Ashrqat's verdict — only rendered with
 * ?draft=work-horizontal): the Work cards exactly as they are, in one
 * horizontal row pinned with position: sticky. Vertical scroll drives the
 * row sideways 1:1 with scroll progress — linear, no spring, no stagger,
 * no scale/opacity/parallax — with a progress line under the row filling
 * at the same rate. Pin distance equals the row's travel distance, so the
 * row moves one pixel per pixel scrolled.
 */
export default function WorkHorizontalDraft({ onOpen }: { onOpen: (id: ProjectId) => void }) {
  const { lang, dir } = useLang()
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  const outerRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLUListElement>(null)
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (reducedMotion) return
    const outer = outerRef.current
    const track = trackRef.current
    if (!outer || !track) return

    let raf = 0
    const update = () => {
      const travel = Math.max(0, track.scrollWidth - outer.clientWidth)
      outer.style.height = `${window.innerHeight + travel}px`
      const distance = outer.offsetHeight - window.innerHeight
      const rect = outer.getBoundingClientRect()
      const progress = distance > 0 ? Math.min(1, Math.max(0, -rect.top / distance)) : 0
      // In RTL the row overflows to the left, so it travels the other way.
      const sign = dir === 'rtl' ? 1 : -1
      track.style.transform = `translate3d(${sign * travel * progress}px, 0, 0)`
      if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`
    }
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [dir, reducedMotion])

  // Reduced motion: fall back to the normal grid, no pinning.
  if (reducedMotion) {
    return (
      <ul className="mt-20 grid gap-6 md:mt-28 md:grid-cols-12">
        {PROJECT_ORDER.map((id, i) => (
          <ProjectCard key={id} id={id} index={i} total={PROJECT_ORDER.length} onOpen={onOpen} />
        ))}
      </ul>
    )
  }

  return (
    <div ref={outerRef} className="relative -mx-6 mt-8 h-[320svh] md:-mx-14 lg:-mx-20">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <p className="mono-label px-6 pb-8 text-ink/50 md:px-14 lg:px-20">
          {lang === 'ar' ? 'درافت — اسكرولي' : 'Draft — keep scrolling'}
        </p>
        <ul
          ref={trackRef}
          className="flex w-max items-start gap-6 px-6 will-change-transform md:gap-8 md:px-14 lg:px-20"
        >
          {PROJECT_ORDER.map((id, i) => (
            <ProjectCard
              key={id}
              id={id}
              index={i}
              total={PROJECT_ORDER.length}
              onOpen={onOpen}
              rowClassName="w-[78vw] shrink-0 sm:w-[52vw] md:w-[42vw] lg:w-[min(34vw,540px)]"
            />
          ))}
        </ul>
        <div className="mx-6 mt-12 h-[3px] overflow-hidden rounded-full bg-ink/15 md:mx-14 lg:mx-20" aria-hidden="true">
          <div
            ref={barRef}
            className="h-full w-full origin-left bg-electric rtl:origin-right"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>
      </div>
    </div>
  )
}
