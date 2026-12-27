import { useLang } from '@/i18n/useLang'
import { PROJECT_ORDER } from '@/content/projects'
import type { ProjectId } from '@/content/types'
import { pad } from '@/lib/cn'
import LineReveal from '@/components/ui/LineReveal'
import Reveal from '@/components/ui/Reveal'
import SectionLabel from '@/components/ui/SectionLabel'
import ProjectCard from '@/components/work/ProjectCard'
import Archive from '@/components/work/Archive'
import WorkHorizontalDraft from './WorkHorizontalDraft'

export default function Work({ onOpen }: { onOpen: (id: ProjectId) => void }) {
  const { t, lang } = useLang()
  // Draft only (2026-12-27): ?draft=work-horizontal swaps the grid for the
  // pinned horizontal row. Without the flag the live section is unchanged.
  const isHorizontalDraft =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('draft') === 'work-horizontal'

  return (
    <section id="work" data-theme="light" data-nav="work" aria-labelledby="work-title" className="relative bg-paper text-ink">
      <div className="mx-auto max-w-[1680px] px-6 py-24 md:px-14 lg:px-20 md:py-36">
        {/* Poster header: one huge title, count and accent word at its shoulder. */}
        <SectionLabel index="03" className="text-ink/70">
          {t.work.label}
        </SectionLabel>
        <div className="mt-8 flex flex-wrap items-start gap-x-8 gap-y-4 md:mt-10">
          <LineReveal
            id="work-title"
            lines={t.work.headline}
            className="text-[clamp(3.08rem,10.56vw,10.97rem)] font-[800] uppercase leading-[0.82] tracking-[-0.03em] rtl:font-bold rtl:leading-[1.15]"
          />
          <Reveal className="pt-2 md:pt-4">
            <p dir="ltr" className="text-[clamp(1.86rem,3.78vw,4.07rem)] font-[800] leading-none tracking-[-0.025em] text-electric">
              ({pad(PROJECT_ORDER.length)})
            </p>
            <p aria-hidden="true" className="mt-2 text-[clamp(1.1rem,2vw,1.76rem)] font-bold leading-none text-electric">
              {lang === 'ar' ? 'Work' : 'أعمال'}
            </p>
          </Reveal>
        </div>

        {/* Sparse meta row under the poster title. */}
        <Reveal className="mt-12 grid gap-6 border-t border-ink/15 pt-7 md:mt-16 md:grid-cols-12">
          <p dir="ltr" className="mono-label text-ink/50 md:col-span-4">
            {pad(1)} — {pad(PROJECT_ORDER.length)}
          </p>
          <p className="max-w-[42ch] text-[clamp(1.05rem,1.58vw,1.36rem)] leading-[1.45] text-ink/70 md:col-span-5 md:col-start-8 md:justify-self-end rtl:leading-[1.8]">
            {t.work.sub}
          </p>
        </Reveal>

        {isHorizontalDraft ? (
          <WorkHorizontalDraft onOpen={onOpen} />
        ) : (
          /* Even 2x2 grid: two equal projects per row. */
          <ul className="mt-20 grid gap-6 md:mt-28 md:grid-cols-12">
            {PROJECT_ORDER.map((id, i) => (
              <ProjectCard key={id} id={id} index={i} total={PROJECT_ORDER.length} onOpen={onOpen} />
            ))}
          </ul>
        )}

        <Archive />
      </div>
    </section>
  )
}
