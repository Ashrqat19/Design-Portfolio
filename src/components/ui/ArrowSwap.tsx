import { cn } from '@/lib/cn'
import Arrow, { type ArrowDirection } from './Arrow'

const EXIT: Record<ArrowDirection, string> = {
  right: 'group-hover:translate-x-[130%]',
  'up-right': 'group-hover:translate-x-[130%] group-hover:-translate-y-[130%]',
  up: 'group-hover:-translate-y-[130%]',
  down: 'group-hover:translate-y-[130%]',
}
const ENTER: Record<ArrowDirection, string> = {
  right: '-translate-x-[130%]',
  'up-right': '-translate-x-[130%] translate-y-[130%]',
  up: 'translate-y-[130%]',
  down: '-translate-y-[130%]',
}

/** Arrow that slides out and is replaced by a twin on hover of the nearest `.group`. */
export default function ArrowSwap({ direction = 'right', className }: { direction?: ArrowDirection; className?: string }) {
  return (
    <span aria-hidden="true" className={cn('relative inline-flex overflow-hidden rtl:-scale-x-100', className)}>
      <span className={cn('flex transition-transform duration-500 ease-expo', EXIT[direction])}>
        <Arrow direction={direction} mirror={false} />
      </span>
      <span
        className={cn(
          'absolute inset-0 flex transition-transform duration-500 ease-expo group-hover:translate-x-0 group-hover:translate-y-0',
          ENTER[direction],
        )}
      >
        <Arrow direction={direction} mirror={false} />
      </span>
    </span>
  )
}
