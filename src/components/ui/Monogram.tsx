import { cn } from '@/lib/cn'

/** The rounded "A" mark — the 2D counterpart of the hero sculpture. */
export default function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" className={cn('size-[1em]', className)}>
      <path d="M27 82V50a23 23 0 0 1 46 0v32" stroke="currentColor" strokeWidth="12" strokeLinecap="round" />
      <path d="M27 63h46" stroke="currentColor" strokeWidth="11" />
      <circle cx="84" cy="18" r="8" fill="#4F10FD" />
    </svg>
  )
}
