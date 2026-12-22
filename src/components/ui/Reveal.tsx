import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { EASE_EXPO } from '@/lib/gsap'

/** Fades and lifts its content in once it scrolls into view. */
export default function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  as = 'div',
}: {
  children: ReactNode
  className?: string
  delay?: number
  y?: number
  as?: 'div' | 'li'
}) {
  const reduced = useReducedMotion()
  const Component = as === 'li' ? motion.li : motion.div
  return (
    <Component
      className={className}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 1, ease: EASE_EXPO, delay }}
    >
      {children}
    </Component>
  )
}
