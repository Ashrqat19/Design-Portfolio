import { useLayoutEffect, useRef, type MouseEvent, type PointerEvent } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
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
 *
 * Motion: staggered entrance (portrait scale-in, title lines and giant-name
 * letters rising out of masks, side copy settling in), gentle mouse
 * parallax on fine pointers (portrait and name drift against each other,
 * glow breathing behind), and scroll parallax as the Intro slides over.
 * Everything stills under prefers-reduced-motion.
 */
export default function HeroPortraitDraft() {
  const { t, lang } = useLang()
  const reduced = useReducedMotion() ?? false
  const draft = t.hero.portraitDraft
  const isArabic = lang === 'ar'

  const sectionRef = useRef<HTMLElement>(null)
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

  // Mouse parallax: normalised pointer position, heavily sprung so the
  // layers drift slowly rather than tracking the cursor.
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const driftX = useSpring(pointerX, { stiffness: 42, damping: 18, mass: 0.9 })
  const driftY = useSpring(pointerY, { stiffness: 42, damping: 18, mass: 0.9 })
  const portraitMouseX = useTransform(driftX, (v) => v * 14)
  const portraitMouseY = useTransform(driftY, (v) => v * 10)
  const nameMouseX = useTransform(driftX, (v) => v * -18)
  const nameMouseY = useTransform(driftY, (v) => v * -8)
  const glowMouseX = useTransform(driftX, (v) => v * 26)
  const glowMouseY = useTransform(driftY, (v) => v * 18)

  // Scroll parallax while the Intro slides over the sticky stage: the
  // portrait lags behind, the name lifts away, side copy fades back.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const portraitScrollY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 90])
  const nameScrollY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -72])
  const glowScrollY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 48])
  const sideScrollY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -44])
  const sideOpacity = useTransform(scrollYProgress, [0, 0.75], [1, reduced ? 1 : 0.25])

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType !== 'mouse') return
    pointerX.set((e.clientX / window.innerWidth) * 2 - 1)
    pointerY.set((e.clientY / window.innerHeight) * 2 - 1)
  }
  const onPointerLeave = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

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
      ref={sectionRef}
      data-theme="dark"
      aria-labelledby="hero-title"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      // The Intro section pulls itself up by 100svh to slide over the hero,
      // so this wrapper carries that extra viewport of scroll room (sticky
      // stage on desktop, compensating padding on mobile) like the live hero.
      className="relative isolate bg-ink pb-[100svh] text-white lg:h-[200svh] lg:min-h-[1280px] lg:pb-0"
    >
      <div className="relative flex min-h-[100svh] flex-col overflow-hidden px-6 md:px-14 lg:sticky lg:top-0 lg:h-[100svh] lg:min-h-[640px] lg:px-20">
        <div aria-hidden="true" className="noise pointer-events-none absolute inset-0 opacity-[0.07]" />
        {/* Soft electric glow behind the portrait, breathing slowly. */}
        <motion.div
          aria-hidden="true"
          style={{ y: glowScrollY }}
          className="pointer-events-none absolute inset-0"
        >
          <motion.div
            style={reduced ? undefined : { x: glowMouseX, y: glowMouseY }}
            animate={
              reduced
                ? { opacity: 0.3 }
                : { opacity: [0.24, 0.36, 0.24], scale: [1, 1.09, 1] }
            }
            transition={
              reduced
                ? { duration: 0 }
                : { duration: 7, repeat: Infinity, ease: 'easeInOut' }
            }
            className="absolute left-1/2 top-[44%] size-[min(72vw,640px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric blur-[130px]"
          />
        </motion.div>
        <div className="h-[92px] shrink-0 md:h-[104px]" />

        <div className="relative grid flex-1 content-start lg:grid-cols-12 lg:items-center">
          {/* Start side: availability + role title. */}
          <motion.div
            style={{ y: sideScrollY, opacity: sideOpacity }}
            className="relative z-20 lg:col-span-4"
          >
            <motion.div {...rise(0.25)}>
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[11px] font-medium text-white/85">
                <span aria-hidden="true" className="size-1.5 shrink-0 animate-pulse-dot rounded-full bg-lime" />
                {t.hero.available}
              </p>
              <h1 id="hero-title" className="sr-only">
                {t.hero.srTitle}
              </h1>
              <p
                aria-hidden="true"
                className="mt-5 text-[clamp(1.56rem,2.58vw,2.67rem)] font-[600] leading-[1.08] tracking-[-0.02em] rtl:leading-[1.35]"
              >
                {draft.titleLines.map((line, i) => (
                  <span
                    key={line}
                    className="block overflow-hidden pb-[0.14em] -mb-[0.14em]"
                  >
                    <motion.span
                      initial={reduced ? false : { y: '112%' }}
                      animate={{ y: 0 }}
                      transition={{ duration: 1.1, ease: EASE_EXPO, delay: 0.32 + i * 0.09 }}
                      className="block"
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </p>
            </motion.div>
          </motion.div>

          {/* Centre: the portrait, large and circular. */}
          <motion.div
            style={{ y: portraitScrollY }}
            className="relative z-10 mx-auto mt-9 w-[min(76vw,330px)] sm:w-[min(58vw,380px)] lg:absolute lg:left-1/2 lg:top-1/2 lg:mt-0 lg:w-[min(34vw,60svh,540px)] lg:-translate-x-1/2 lg:-translate-y-[54%]"
          >
            <motion.div style={reduced ? undefined : { x: portraitMouseX, y: portraitMouseY }}>
              <motion.div
                initial={reduced ? false : { opacity: 0, scale: 0.94, y: 26 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1.4, ease: EASE_EXPO, delay: 0.1 }}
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
            </motion.div>
          </motion.div>

          {/* End side: short intro + CTA. */}
          <motion.div
            style={{ y: sideScrollY, opacity: sideOpacity }}
            className="relative z-20 mt-9 lg:col-span-3 lg:col-start-10 lg:mt-0"
          >
            <motion.div {...rise(0.45)}>
              <p className="max-w-[34ch] text-[15px] leading-[1.65] text-white/75">{draft.intro}</p>
              <a
                href="#work"
                onClick={goToWork}
                className="group relative isolate mt-6 inline-flex items-center gap-3 overflow-hidden rounded-full bg-lime py-1.5 pe-7 ps-1.5 text-[13px] font-semibold text-ink"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 translate-y-[102%] rounded-full bg-ink transition-transform duration-[650ms] ease-expo group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none"
                />
                <span
                  aria-hidden="true"
                  className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-[16px] text-ink transition-[background-color,color,scale] duration-500 group-hover:scale-105 group-hover:bg-lime group-hover:text-ink group-focus-visible:scale-105 group-focus-visible:bg-lime group-focus-visible:text-ink motion-reduce:transition-none"
                >
                  <Arrow direction="right" />
                </span>
                <span className="relative transition-colors duration-500 group-hover:text-white group-focus-visible:text-white motion-reduce:transition-none">
                  {draft.cta}
                </span>
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Giant name crossing over the lower part of the portrait. */}
        <motion.div style={{ y: nameScrollY }} className="relative z-30 mt-8 pb-8 lg:-mt-[7.5vw]">
          <motion.div style={reduced ? undefined : { x: nameMouseX, y: nameMouseY }}>
            <div ref={nameBoxRef} className="flex w-full justify-center">
              <span
                ref={nameRef}
                aria-hidden="true"
                className="block w-max whitespace-nowrap pb-[0.08em] text-center font-[750] leading-[0.95] tracking-[-0.03em] rtl:leading-[1.18]"
              >
                {isArabic ? (
                  // Connected Arabic script enters as one block, never split.
                  <span className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
                    <motion.span
                      initial={reduced ? false : { y: '72%', opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 1.2, ease: EASE_EXPO, delay: 0.5 }}
                      className="block"
                    >
                      {draft.name}
                    </motion.span>
                  </span>
                ) : (
                  draft.name.split('').map((letter, i) => (
                    <span
                      key={`${letter}-${i}`}
                      className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom"
                    >
                      <motion.span
                        initial={reduced ? false : { y: '114%', rotate: 4 }}
                        animate={{ y: 0, rotate: 0 }}
                        transition={{ duration: 1.15, ease: EASE_EXPO, delay: 0.5 + i * 0.06 }}
                        className="inline-block origin-bottom-left will-change-transform"
                      >
                        {letter}
                      </motion.span>
                    </span>
                  ))
                )}
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
