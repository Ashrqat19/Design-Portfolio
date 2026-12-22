import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

export default function SectionLabel({
  index,
  children,
  className,
  as = 'p',
  id,
}: {
  index: string
  children: ReactNode
  className?: string
  as?: 'p' | 'h2'
  id?: string
}) {
  const Component = as
  return (
    <Component id={id} className={cn('mono-label flex items-center gap-2.5', className)}>
      <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-current" />
      <span className="opacity-55" dir="ltr">
        ({index})
      </span>
      <span>{children}</span>
    </Component>
  )
}
