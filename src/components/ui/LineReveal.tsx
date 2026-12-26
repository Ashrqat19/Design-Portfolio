import { motion, useReducedMotion } from 'motion/react'
import { cn } from '@/lib/cn'
import { EASE_EXPO } from '@/lib/gsap'

type Tag = 'h1' | 'h2' | 'h3' | 'p' | 'div'

/** Headline whose lines rise out of a mask when they enter the viewport. */
export default function LineReveal({
  lines,
  as = 'h2',
  id,
  className,
  lineClassName,
  lineClassNames,
  accentFrom,
  accentClass,
  delay = 0,
  stagger = 0.09,
  disableInView = false,
  viewportMargin = '0px 0px -10% 0px',
}: {
  lines: string[]
  as?: Tag
  id?: string
  className?: string
  lineClassName?: string
  lineClassNames?: (string | undefined)[]
  accentFrom?: number
  accentClass?: string
  delay?: number
  stagger?: number
  disableInView?: boolean
  viewportMargin?: string
}) {
  const reduced = useReducedMotion()
  const Component = as
  const skipReveal = reduced || disableInView
  return (
    <Component id={id} className={className}>
      {lines.map((line, i) => (
        <span key={`${line}-${i}`} className="-mb-[0.08em] block overflow-hidden pb-[0.08em] rtl:-mb-[0.22em] rtl:pb-[0.22em]">
          <motion.span
            className={cn(
              'block origin-bottom-left will-change-transform rtl:origin-bottom-right',
              lineClassName,
              lineClassNames?.[i],
              accentFrom !== undefined && i >= accentFrom && accentClass,
            )}
            initial={skipReveal ? false : { y: '108%', rotate: 2.5 }}
            whileInView={{ y: '0%', rotate: 0 }}
            viewport={{ once: true, margin: viewportMargin as never }}
            transition={{ duration: 1.15, ease: EASE_EXPO, delay: delay + i * stagger }}
          >
            {line}{' '}
          </motion.span>
        </span>
      ))}
    </Component>
  )
}
