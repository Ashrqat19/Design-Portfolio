import { Suspense, lazy, useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react'
import { useReducedMotion } from 'motion/react'
import { useLang } from '@/i18n/useLang'
import useMediaQuery from '@/hooks/useMediaQuery'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'
import { scrollToTarget } from '@/lib/scroll'
import Cta from '@/components/ui/Cta'
import Magnetic from '@/components/ui/Magnetic'
import HeroWord from './HeroWord'
import HeroFallback from './HeroFallback'

const HeroCanvas = lazy(() => import('./HeroCanvas'))

function detectWebGL() {
  try {
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl')
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return !!gl
  } catch {
    return false
  }
}

export default function Hero() {
  const { t, lang } = useLang()
  const reduced = useReducedMotion() ?? false
  const isSmall = useMediaQuery('(max-width: 639px)')
  const compact = useMediaQuery('(max-width: 1023px), (pointer: coarse)')
  const isArabic = lang === 'ar'
  const stacked = isSmall && !!t.hero.stack
  const lines =
    stacked && t.hero.stack
      ? [...t.hero.stack]
      : [isSmall && t.hero.compactWord ? t.hero.compactWord : t.hero.word]
  const weave = isArabic ? null : (t.hero.weaveIndex ?? null)

  const wrapperRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const dimRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const artRef = useRef<HTMLDivElement>(null)
  const measureRef = useRef<HTMLSpanElement>(null)
  const topRef = useRef<HTMLDivElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)
  const progress = useRef(0)
  const pointer = useRef({ x: 0, y: 0 })
  const activeRef = useRef(true)
  const [canvasActive, setCanvasActive] = useState(true)
  const [webgl] = useState(detectWebGL)

  // Fit the word to the full width (bounded by the available height).
  useLayoutEffect(() => {
    const art = artRef.current
    const title = titleRef.current
    const measure = measureRef.current
    if (!art || !title || !measure) return

    const fit = () => {
      const base = 200
      measure.style.fontSize = `${base}px`
      const box = measure.getBoundingClientRect()
      if (!box.width || !box.height) return
      const style = getComputedStyle(title)
      const width = title.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)
      const height = art.clientHeight * (isArabic ? 0.92 : 0.94)
      const size = Math.min((width / box.width) * base, (height / box.height) * base)
      art.style.setProperty('--hero-size', `${size.toFixed(2)}px`)
    }

    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(art)
    document.fonts?.addEventListener?.('loadingdone', fit)
    document.fonts?.ready.then(fit)
    return () => {
      observer.disconnect()
      document.fonts?.removeEventListener?.('loadingdone', fit)
    }
  }, [lang, stacked, isArabic, isSmall])

  // Pointer: drives the sculpture and counter-shifts the type for depth.
  useEffect(() => {
    if (reduced || !window.matchMedia('(pointer: fine)').matches) return
    const layers = wrapperRef.current?.querySelectorAll<HTMLElement>('[data-word-layer]')
    if (!layers?.length) return
    const xTo = gsap.quickTo(layers, 'x', { duration: 1.4, ease: 'power3.out' })
    const yTo = gsap.quickTo(layers, 'y', { duration: 1.4, ease: 'power3.out' })
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1
      const ny = (e.clientY / window.innerHeight) * 2 - 1
      pointer.current.x = nx
      pointer.current.y = ny
      xTo(-nx * 18)
      yTo(-ny * 10)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduced, lang, stacked])

  // Entrance: letters rise out of their masks, then the supporting UI settles in.
  useGSAP(
    () => {
      if (reduced) return
      const root = wrapperRef.current
      if (!root) return
      const tl = gsap.timeline({ delay: 0.2, defaults: { ease: 'expo.out' } })
      tl.from(root.querySelectorAll('[data-layer="back"] [data-hero-letter]'), { yPercent: 115, duration: 1.6, stagger: 0.07 }, 0)
      const front = root.querySelectorAll('[data-layer="front"] [data-hero-letter]')
      if (front.length) tl.from(front, { yPercent: 115, duration: 1.6, stagger: 0.07 }, 0)
      tl.from(root.querySelectorAll('[data-hero-fade]'), { y: 26, opacity: 0, duration: 1.2, stagger: 0.08 }, 0.6)
    },
    { scope: wrapperRef, dependencies: [lang, stacked, reduced] },
  )

  // Scroll: the blue stage recedes like a card while the next section slides over it.
  useGSAP(
    () => {
      const wrapper = wrapperRef.current
      if (!wrapper) return
      ScrollTrigger.create({
        trigger: wrapper,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          progress.current = self.progress
          const next = self.progress < 0.999
          if (next !== activeRef.current) {
            activeRef.current = next
            setCanvasActive(next)
          }
        },
      })
      if (reduced) return
      const tl = gsap.timeline({
        defaults: { ease: 'none', duration: 1 },
        scrollTrigger: { trigger: wrapper, start: 'top top', end: 'bottom bottom', scrub: 0.6 },
      })
      tl.to(stageRef.current, { scale: 0.9, borderRadius: isSmall ? 22 : 40 }, 0)
        .to(dimRef.current, { opacity: 0.55 }, 0)
        .to(wrapper.querySelectorAll('[data-word-layer]'), { yPercent: -16 }, 0)
        .to([topRef.current, bottomRef.current], { opacity: 0, y: -50, duration: 0.4 }, 0)
    },
    { scope: wrapperRef, dependencies: [reduced, isSmall, lang] },
  )

  const goTo = (target: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    scrollToTarget(target)
  }

  return (
    <section id="top" ref={wrapperRef} data-theme="dark" aria-labelledby="hero-title" className="relative h-[220svh] bg-ink">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div
          ref={stageRef}
          className="relative flex h-full w-full origin-[50%_35%] flex-col overflow-hidden bg-acid text-white will-change-transform"
        >
          <div aria-hidden="true" className="noise pointer-events-none absolute inset-0 opacity-[0.09]" />

          <div className="h-[76px] shrink-0 md:h-[92px]" />

          <div
            ref={topRef}
            className="mono-label relative z-40 grid grid-cols-2 gap-x-4 gap-y-2.5 px-6 text-white/70 md:grid-cols-12 md:px-14 lg:px-20"
          >
            <p data-hero-fade className="col-span-2 max-w-[30ch] md:col-span-5 md:max-w-none">
              {t.hero.label}
            </p>
            <p data-hero-fade className="flex items-center gap-2 md:col-span-3 md:col-start-7">
              <span aria-hidden="true" className="size-2 shrink-0 animate-pulse-dot rounded-full bg-acid" />
              {t.hero.available}
            </p>
            <p data-hero-fade className="text-end md:col-span-3 md:col-start-10">
              {t.hero.location}
            </p>
          </div>

          <div ref={artRef} className="relative min-h-0 flex-1">
            <h1 id="hero-title" ref={titleRef} className="absolute inset-0 flex items-center justify-center px-5 md:px-10">
              <span className="sr-only">{t.hero.srTitle}</span>
              <span data-word-layer className="block will-change-transform">
                <HeroWord lines={lines} splitLetters={!isArabic} layer="back" />
              </span>
            </h1>

            {/* Soft contact shadow so the sculpture appears to float in front of the type. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[66%] z-[15] h-[10%] w-[30%] -translate-x-1/2 rounded-[50%] bg-[#4F10FD] opacity-25 blur-[56px]"
            />

            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -inset-y-[20%] z-20">
              {webgl ? (
                <Suspense fallback={null}>
                  <HeroCanvas
                    active={canvasActive}
                    progress={progress}
                    pointer={pointer}
                    reduced={reduced}
                    compact={compact}
                  />
                </Suspense>
              ) : (
                <HeroFallback />
              )}
            </div>

            {weave !== null && (
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center px-5 md:px-10">
                <span data-word-layer className="block will-change-transform">
                  <HeroWord lines={lines} splitLetters layer="front" weaveIndex={weave} />
                </span>
              </div>
            )}

            <span aria-hidden="true" className="pointer-events-none invisible absolute start-0 top-0">
              <span ref={measureRef} className="block w-max">
                <HeroWord lines={lines} splitLetters={!isArabic} layer="measure" />
              </span>
            </span>
          </div>

          <div
            ref={bottomRef}
            className="relative z-40 grid gap-4 px-6 pb-5 md:grid-cols-12 md:items-end md:gap-6 md:px-14 md:pb-8 lg:px-20"
          >
            <p
              data-hero-fade
              className="text-[clamp(0.92rem,1.57vw,1.64rem)] font-[750] uppercase leading-[0.94] tracking-[-0.02em] md:col-span-4 rtl:font-bold rtl:leading-[1.3]"
            >
              {t.hero.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
            <p
              data-hero-fade
              className="max-w-[40ch] text-[12.32px] leading-[1.5] text-white/70 md:col-span-4 md:col-start-6 md:text-[13.2px] max-md:[@media(max-height:720px)]:hidden"
            >
              {t.hero.statement}
            </p>
            <div
              data-hero-fade
              className="grid gap-2 md:col-span-3 md:col-start-10 md:flex md:flex-col md:items-end md:gap-2.5"
            >
              <Magnetic className="w-full md:w-auto">
                <Cta href="#work" onClick={goTo('#work')} variant="light" size="hero" className="w-full md:w-auto">
                  {t.hero.ctaPrimary}
                </Cta>
              </Magnetic>
              <Magnetic className="w-full md:w-auto">
                <Cta href="#contact" onClick={goTo('#contact')} variant="outline-light" size="hero" arrow={false} className="w-full md:w-auto">
                  {t.hero.ctaSecondary}
                </Cta>
              </Magnetic>
              <a
                data-hero-fade
                href="/Ashrqat-Maher-CV.pdf"
                download="Ashrqat-Maher-CV.pdf"
                className="mono-label inline-flex items-center justify-center gap-2 border-b border-white/40 pb-1.5 text-[9.68px] uppercase tracking-[0.08em] text-white/80 transition-colors hover:border-lime hover:text-lime md:self-end"
              >
                {t.hero.ctaCv}
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div ref={dimRef} aria-hidden="true" className="pointer-events-none absolute inset-0 z-50 bg-ink opacity-0" />
        </div>
      </div>
    </section>
  )
}
