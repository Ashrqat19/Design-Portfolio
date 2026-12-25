import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'motion/react'
import { gsap } from '@/lib/gsap'

/** Animates from `from` to `to` once visible. Screen readers get the final value. */
export default function CountUp({
  from,
  to,
  prefix = '',
  suffix = '',
  duration = 2,
  delay = 0,
  className,
}: {
  from: number
  to: number
  prefix?: string
  suffix?: string
  duration?: number
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -25% 0px' })
  const reduced = useReducedMotion()
  const [value, setValue] = useState(from)

  useEffect(() => {
    const el = ref.current
    if (el && el.getBoundingClientRect().bottom < 0) {
      setValue(to)
      return
    }
    if (!inView) return
    if (reduced) {
      setValue(to)
      return
    }
    const state = { v: from }
    const tween = gsap.to(state, {
      v: to,
      duration,
      delay,
      ease: 'expo.out',
      onUpdate: () => setValue(Math.round(state.v)),
    })
    return () => {
      tween.kill()
    }
  }, [inView, reduced, from, to, duration, delay])

  return (
    <span ref={ref} className={className} dir="ltr">
      <span className="sr-only">{`${prefix}${to}${suffix}`}</span>
      <span aria-hidden="true" className="tabular-nums">
        {prefix}
        {value}
        {suffix}
      </span>
    </span>
  )
}
