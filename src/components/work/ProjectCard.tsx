import { useState } from 'react'
import { useLang } from '@/i18n/useLang'
import type { ProjectId } from '@/content/types'
import { cn } from '@/lib/cn'
import Arrow from '@/components/ui/Arrow'
import PlaceholderTag from '@/components/ui/PlaceholderTag'
import Reveal from '@/components/ui/Reveal'
import ProjectVisual from './ProjectVisual'
import { PROJECT_LAYOUT } from './projectLayout'
import { isComingSoon, isReviewFlag } from '@/content/projects'

export default function ProjectCard({
  id,
  onOpen,
  rowClassName,
}: {
  id: ProjectId
  index: number
  total: number
  onOpen: (id: ProjectId) => void
  /** Horizontal-row draft: plain li with this width, no entrance reveal. */
  rowClassName?: string
}) {
  const { t } = useLang()
  const project = t.work.projects[id]
  // Coming soon until closed; ?draft=review keeps the card clickable for review.
  const comingSoon = isComingSoon(id) && !isReviewFlag()
  const layout = PROJECT_LAYOUT[id]
  // Touch devices have no hover: first tap reveals the text, second opens.
  const [touched, setTouched] = useState(false)

  const card = (
      <a
        href={comingSoon ? undefined : `/work/${id}${isComingSoon(id) ? '?draft=review' : ''}`}
        aria-label={comingSoon ? `${project.name} — ${t.work.comingSoon}` : `${project.name} — ${t.work.viewCase}`}
        aria-disabled={comingSoon || undefined}
        onClick={(e) => {
          e.preventDefault()
          if (comingSoon) {
            // Not openable yet; a tap still reveals the caption on touch.
            setTouched((v) => !v)
            return
          }
          if (window.matchMedia('(hover: none)').matches && !touched) {
            setTouched(true)
            return
          }
          onOpen(id)
        }}
        onBlur={() => setTouched(false)}
        className={cn(
          'group block rounded-[28px] focus-visible:outline-offset-[6px]',
          comingSoon ? 'cursor-default' : 'cursor-pointer',
        )}
      >
        <div className={cn('relative overflow-hidden rounded-[22px] md:rounded-[28px]', layout.aspect)}>
          <div className="absolute inset-0 transition-transform duration-[1400ms] ease-expo group-hover:scale-[1.045]">
            <ProjectVisual id={id} sectors={project.sectors} />
          </div>

          {id !== 'karzoun' && id !== 'medar' && id !== 'noto' && id !== 'easyprep' && id !== 'climate-transformation-partners' && id !== 'idsc-app' && (
            <div className="absolute inset-x-4 top-4 z-10 md:inset-x-5 md:top-5">
              <PlaceholderTag tone={layout.tone} className="max-w-full">{t.work.placeholder}</PlaceholderTag>
            </div>
          )}

          {comingSoon && (
            <span className="mono-label absolute start-4 top-4 z-20 rounded-full bg-lime px-3.5 py-2 font-medium text-ink transition-opacity duration-500 group-hover:opacity-0 group-focus-visible:opacity-0 md:start-5 md:top-5">
              {t.work.comingSoon}
            </span>
          )}

          {/* All caption text lives here: revealed on hover / focus / first tap. */}
          <div
            className={cn(
              'absolute inset-0 z-10 flex flex-col justify-end bg-gradient-to-t from-ink/92 via-ink/55 to-transparent p-5 text-white transition-opacity duration-700 ease-expo md:p-7',
              touched
                ? 'opacity-100'
                : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100',
            )}
          >
            <div
              className={cn(
                'transition-transform duration-700 ease-expo',
                touched ? 'translate-y-0' : 'translate-y-4 group-hover:translate-y-0 group-focus-visible:translate-y-0',
              )}
            >
              <p className="hidden max-w-[56ch] text-[13.2px] leading-[1.6] text-white/75 sm:block rtl:leading-[1.85]">
                {project.description}
              </p>
              {project.sectors && (
                <p className="mono-label mt-3 hidden text-white/55 md:block">
                  <span className="text-white/40">{t.work.sectors} — </span>
                  {project.sectors.join(' | ')}
                </p>
              )}

              <ul className="mt-4 hidden flex-wrap gap-1.5 lg:flex" aria-label={t.work.highlights}>
                {project.highlights.map((highlight) => (
                  <li key={highlight} className="rounded-full border border-white/25 px-3 py-1 text-[11px] text-white/85">
                    {highlight}
                  </li>
                ))}
              </ul>

              <span
                className={cn(
                  'mt-5 inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-[13px] font-extrabold uppercase tracking-[0.08em] rtl:tracking-normal',
                  comingSoon ? 'bg-white/15 text-white/80 ring-1 ring-white/30' : 'bg-lime text-ink',
                )}
              >
                {comingSoon ? t.work.comingSoon : t.work.viewCase}
                {!comingSoon && <Arrow direction="up-right" className="text-[15px]" />}
              </span>
            </div>
          </div>
        </div>

        {/* Title stays visible below the image; the rest is hover-only. */}
        <div className="flex items-start justify-between gap-4 pt-5 md:pt-6">
          <div className="min-w-0">
            <h3 className="whitespace-nowrap text-[clamp(1.28rem,2.35vw,2.42rem)] font-[800] uppercase leading-[0.95] tracking-[-0.02em] rtl:font-bold rtl:leading-[1.25]">
              {project.cardName ?? project.name}
            </h3>
            <p className="mono-label mt-2.5 text-[12.5px] opacity-70 md:text-[13.5px]">{project.category}</p>
            <p className="mono-label mt-2 text-[12.5px] md:text-[13.5px]">
              <span className="opacity-50">{t.work.role} — </span>
              {project.role}
            </p>
          </div>
          {/* Black disc, white arrow in both states. On hover/focus/first tap
              the hero CTA's fill sweep runs stronger: lime, then electric
              mauve sweep up in sequence; the arrow stays white throughout. */}
          <span
            aria-hidden="true"
            className={cn(
              'relative isolate grid size-12 shrink-0 place-items-center overflow-hidden rounded-full bg-ink text-[17.6px] text-white transition-[transform,box-shadow] duration-500 ease-expo md:size-14 md:text-[19px]',
              !comingSoon &&
                'group-hover:rotate-45 group-hover:scale-110 group-hover:shadow-[0_12px_32px_rgb(79_16_253/0.5)] group-focus-visible:rotate-45 group-focus-visible:scale-110 group-focus-visible:shadow-[0_12px_32px_rgb(79_16_253/0.5)] rtl:group-hover:-rotate-45 rtl:group-focus-visible:-rotate-45',
              comingSoon && 'opacity-35',
              touched && !comingSoon && 'rotate-45 scale-110 shadow-[0_12px_32px_rgb(79_16_253/0.5)] rtl:-rotate-45',
            )}
          >
            {[
              { fill: 'bg-lime', delay: 'group-hover:delay-0 group-focus-visible:delay-0', touchedDelay: 'delay-0' },
              { fill: 'bg-electric', delay: 'group-hover:delay-[140ms] group-focus-visible:delay-[140ms]', touchedDelay: 'delay-[140ms]' },
            ].map((layer) => (
              <span
                key={layer.fill}
                className={cn(
                  'absolute inset-0 -z-10 rounded-full transition-transform duration-[620ms] ease-expo',
                  layer.fill,
                  touched
                    ? cn('translate-y-0', layer.touchedDelay)
                    : cn('translate-y-[102%] group-hover:translate-y-0 group-focus-visible:translate-y-0', layer.delay),
                )}
              />
            ))}
            <span className="relative grid place-items-center text-white">
              <Arrow direction="up-right" />
            </span>
          </span>
        </div>
      </a>
  )

  if (rowClassName) return <li className={rowClassName}>{card}</li>
  return (
    <Reveal as="li" className={layout.column} y={48}>
      {card}
    </Reveal>
  )
}
