import { useLang } from '@/i18n/useLang'
import { UXCEL_PROFILE } from '@/content/links'
import { cn } from '@/lib/cn'
import ArrowSwap from '@/components/ui/ArrowSwap'
import CountUp from '@/components/ui/CountUp'
import Reveal from '@/components/ui/Reveal'
import SectionLabel from '@/components/ui/SectionLabel'

const CELL = [
  'sm:pe-6 xl:pe-5',
  'sm:border-s sm:ps-6 xl:px-5',
  'sm:pe-6 xl:border-s xl:px-5',
  'sm:border-s sm:ps-6 xl:ps-5',
]

export default function Achievements() {
  const { t } = useLang()

  return (
    <section id="achievements" data-theme="light" data-nav="about" aria-labelledby="achievements-title" className="relative z-20 bg-paper text-ink">
      <div className="mx-auto max-w-[1680px] px-6 pt-10 pb-14 md:px-14 lg:px-20 md:pt-14 md:pb-16">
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

        <dl className="mt-7 grid border-t border-ink/15 sm:grid-cols-2 xl:grid-cols-4">
          {t.achievements.items.map((metric, i) => (
            <Reveal
              key={metric.text}
              delay={i * 0.08}
              viewportMargin="0px 0px -25% 0px"
              className={cn(
                'flex min-w-0 flex-col justify-start gap-6 border-b border-ink/15 border-s-ink/15 py-7 md:py-9 xl:min-h-[240px] xl:border-b-0',
                CELL[i],
              )}
            >
              <dt className="order-2 max-w-[26ch] text-[14.08px] leading-[1.5] tracking-[-0.01em] text-ink/65 rtl:leading-[1.8] xl:max-w-none xl:whitespace-nowrap xl:text-[clamp(0.68rem,0.82vw,0.88rem)]">{metric.text}</dt>
              <dd className="order-1 flex min-h-[clamp(2.34rem,4.32vw,4.86rem)] items-start gap-2.5">
                {metric.lead && <span className="mono-label mt-[0.55em] text-ink/60">{metric.lead}</span>}
                <CountUp
                  from={metric.from}
                  to={metric.to}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                  delay={i * 0.12}
                  className="text-[clamp(2.6rem,4.8vw,5.4rem)] font-medium leading-[0.9] tracking-[-0.025em] text-electric"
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
