import { useRef, useState, type MouseEvent, type PointerEvent } from 'react'
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { useLang } from '@/i18n/useLang'
import { scrollToTarget } from '@/lib/scroll'
import { EASE_EXPO } from '@/lib/gsap'
import Arrow from '@/components/ui/Arrow'
import characterSeqCenter from '@/assets/character-fixed2-center.webp'
import characterSeqLookLeft from '@/assets/character-fixed2-look-left.webp'
import characterSeqLookSlightLeft from '@/assets/character-fixed2-look-slight-left.webp'
import characterSeqLookSlightRight from '@/assets/character-fixed2-look-slight-right.webp'
import characterSeqLookRight from '@/assets/character-fixed2-look-right.webp'
import characterSeqHeadLeft from '@/assets/character-fixed2-head-left.webp'
import characterSeqHeadSlightLeft from '@/assets/character-fixed2-head-slight-left.webp'
import characterSeqHeadSlightRight from '@/assets/character-fixed2-head-slight-right.webp'
import characterSeqHeadRight from '@/assets/character-fixed2-head-right.webp'
import characterMini from '@/assets/character-mini.webp'
import characterDesigner from '@/assets/character-designer.webp'

/**
 * Draft heroes behind ?draft=hero-character, ?draft=hero-mini and
 * ?draft=hero-designer — three character-centred variants for Ashrqat
 * to compare, inspired by the Fuzz
 * reference and in her identity: solid electric (#4F10FD, no gradient or
 * glow), giant two-line headline at the bottom-start, short intro + lime
 * CTA at the bottom-end. The live hero and the hero-portrait draft are
 * untouched.
 *
 * Variant "character": her big 3D character centre stage, cropped at the
 * torso by the bottom edge; on fine pointers her gaze follows the cursor
 * through a nine-frame expression sequence (head-turn and gaze frames
 * interleaved from full-left to full-right) switched with hard cuts only
 * — never crossfaded,
 * which made her eyes slide and distort. The image itself stays fixed
 * in place (Ashrqat: «الصورة كلها بتمشي من مكانها»): no cursor drift
 * or tilt on this variant, only her head and eyes turn, through
 * aligned 1200×1050 frames sharing one body anchor so her body does
 * not jump between frames.
 * Variant "mini": her mini pink character standing full-body, with a
 * bounce entrance, a gentle continuous float, and a playful lean toward
 * the cursor. Variant "designer": her designer character (pastel hijab,
 * green blazer, headphones round her neck, floating UI elements in the
 * render) cropped at the torso, rising in then floating gently with a
 * soft lean toward the cursor. All: headline letters blur-to-sharp (Arabic as whole
 * lines, never split), scroll zoom as the Intro slides over, and
 * everything stills under prefers-reduced-motion.
 */
export default function HeroCharacterDraft({
  variant = 'character',
}: {
  variant?: 'character' | 'mini' | 'designer'
}) {
  const isMini = variant === 'mini'
  const isDesigner = variant === 'designer'
  const { t, lang } = useLang()
  const reduced = useReducedMotion() ?? false
  const draft = t.hero.characterDraft
  const isArabic = lang === 'ar'

  const sectionRef = useRef<HTMLElement>(null)

  // Cursor attraction: normalised pointer position, heavily sprung so she
  // leans after the cursor instead of snapping to it. Physical direction
  // (not logical), so the lean stays correct in RTL too.
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const driftX = useSpring(pointerX, { stiffness: 36, damping: 16, mass: 0.9 })
  const driftY = useSpring(pointerY, { stiffness: 36, damping: 16, mass: 0.9 })
  // Gaze sequence (character variant): the sprung cursor value picks one
  // of nine expression frames — head-turn and gaze frames interleaved so
  // her head and eyes travel together like the Fuzz reference. Hard cuts
  // only — no opacity blending, so her eyes never slide or distort
  // mid-transition. A small hysteresis band stops flicker when the
  // cursor rests on a boundary.
  const [lookFrame, setLookFrame] = useState(4)
  const lookFrameRef = useRef(4)
  useMotionValueEvent(driftX, 'change', (v) => {
    if (variant !== 'character' || reduced) return
    const bounds = [-0.78, -0.58, -0.4, -0.18, 0.18, 0.4, 0.58, 0.78]
    let target = bounds.findIndex((b) => v < b)
    if (target === -1) target = 8
    const current = lookFrameRef.current
    if (target === current) return
    const boundary = target > current ? bounds[current] : bounds[target]
    if (Math.abs(v - boundary) < 0.03) return
    lookFrameRef.current = target
    setLookFrame(target)
  })
  const characterMouseX = useTransform(driftX, (v) => v * (isMini ? 24 : 18))
  const characterMouseY = useTransform(driftY, (v) => v * (isMini ? 12 : 10))
  const characterTilt = useTransform(driftX, (v) => v * (isMini ? 4 : 2.4))

  // Scroll: she zooms gently toward the viewer while the Intro slides
  // over the sticky stage and the side copy fades back.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const characterScrollScale = useTransform(scrollYProgress, [0, 1], [1, reduced ? 1 : 1.13])
  const characterScrollY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : 36])
  const sideScrollY = useTransform(scrollYProgress, [0, 1], [0, reduced ? 0 : -44])
  const sideOpacity = useTransform(scrollYProgress, [0, 0.75], [1, reduced ? 1 : 0.2])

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

  const character = (
    <motion.div
      style={
        // The big character stays fixed in place — only her head/eyes
        // turn via the frame sequence. Drift/tilt is mini/designer only.
        reduced || variant === 'character'
          ? undefined
          : { x: characterMouseX, y: characterMouseY, rotate: characterTilt }
      }
      className={`relative w-full ${isMini ? 'aspect-[668/900]' : isDesigner ? 'aspect-[840/1000]' : 'aspect-[1200/1050]'}`}
    >
      {isMini ? (
        /* Mini: bounce entrance, then a continuous gentle float. */
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 110, scale: 0.94 }}
          animate={
            reduced
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 1, y: [110, 0, -30, 0], scale: [0.94, 1, 1.015, 1] }
          }
          transition={
            reduced
              ? { duration: 0 }
              : { duration: 1.35, ease: EASE_EXPO, delay: 0.1, times: [0, 0.55, 0.78, 1] }
          }
          className="absolute inset-0"
        >
          <motion.div
            animate={reduced ? undefined : { y: [0, -13, 0] }}
            transition={
              reduced
                ? undefined
                : { duration: 3.8, ease: 'easeInOut', repeat: Infinity, delay: 1.6 }
            }
            className="absolute inset-0"
          >
            <img
              src={characterMini}
              alt={draft.miniCharacterAlt}
              width={668}
              height={900}
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 h-full w-full object-contain"
            />
          </motion.div>
        </motion.div>
      ) : isDesigner ? (
        /* Designer: rise entrance, then a continuous gentle float — the
           floating UI elements are part of the render and move with her. */
        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.96, y: 72 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.5, ease: EASE_EXPO, delay: 0.1 }}
          className="absolute inset-0"
        >
          <motion.div
            animate={reduced ? undefined : { y: [0, -10, 0] }}
            transition={
              reduced
                ? undefined
                : { duration: 4.2, ease: 'easeInOut', repeat: Infinity, delay: 1.7 }
            }
            className="absolute inset-0"
          >
            <img
              src={characterDesigner}
              alt={draft.designerCharacterAlt}
              width={840}
              height={1000}
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 h-full w-full object-contain"
            />
          </motion.div>
        </motion.div>
      ) : (
        /* Big character: rise/scale entrance; gaze and head follow the
           cursor through nine hard-cut expression frames (never
           crossfaded). Every frame shares the same aligned 1200×1050
           canvas and body anchor, so her body stays exactly in place
           and only her head/eyes turn. Mobile / reduced-motion: centre. */
        <motion.div
          initial={reduced ? false : { opacity: 0, scale: 0.95, y: 72 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.5, ease: EASE_EXPO, delay: 0.1 }}
          className="absolute inset-0"
        >
          {[
            characterSeqHeadLeft,
            characterSeqLookLeft,
            characterSeqHeadSlightLeft,
            characterSeqLookSlightLeft,
            characterSeqCenter,
            characterSeqLookSlightRight,
            characterSeqHeadSlightRight,
            characterSeqLookRight,
            characterSeqHeadRight,
          ].map((src, i) => (
            <img
              key={src}
              src={src}
              alt={i === 4 ? draft.characterAlt : ''}
              aria-hidden={i !== 4}
              width={1200}
              height={1050}
              fetchPriority={i === 4 ? 'high' : 'low'}
              decoding="async"
              style={{ visibility: lookFrame === i ? 'visible' : 'hidden' }}
              className="absolute inset-0 h-full w-full object-contain"
            />
          ))}
        </motion.div>
      )}
    </motion.div>
  )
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
      className="relative isolate bg-electric pb-[100svh] text-white lg:h-[200svh] lg:min-h-[1280px] lg:pb-0"
    >
      <div className="relative flex min-h-[100svh] flex-col overflow-hidden px-6 md:px-14 lg:sticky lg:top-0 lg:h-[100svh] lg:min-h-[640px] lg:px-20">
        <div className="h-[84px] shrink-0 md:h-[104px]" />

        {/* Mobile: character on top, copy stacked below — no overlap. */}
        <div className={`relative z-10 mx-auto lg:hidden ${
          isMini
            ? 'w-[min(64vw,36svh,320px)]'
            : isDesigner
              ? 'w-[min(72vw,40svh,340px)]'
              : // Aligned canvas carries transparent padding; widen so
                // her visible height matches the previous framing.
                'w-[min(114vw,64svh,526px)]'
        }`}>
          {character}
        </div>

        {/* Desktop: character centre stage (big cropped at torso / mini full-body). */}
        <motion.div
          aria-hidden="true"
          // Big character: no scroll transform either — she stays exactly
          // in place; only the next section slides over. Mini/designer
          // keep their gentle scroll zoom.
          style={
            variant === 'character'
              ? undefined
              : { scale: characterScrollScale, y: characterScrollY }
          }
          className={`pointer-events-none absolute left-1/2 z-10 hidden -translate-x-1/2 origin-bottom lg:block ${
          isMini
            ? 'bottom-[5svh] w-[min(31vw,52svh,520px)]'
            : isDesigner
              ? 'bottom-0 w-[min(37vw,69svh,680px)]'
              : // Aligned canvas carries transparent padding; widen so
                // her visible height matches the previous framing.
                'bottom-0 w-[min(57vw,117svh,1050px)]'
        }`}
        >
          {character}
        </motion.div>

        <div className="relative z-20 mt-auto grid gap-7 pb-9 pt-6 lg:grid-cols-12 lg:items-end lg:gap-6 lg:pb-11 lg:pt-0">
          {/* Bottom-start: eyebrow + giant headline, in front of her. */}
          <motion.div
            style={{ y: sideScrollY, opacity: sideOpacity }}
            className="lg:col-span-7"
          >
            <motion.p
              {...rise(0.3)}
              className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85 rtl:tracking-normal"
            >
              <span
                aria-hidden="true"
                className="size-2 shrink-0 animate-pulse-dot rounded-full bg-lime"
              />
              {draft.eyebrow}
            </motion.p>
            <h1 id="hero-title" className="sr-only">
              {t.hero.srTitle}
            </h1>
            <p
              aria-hidden="true"
              className="mt-4 text-[clamp(2.9rem,11.5vw,4.2rem)] font-[800] uppercase leading-[0.9] tracking-[-0.02em] lg:text-[clamp(3.8rem,5.9vw,6.9rem)] rtl:leading-[1.18] rtl:tracking-normal"
            >
              {draft.headlineLines.map((line, lineIndex) => (
                <span key={line} className="block">
                  {isArabic ? (
                    // Connected Arabic script enters as one block, never split.
                    <motion.span
                      initial={reduced ? false : { y: '0.4em', opacity: 0, filter: 'blur(10px)' }}
                      animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                      transition={{
                        duration: 1.15,
                        ease: EASE_EXPO,
                        delay: 0.42 + lineIndex * 0.14,
                      }}
                      className="block"
                    >
                      {line}
                    </motion.span>
                  ) : (
                    line.split('').map((letter, i) => (
                      <motion.span
                        key={`${letter}-${i}`}
                        initial={
                          reduced ? false : { y: '0.32em', opacity: 0, filter: 'blur(12px)' }
                        }
                        animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                        transition={{
                          duration: 1.05,
                          ease: EASE_EXPO,
                          delay: 0.42 + lineIndex * 0.16 + i * 0.035,
                        }}
                        className="inline-block will-change-transform"
                      >
                        {letter === ' ' ? ' ' : letter}
                      </motion.span>
                    ))
                  )}
                </span>
              ))}
            </p>
          </motion.div>

          {/* Bottom-end: short intro + CTA. */}
          <motion.div
            style={{ y: sideScrollY, opacity: sideOpacity }}
            className="lg:col-span-4 lg:col-start-9"
          >
            <motion.div {...rise(0.6)}>
              <p className="max-w-[38ch] text-[15px] leading-[1.65] text-white/85 lg:text-[16px]">
                {draft.intro}
              </p>
              <a
                href="#work"
                onClick={goToWork}
                className="group relative isolate mt-6 inline-flex items-center gap-3 overflow-hidden rounded-full bg-lime py-2 pe-7 ps-6 text-[12.5px] font-bold uppercase tracking-[0.08em] text-ink rtl:tracking-normal"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 translate-y-[102%] rounded-full bg-ink transition-transform duration-[650ms] ease-expo group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none"
                />
                <span className="relative transition-colors duration-500 group-hover:text-white group-focus-visible:text-white motion-reduce:transition-none">
                  {draft.cta}
                </span>
                <span
                  aria-hidden="true"
                  className="relative text-[15px] transition-[color,scale] duration-500 group-hover:scale-110 group-hover:text-lime group-focus-visible:scale-110 group-focus-visible:text-lime motion-reduce:transition-none"
                >
                  <Arrow direction="up-right" />
                </span>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
