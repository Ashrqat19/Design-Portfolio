import { useEffect, useRef } from 'react'
import { useLang } from '@/i18n/useLang'
import type { ProjectId } from '@/content/types'
import { gsap } from '@/lib/gsap'
import { cn, pad } from '@/lib/cn'
import Arrow from '@/components/ui/Arrow'
import ArrowSwap from '@/components/ui/ArrowSwap'
import PlaceholderTag from '@/components/ui/PlaceholderTag'
import Reveal from '@/components/ui/Reveal'
import ProjectVisual from './ProjectVisual'
import { PROJECT_LAYOUT } from './projectLayout'

export default function ProjectCard({
  id,
  index,
  total,
  onOpen,
}: {
  id: ProjectId
  index: number
  total: number
  onOpen: (id: ProjectId) => void
}) {
  const { t } = useLang()
  const project = t.work.projects[id]
  const layout = PROJECT_LAYOUT[id]
  const media = useRef<HTMLDivElement>(null)
  const cursor = useRef<HTMLDivElement>(null)

  // A "View" bubble follows the pointer across the image on precise pointers.
  useEffect(() => {
    const area = media.current
    const bubble = cursor.current
    if (!area || !bubble) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    gsap.set(bubble, { scale: 0, opacity: 0 })
    const xTo = gsap.quickTo(bubble, 'x', { duration: 0.5, ease: 'power3.out' })
    const yTo = gsap.quickTo(bubble, 'y', { duration: 0.5, ease: 'power3.out' })
    const local = (e: PointerEvent) => {
      const r = area.getBoundingClientRect()
      return { x: e.clientX - r.left, y: e.clientY - r.top }
    }
    const onEnter = (e: PointerEvent) => {
      const p = local(e)
      gsap.set(bubble, { x: p.x, y: p.y })
      gsap.to(bubble, { scale: 1, opacity: 1, duration: 0.5, ease: 'expo.out', overwrite: 'auto' })
    }
    const onMove = (e: PointerEvent) => {
      const p = local(e)
      xTo(p.x)
      yTo(p.y)
    }
    const onLeave = () => gsap.to(bubble, { scale: 0, opacity: 0, duration: 0.4, ease: 'expo.out', overwrite: 'auto' })
    area.addEventListener('pointerenter', onEnter)
    area.addEventListener('pointermove', onMove)
    area.addEventListener('pointerleave', onLeave)
    return () => {
      area.removeEventListener('pointerenter', onEnter)
      area.removeEventListener('pointermove', onMove)
      area.removeEventListener('pointerleave', onLeave)
      gsap.killTweensOf(bubble)
    }
  }, [])

  return (
    <Reveal as="li" className={layout.column} y={48}>
      <a
        href={`/work/${id}`}
        onClick={(e) => {
          e.preventDefault()
          onOpen(id)
        }}
        className="group block rounded-[28px] focus-visible:outline-offset-[6px]"
      >
        <div
          ref={media}
          className={cn('relative overflow-hidden rounded-[22px] md:rounded-[28px] md:cursor-none', layout.aspect)}
        >
          <div className="absolute inset-0 transition-transform duration-[1400ms] ease-expo group-hover:scale-[1.045]">
            <ProjectVisual id={id} sectors={project.sectors} />
          </div>

          <div className="absolute inset-x-4 top-4 z-10 flex items-start justify-between gap-3 md:inset-x-5 md:top-5">
            {id === 'karzoun' ? (
              <span aria-hidden="true" />
            ) : (
              <PlaceholderTag tone={layout.tone} className="max-w-[calc(100%-6.5rem)]">{t.work.placeholder}</PlaceholderTag>
            )}
            <span
              dir="ltr"
              className={cn(
                'mono-label shrink-0 rounded-full px-3 py-1.5',
                layout.tone === 'light' ? 'bg-ink text-white' : 'bg-white text-ink',
              )}
            >
              {pad(index + 1)} / {pad(total)}
            </span>
          </div>

          {/* Highlights rise in on hover / keyboard focus. */}
          <div className="absolute inset-x-3 bottom-3 z-10 hidden translate-y-[calc(100%+1rem)] opacity-0 transition-[translate,opacity] duration-700 ease-expo group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 md:block">
            <div className="rounded-[18px] bg-ink/90 p-5 text-white backdrop-blur-sm">
              <p className="mono-label text-white/50">{t.work.highlights}</p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="rounded-full border border-white/20 px-3 py-1 text-[11px]">
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div
            ref={cursor}
            aria-hidden="true"
            className="mono-label pointer-events-none absolute left-0 top-0 z-20 -ml-12 -mt-12 hidden size-24 place-items-center rounded-full bg-acid text-[10.56px] font-medium text-white opacity-0 md:grid"
          >
            {t.work.view}
          </div>
        </div>

        {/* Caption rhythm: muted number, indented title, category beneath. */}
        <div className="mt-5 grid grid-cols-[2.5rem_minmax(0,1fr)_auto] items-start gap-x-4 md:mt-6">
          <p dir="ltr" aria-hidden="true" className="mono-label pt-2 text-ink/40">
            {pad(index + 1)}
          </p>
          <div className="min-w-0">
            <h3 className="text-[clamp(1.28rem,2.35vw,2.42rem)] font-[800] uppercase leading-[0.9] tracking-[-0.02em] rtl:font-bold rtl:leading-[1.25]">
              {project.name}
            </h3>
            <p className="mono-label mt-2.5 text-ink/50">{project.category}</p>
            <p className="mono-label mt-2 text-ink/70">
              <span className="text-ink/40">{t.work.role} — </span>
              {project.role}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="grid size-12 shrink-0 place-items-center rounded-full border border-ink/20 text-[17.6px] transition-[background-color,border-color,color,rotate] duration-500 ease-expo group-hover:rotate-45 group-hover:border-electric group-hover:bg-electric group-hover:text-white md:size-16 md:text-[21.12px] rtl:group-hover:-rotate-45"
          >
            <Arrow direction="up-right" />
          </span>
        </div>

        <div className="ms-14">
          <p className="mt-4 max-w-[56ch] text-[13.2px] leading-[1.6] text-ink/65 rtl:leading-[1.85]">{project.description}</p>
          {project.sectors && (
            <p className="mono-label mt-4 text-ink/50">
              <span className="text-ink/35">{t.work.sectors} — </span>
              {project.sectors.join(' | ')}
            </p>
          )}
          <span className="mono-label mt-6 inline-flex items-center gap-3 border-b border-ink/30 pb-1.5 font-medium text-ink transition-colors duration-300 group-hover:border-electric group-hover:text-electric">
            {t.work.viewCase}
            <ArrowSwap />
          </span>
        </div>
      </a>
    </Reveal>
  )
}
