import { useCallback, useRef, useState } from 'react'
import { useLang } from '@/i18n/useLang'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { cn, pad } from '@/lib/cn'
import LineReveal from '@/components/ui/LineReveal'
import SectionLabel from '@/components/ui/SectionLabel'

export default function Approach() {
  const { t, dir, lang } = useLang()
  const steps = t.approach.steps
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const lineX = useRef<HTMLDivElement>(null)
  const lineY = useRef<HTMLDivElement>(null)
  const reachedRef = useRef(1)
  const [reached, setReached] = useState(1)

  const update = useCallback(
    (progress: number) => {
      const next = Math.min(steps.length, 1 + Math.floor(progress * steps.length + 0.08))
      if (next !== reachedRef.current) {
        reachedRef.current = next
        setReached(next)
      }
    },
    [steps.length],
  )

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add({ desktop: '(min-width: 1024px)', reduce: '(prefers-reduced-motion: reduce)' }, (context) => {
        const { desktop, reduce } = context.conditions as { desktop: boolean; reduce: boolean }
        const el = track.current
        if (!el || !section.current) return
        if (reduce) {
          gsap.set(lineX.current, { scaleX: 1 })
          gsap.set(lineY.current, { scaleY: 1 })
          update(1)
          return
        }
        if (desktop) {
          // Pin the section and travel the stages horizontally; the line draws as they connect.
          const distance = () => Math.max(0, el.scrollWidth - window.innerWidth)
          const sign = dir === 'rtl' ? 1 : -1
          gsap.to(el, {
            x: () => sign * distance(),
            ease: 'none',
            scrollTrigger: {
              trigger: section.current,
              pin: true,
              start: 'top top',
              end: () => `+=${distance() + window.innerHeight * 0.35}`,
              scrub: 0.8,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                gsap.set(lineX.current, { scaleX: self.progress })
                update(self.progress)
              },
            },
          })
        } else {
          ScrollTrigger.create({
            trigger: el,
            start: 'top 75%',
            end: 'bottom 60%',
            scrub: true,
            onUpdate: (self) => {
              gsap.set(lineY.current, { scaleY: self.progress })
              update(self.progress)
            },
          })
        }
      })
      return () => mm.revert()
    },
    { scope: section, dependencies: [dir, lang, update] },
  )

  return (
    <section
      ref={section}
      id="approach"
      data-theme="light"
      data-nav="about"
      aria-labelledby="approach-title"
      className="relative bg-paper text-ink lg:h-[100svh] lg:overflow-hidden"
    >
      <div className="flex h-full flex-col py-24 md:py-32 lg:py-0 lg:pb-[6vh] lg:pt-[13vh]">
        <div className="mx-auto grid w-full max-w-[1680px] gap-6 px-6 md:grid-cols-12 md:items-end md:px-14 lg:px-20">
          <div className="md:col-span-8">
            <SectionLabel index="06" className="text-ink/70">
              {t.approach.label}
            </SectionLabel>
            <LineReveal
              id="approach-title"
              lines={t.approach.headline}
              className="mt-6 text-[clamp(1.86rem,min(5.63vw,8.76vh),6.27rem)] font-[800] uppercase leading-[0.86] tracking-[-0.025em] md:mt-8 rtl:font-bold rtl:leading-[1.25]"
            />
          </div>
          <p className="mono-label text-ink/55 md:col-span-4 md:text-end">{t.approach.sub}</p>
        </div>

        <div ref={track} className="relative mt-14 px-6 md:px-14 lg:mt-auto lg:w-max lg:ps-20 lg:pe-[6vw] lg:pt-12">
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-10 top-[19px] hidden h-px bg-ink/15 lg:block">
            <div ref={lineX} className="h-full origin-left scale-x-0 bg-electric rtl:origin-right" />
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute bottom-0 start-[31px] top-0 w-px bg-ink/15 md:start-[51px] lg:hidden">
            <div ref={lineY} className="h-full w-full origin-top scale-y-0 bg-electric" />
          </div>

          <ol className="flex flex-col gap-4 lg:flex-row lg:gap-6">
          {steps.map((step, i) => {
            const isReached = i < reached
            const isCurrent = i === reached - 1
            return (
              <li key={step.title} className="relative ps-10 lg:w-[min(36vw,600px)] lg:ps-0">
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute start-[3px] top-9 size-[18px] rounded-full border-2 transition-colors duration-500 lg:-top-[1.95rem] lg:start-0',
                    isReached ? 'border-electric bg-electric' : 'border-ink/25 bg-paper',
                  )}
                />
                <div
                  className={cn(
                    'flex min-h-[300px] flex-col justify-between rounded-[24px] border p-6 transition-[background-color,border-color,color] duration-700 ease-expo md:p-8 lg:h-[min(46vh,500px)] lg:min-h-0',
                    isCurrent
                      ? 'border-card bg-card text-ink'
                      : isReached
                        ? 'border-ink/10 bg-white text-ink'
                        : 'border-ink/15 bg-transparent text-ink/40',
                  )}
                >
                  <span dir="ltr" className="mono-label opacity-70">
                    {pad(i + 1)} —
                  </span>
                  <div>
                    <h3 className="text-[clamp(1.64rem,min(3.42vw,5.63vh),3.92rem)] font-[800] uppercase leading-[0.88] tracking-[-0.02em] rtl:font-bold rtl:leading-[1.3]">
                      {step.title}
                    </h3>
                    <p className="mt-4 max-w-[34ch] text-[14.08px] leading-[1.55] opacity-80 rtl:leading-[1.85]">{step.text}</p>
                  </div>
                </div>
              </li>
            )
          })}
          </ol>
        </div>
      </div>
    </section>
  )
}
