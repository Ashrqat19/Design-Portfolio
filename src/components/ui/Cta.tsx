import type { MouseEventHandler, ReactNode } from 'react'
import { cn } from '@/lib/cn'
import ArrowSwap from './ArrowSwap'
import type { ArrowDirection } from './Arrow'

type Variant = 'light' | 'outline-light' | 'dark' | 'outline-dark' | 'acid'
type Size = 'md' | 'hero' | 'lg' | 'xl'

const VARIANTS: Record<Variant, { base: string; fill: string; hover: string }> = {
  light: { base: 'bg-lime text-ink', fill: 'bg-ink', hover: 'group-hover:text-white' },
  'outline-light': {
    base: 'border border-lime/70 text-lime',
    fill: 'bg-lime',
    hover: 'group-hover:text-ink',
  },
  dark: { base: 'bg-lime text-ink', fill: 'bg-electric', hover: 'group-hover:text-white' },
  'outline-dark': { base: 'border border-ink/25 text-ink', fill: 'bg-ink', hover: 'group-hover:text-white' },
  acid: { base: 'bg-acid text-white', fill: 'bg-white', hover: 'group-hover:text-ink' },
}

const SIZES: Record<Size, string> = {
  md: 'h-12 gap-3 px-6 text-[11px]',
  hero: 'h-12 gap-2.5 px-5 text-[10.12px] md:h-16 md:gap-3 md:px-8 md:text-[11.44px]',
  lg: 'h-14 gap-3 px-7 text-[11.44px] md:h-16 md:px-8',
  xl: 'h-16 gap-4 px-8 text-[12.32px] md:h-24 md:gap-6 md:px-12 md:text-[14.96px]',
}

/** Pill call-to-action with a fill sweep and an animated arrow. */
export default function Cta({
  href,
  children,
  variant = 'light',
  size = 'md',
  arrow = 'right',
  external,
  onClick,
  className,
}: {
  href: string
  children: ReactNode
  variant?: Variant
  size?: Size
  arrow?: ArrowDirection | false
  external?: boolean
  onClick?: MouseEventHandler<HTMLAnchorElement>
  className?: string
}) {
  const v = VARIANTS[variant]
  return (
    <a
      href={href}
      onClick={onClick}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      className={cn(
        'group relative isolate inline-flex items-center justify-center overflow-hidden rounded-full font-mono font-medium uppercase tracking-[0.08em] whitespace-nowrap',
        v.base,
        SIZES[size],
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'absolute inset-0 -z-10 translate-y-[102%] rounded-full transition-transform duration-[650ms] ease-expo group-hover:translate-y-0',
          v.fill,
        )}
      />
      <span className={cn('relative transition-colors duration-500', v.hover)}>{children}</span>
      {arrow && <ArrowSwap direction={arrow} className={cn('relative text-[1.15em] transition-colors duration-500', v.hover)} />}
    </a>
  )
}
