import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { useLang } from '@/i18n/useLang'
import { mailto } from '@/content/links'
import { cn, pad } from '@/lib/cn'
import Arrow from '@/components/ui/Arrow'
import Cta from '@/components/ui/Cta'
import LineReveal from '@/components/ui/LineReveal'
import Magnetic from '@/components/ui/Magnetic'
import PlaceholderTag from '@/components/ui/PlaceholderTag'
import Reveal from '@/components/ui/Reveal'
import SectionLabel from '@/components/ui/SectionLabel'

export default function Testimonials() {
  const { t, dir } = useLang()
  const reduced = useReducedMotion()
  const scroller = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const slots = t.testimonials.slots

  // Track the slide that is mostly in view.
  useEffect(() => {
    const root = scroller.current
    if (!root) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.slide))
        })
      },
      { root, threshold: 0.6 },
    )
    root.querySelectorAll('[data-slide]').forEach((slide) => observer.observe(slide))
    return () => observer.disconnect()
  }, [slots.length, dir])

  // Mouse drag to scroll; touch keeps native swiping.
  useEffect(() => {
    const el = scroller.current
    if (!el) return
    let dragging = false
    let startX = 0
    let startLeft = 0
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return
      dragging = true
      startX = e.clientX
      startLeft = el.scrollLeft
      el.style.scrollSnapType = 'none'
      el.setPointerCapture(e.pointerId)
    }
    const onMove = (e: PointerEvent) => {
      if (dragging) el.scrollLeft = startLeft - (e.clientX - startX)
    }
    const onUp = (e: PointerEvent) => {
      if (!dragging) return
      dragging = false
      el.style.scrollSnapType = ''
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId)
    }
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerup', onUp)
    el.addEventListener('pointercancel', onUp)
    return () => {
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerup', onUp)
      el.removeEventListener('pointercancel', onUp)
    }
  }, [])

  const go = (delta: number) => {
    const target = Math.max(0, Math.min(slots.length - 1, active + delta))
    scroller.current
      ?.querySelector<HTMLElement>(`[data-slide="${target}"]`)
      ?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'nearest', inline: 'start' })
  }

  const controlClass =
    'grid size-12 place-items-center rounded-full border border-ink/25 text-[15.84px] transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-white disabled:pointer-events-none disabled:opacity-30 md:size-14'

  return (
    <section
      id="testimonials"
      data-theme="light"
      data-nav="about"
      aria-labelledby="testimonials-title"
      className="relative overflow-hidden bg-chrome pb-32 text-ink md:pb-48"
    >
      <div className="mx-auto max-w-[1680px] px-6 pt-24 md:px-14 lg:px-20 md:pt-36">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <SectionLabel index="07" className="text-ink/70">
              {t.testimonials.label}
            </SectionLabel>
            <LineReveal
              id="testimonials-title"
              lines={t.testimonials.headline}
              className="mt-8 text-[clamp(1.78rem,5.63vw,6.27rem)] font-[800] uppercase leading-[0.86] tracking-[-0.025em] md:mt-12 rtl:font-bold rtl:leading-[1.25]"
            />
          </div>
          <Reveal className="flex flex-col items-start gap-6 md:col-span-4 md:items-end">
            <p className="mono-label max-w-[34ch] text-ink/60 md:text-end">{t.testimonials.sub}</p>
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => go(-1)} disabled={active === 0} aria-label={t.testimonials.prev} className={controlClass}>
                <Arrow className="rotate-180" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                disabled={active === slots.length - 1}
                aria-label={t.testimonials.next}
                className={controlClass}
              >
                <Arrow />
              </button>
              <span dir="ltr" className="mono-label ms-2 tabular-nums text-ink/70" aria-live="polite">
                {pad(active + 1)} / {pad(slots.length)}
              </span>
            </div>
          </Reveal>
        </div>
      </div>

      <div
        ref={scroller}
        role="region"
        aria-roledescription="carousel"
        aria-label={t.testimonials.region}
        tabIndex={0}
        className="scrollbar-none mt-14 flex cursor-grab snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 [scroll-padding-inline:1.5rem] select-none active:cursor-grabbing md:mt-20 md:gap-6 md:px-14 md:[scroll-padding-inline:3.5rem] lg:px-20 lg:[scroll-padding-inline:5rem]"
      >
        {slots.map((slot, i) => (
          <figure
            key={slot.name}
            data-slide={i}
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${slots.length}`}
            className={cn(
              'relative flex min-h-[440px] w-[86vw] shrink-0 snap-start flex-col justify-between rounded-[28px] bg-white p-7 transition-[opacity,scale] duration-700 ease-expo md:min-h-[520px] md:w-[64vw] md:p-12 lg:w-[52vw] xl:w-[46vw]',
              active === i ? 'opacity-100' : 'opacity-60 md:scale-[0.97]',
            )}
          >
            <div className="flex items-start justify-between gap-4">
              <span aria-hidden="true" className="-mt-2 text-[8.5rem] font-[800] leading-[0.75] tracking-[-0.03em] text-electric md:text-[12rem]">
                “
              </span>
              <PlaceholderTag>{t.testimonials.placeholder}</PlaceholderTag>
            </div>
            <blockquote className="mt-4 text-[clamp(1.28rem,2.2vw,2.2rem)] font-medium leading-[1.2] tracking-[-0.01em] text-ink/45 rtl:leading-[1.65]">
              <p>{slot.quote}</p>
            </blockquote>
            <figcaption className="mt-10 flex items-center gap-4 border-t border-dashed border-ink/20 pt-6">
              <span aria-hidden="true" className="size-12 shrink-0 rounded-full border border-dashed border-ink/30" />
              <span>
                <span className="block font-semibold text-ink/60">{slot.name}</span>
                <span className="mono-label mt-1 block text-ink/45">{slot.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
        <div aria-hidden="true" className="w-1 shrink-0 md:w-4" />
      </div>

      <div className="mx-auto mt-10 max-w-[1680px] px-6 md:px-14 lg:px-20">
        <div className="h-px w-full bg-ink/15">
          <div
            className="h-full bg-ink transition-[width] duration-700 ease-expo"
            style={{ width: `${((active + 1) / slots.length) * 100}%` }}
          />
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-6">
          <p className="max-w-[40ch] text-[clamp(0.97rem,1.41vw,1.32rem)] font-medium tracking-[-0.005em]">{t.testimonials.share}</p>
          <Magnetic>
            <Cta href={mailto(t.testimonials.shareSubject)} variant="dark" size="lg">
              {t.testimonials.shareCta}
            </Cta>
          </Magnetic>
        </div>
      </div>
    </section>
  )
}
