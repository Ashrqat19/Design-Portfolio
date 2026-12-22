import { cn } from '@/lib/cn'

export type ArrowDirection = 'right' | 'up-right' | 'up' | 'down'

const ROTATION: Record<ArrowDirection, number> = { right: 0, 'up-right': -45, up: -90, down: 90 }

/** Line arrow that mirrors automatically in RTL layouts. */
export default function Arrow({
  direction = 'right',
  mirror = true,
  className,
}: {
  direction?: ArrowDirection
  /** Set to false when a parent already mirrors for RTL. */
  mirror?: boolean
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn('size-[1em] shrink-0', mirror && 'rtl:-scale-x-100', className)}
    >
      <g transform={`rotate(${ROTATION[direction]} 12 12)`}>
        <path d="M3.5 12h16M13.5 5.5 20 12l-6.5 6.5" stroke="currentColor" strokeWidth="1.75" />
      </g>
    </svg>
  )
}
