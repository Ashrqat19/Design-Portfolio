import { useLayoutEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { cn } from '@/lib/cn'
import { EASE_EXPO } from '@/lib/gsap'

/** Sets a single line of text to exactly the container width; letters rise in when visible. */
export default function FitText({ text, className }: { text: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLSpanElement>(null)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    const container = box.current
    const el = inner.current
    if (!container || !el) return
    const fit = () => {
      el.style.fontSize = '100px'
      const width = el.getBoundingClientRect().width
      if (width) el.style.fontSize = `${(container.clientWidth / width) * 100}px`
    }
    fit()
    const observer = new ResizeObserver(fit)
    observer.observe(container)
    document.fonts?.addEventListener?.('loadingdone', fit)
    document.fonts?.ready.then(fit)
    return () => {
      observer.disconnect()
      document.fonts?.removeEventListener?.('loadingdone', fit)
    }
  }, [text])

  return (
    <div ref={box} dir="ltr" className="w-full">
      <span ref={inner} aria-label={text} role="img" className={cn('inline-flex overflow-hidden whitespace-nowrap pb-[0.04em] pe-[0.07em]', className)}>
        {Array.from(text).map((char, i) => (
          <motion.span
            key={`${char}-${i}`}
            aria-hidden="true"
            className="inline-block whitespace-pre will-change-transform"
            initial={reduced ? false : { y: '110%' }}
            whileInView={{ y: '0%' }}
            viewport={{ once: true, margin: '0px 0px -5% 0px' }}
            transition={{ duration: 1.2, ease: EASE_EXPO, delay: i * 0.035 }}
          >
            {char}
          </motion.span>
        ))}
      </span>
    </div>
  )
}
