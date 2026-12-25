import { useLang } from '@/i18n/useLang'
import { UXCEL_PROFILE } from '@/content/links'
import { cn } from '@/lib/cn'
import ArrowSwap from '@/components/ui/ArrowSwap'
import CountUp from '@/components/ui/CountUp'
import Reveal from '@/components/ui/Reveal'
import SectionLabel from '@/components/ui/SectionLabel'

const CELL = [
  'sm:pe-6 xl:pe-8',
  'sm:border-s sm:ps-6 xl:px-8',
  'sm:pe-6 xl:border-s xl:px-8',
  'sm:border-s sm:ps-6 xl:ps-8',
]

export default function Achievements() {
  const { t } = useLang()

  return (
    <section id="achievements" data-theme="light" data-nav="about" aria-labelledby="achievements-title" className="relative z-20 bg-paper text-ink">
      <div className="mx-auto max-w-[1680px] px-5 py-24 md:px-10 md:py-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionLabel as="h2" id="achievements-title" index="02" className="text-ink/70">
            {t.achievements.label}
          </SectionLabel>
          <a
            href={UXCEL_PROFILE}
            target="_blank"
            rel="noreferrer"
            className="group mono-label inline-flex items-center gap-2 border-b border-ink/30 pb-1.5 transition-colors hover:border-electric hover:text-electric"
          >
            {t.achievements.profile}
            <ArrowSwap direction="up-right" />
          </a>
        </div>

        <dl className="mt-12 grid border-t border-ink/15 sm:grid-cols-2 xl:grid-cols-4">
          {t.achievements.items.map((metric, i) => (
            <Reveal
              key={metric.text}
              delay={i * 0.08}
              viewportMargin="0px 0px -25% 0px"
              className={cn(
                'flex flex-col justify-between gap-10 border-b border-ink/15 border-s-ink/15 py-10 md:py-14 xl:min-h-[400px] xl:border-b-0',
                CELL[i],
              )}
            >
              <dt className="order-2 max-w-[26ch] text-[14.08px] leading-[1.5] text-ink/65 rtl:leading-[1.8]">{metric.text}</dt>
              <dd className="order-1 flex items-start gap-2.5">
                {metric.lead && <span className="mono-label mt-[0.55em] text-ink/60">{metric.lead}</span>}
                <CountUp
                  from={metric.from}
                  to={metric.to}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                  delay={i * 0.12}
                  className="text-[clamp(3.52rem,7.04vw,8.8rem)] font-medium leading-[0.82] tracking-[-0.025em] text-electric"
                />
                {metric.trail && <span className="mono-label mt-[0.55em] text-ink/60">{metric.trail}</span>}
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
