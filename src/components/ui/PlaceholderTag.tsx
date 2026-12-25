import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

/** Marks visuals and copy that are intentionally temporary and should be replaced. */
export default function PlaceholderTag({
  children,
  tone = 'light',
  className,
}: {
  children: ReactNode
  tone?: 'light' | 'dark'
  className?: string
}) {
  return (
    <span
      className={cn(
        'mono-label inline-flex min-w-0 max-w-[calc(100%-2rem)] items-center gap-2 rounded-full border border-dashed px-3 py-1.5 text-[8.36px] leading-tight',
        tone === 'light' ? 'border-ink/35 bg-white/70 text-ink/75' : 'border-white/45 bg-black/25 text-white/85',
        className,
      )}
    >
      <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-acid ring-1 ring-ink/20" />
      <span className="truncate">{children}</span>
    </span>
  )
}
