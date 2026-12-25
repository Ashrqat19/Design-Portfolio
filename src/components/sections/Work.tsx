import { useLang } from '@/i18n/useLang'
import { PROJECT_ORDER } from '@/content/projects'
import type { ProjectId } from '@/content/types'
import { pad } from '@/lib/cn'
import LineReveal from '@/components/ui/LineReveal'
import Reveal from '@/components/ui/Reveal'
import SectionLabel from '@/components/ui/SectionLabel'
import ProjectCard from '@/components/work/ProjectCard'
import Archive from '@/components/work/Archive'

export default function Work({ onOpen }: { onOpen: (id: ProjectId) => void }) {
  const { t } = useLang()

  return (
    <section id="work" data-theme="light" data-nav="work" aria-labelledby="work-title" className="relative bg-paper text-ink">
      <div className="mx-auto max-w-[1680px] px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-12 lg:col-start-1 lg:row-start-1">
            <SectionLabel index="04" className="text-ink/70">
              {t.work.label}
            </SectionLabel>
            <LineReveal
              id="work-title"
              lines={t.work.headline}
              className="mt-8 text-[clamp(3.33rem,11.88vw,13.86rem)] font-[800] uppercase leading-[0.82] tracking-[-0.03em] md:mt-10 rtl:font-bold rtl:leading-[1.15]"
            />
          </div>
          <Reveal className="lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:self-end lg:text-end">
            <p className="mono-label max-w-[30ch] text-ink/60 lg:ms-auto">{t.work.sub}</p>
            <p dir="ltr" className="mt-4 text-[clamp(2.34rem,4.77vw,5.13rem)] font-[800] leading-none tracking-[-0.025em] text-electric">
              ({pad(PROJECT_ORDER.length)})
            </p>
          </Reveal>
        </div>

        <ul className="mt-16 grid gap-x-6 gap-y-20 md:mt-24 md:grid-cols-12 lg:gap-y-28">
          {PROJECT_ORDER.map((id, i) => (
            <ProjectCard key={id} id={id} index={i} total={PROJECT_ORDER.length} onOpen={onOpen} />
          ))}
        </ul>

        <Archive />
      </div>
    </section>
  )
}
