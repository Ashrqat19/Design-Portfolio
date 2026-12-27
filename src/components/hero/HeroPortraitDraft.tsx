import { useLayoutEffect, useRef, type MouseEvent } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { useLang } from '@/i18n/useLang'
import { scrollToTarget } from '@/lib/scroll'
import { EASE_EXPO } from '@/lib/gsap'
import Arrow from '@/components/ui/Arrow'
import portrait from '@/assets/portrait-ashrqat.png'

/**
 * Draft hero behind ?draft=hero-portrait — portrait-centred composition
 * (available pill + role title on the start side, short intro + CTA on the
 * end side, giant name crossing over the portrait), in the site's own
 * ink / lime / electric identity. The live hero is untouched.
 */
export default function HeroPortraitDraft() {
  const { t } = useLang()
  const reduced = useReducedMotion() ?? false
  const draft = t.hero.portraitDraft

  const nameBoxRef = useRef<HTMLDivElement>(null)
  const nameRef = useRef<HTMLSpanElement>(null)

  // Fit the giant name to the container width on one line. The font size is
  // capped relative to the width so the shorter Arabic word stays in the
  // same visual scale instead of growing to an unusable height.
  useLayoutEffect(() => {
    const box = nameBoxRef.current
    const el = nameRef.current
    if (!box || !el) return
    const fit = () => {
      const base = 100
      el.style.fontSize = `${base}px`
      const width = el.getBoundingClientRect().width
      if (!width) return
      const size = Math.min((box.clientWidth / width) * base, box.clientWidth * 0.27)
      el.style.fontSize = `${size.toFixed(2)}px`
    }
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(box)
    document.fonts?.addEventListener?.('loadingdone', fit)
    document.fonts?.ready.then(fit)
    return () => {
      observer.disconnect()
      document.fonts?.removeEventListener?.('loadingdone', fit)
    }
  }, [draft.name])

  const goToWork = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    scrollToTarget('#work')
  }

  const rise = (delay: number) => ({
    initial: reduced ? false : { y: 28, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: 1.1, ease: EASE_EXPO, delay },
  })

  return (
    <section
      id="top"
      data-theme="dark"
      aria-labelledby="hero-title"
      // The Intro section pulls itself up by 100svh to slide over the hero,
      // so this wrapper carries that extra viewport of scroll room (sticky
      // stage on desktop, compensating padding on mobile) like the live hero.
      className="relative isolate bg-ink pb-[100svh] text-white lg:h-[200svh] lg:min-h-[1280px] lg:pb-0"
    >
      <div className="relative flex min-h-[100svh] flex-col overflow-hidden px-6 md:px-14 lg:sticky lg:top-0 lg:h-[100svh] lg:min-h-[640px] lg:px-20">
        <div aria-hidden="true" className="noise pointer-events-none absolute inset-0 opacity-[0.07]" />
        {/* Soft electric glow behind the portrait. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[44%] size-[min(72vw,640px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric opacity-30 blur-[130px]"
        />
        <div className="h-[92px] shrink-0 md:h-[104px]" />

        <div className="relative grid flex-1 content-start lg:grid-cols-12 lg:items-center">
          {/* Start side: availability + role title. */}
          <motion.div {...rise(0.15)} className="relative z-20 lg:col-span-4">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-medium text-white/85">
              <span aria-hidden="true" className="size-1.5 shrink-0 animate-pulse-dot rounded-full bg-lime" />
              {t.hero.available}
            </p>
            <h1 id="hero-title" className="sr-only">
              {t.hero.srTitle}
            </h1>
            <p
              aria-hidden="true"
              className="mt-5 text-[clamp(1.75rem,2.9vw,3rem)] font-[600] leading-[1.08] tracking-[-0.02em] rtl:leading-[1.35]"
            >
              {draft.titleLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </motion.div>

          {/* Centre: the portrait, large and circular. */}
          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.3, ease: EASE_EXPO, delay: 0.05 }}
            className="relative z-10 mx-auto mt-9 w-[min(76vw,330px)] sm:w-[min(58vw,380px)] lg:absolute lg:left-1/2 lg:top-1/2 lg:mt-0 lg:w-[min(34vw,60svh,540px)] lg:-translate-x-1/2 lg:-translate-y-[54%]"
          >
            <img
              src={portrait}
              alt={t.about.portraitAlt}
              width={1000}
              height={1000}
              fetchPriority="high"
              decoding="async"
              className="aspect-square w-full rounded-full object-cover ring-1 ring-white/15"
            />
          </motion.div>

          {/* End side: short intro + CTA. */}
          <motion.div {...rise(0.3)} className="relative z-20 mt-9 lg:col-span-3 lg:col-start-10 lg:mt-0">
            <p className="max-w-[34ch] text-[15px] leading-[1.65] text-white/75">{draft.intro}</p>
            <a
              href="#work"
              onClick={goToWork}
              className="group mt-6 inline-flex items-center gap-3 rounded-full bg-lime py-1.5 pe-7 ps-1.5 text-[13px] font-semibold text-ink transition-colors duration-500 hover:bg-white"
            >
              <span
                aria-hidden="true"
                className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-[16px] text-ink transition-colors duration-500 group-hover:bg-ink group-hover:text-lime"
              >
                <Arrow direction="right" />
              </span>
              {draft.cta}
            </a>
          </motion.div>
        </div>

        {/* Giant name crossing over the lower part of the portrait. */}
        <motion.div
          initial={reduced ? false : { y: 70, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.3, ease: EASE_EXPO, delay: 0.35 }}
          className="relative z-30 mt-8 pb-8 lg:-mt-[7.5vw]"
        >
          <div ref={nameBoxRef} className="flex w-full justify-center">
            <span
              ref={nameRef}
              aria-hidden="true"
              className="block w-max whitespace-nowrap pb-[0.08em] text-center font-[750] leading-[0.95] tracking-[-0.03em] rtl:leading-[1.18]"
            >
              {draft.name}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
