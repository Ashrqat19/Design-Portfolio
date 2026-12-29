import type { ReactNode } from 'react'
import Reveal from '@/components/ui/Reveal'

/**
 * CaseReveal — the shared smooth scroll-reveal for EVERY case study
 * (Ashrqat, 2026-12-29: «طبق الطريقة دي ع التيملت بتاع ال case study
 * عشان يطبق عليهم كلهم و ع اللي لسه هنضيفهم»).
 *
 * Template rule: every case-study page (MEDAR, Karzoun, and the generic
 * ProjectCaseStudy template behind IDSC / NOTO / Climate Partners /
 * EasyPrep / future projects) wraps its section heads and content
 * blocks in <CaseReveal>. New case studies built on the template
 * inherit the effect automatically — do not hand-roll a one-off
 * animation per page.
 *
 * Behaviour: gentle fade + rise once when the block enters the
 * viewport (never replays on scroll up/down), no layout shift
 * (transform/opacity only), prefers-reduced-motion renders the final
 * static state. Content is only hidden by JS after mount, so it
 * stays visible if animation/observer code fails to run.
 *
 * Usage:
 *   <CaseReveal>…section head or block…</CaseReveal>
 *   <CaseReveal delay={0.1} y={32}>…staggered sibling…</CaseReveal>
 *   <CaseReveal as="li" delay={(i % 3) * 0.1}>…list item…</CaseReveal>
 *
 * Do NOT wrap a pinned/sticky element (e.g. the MEDAR process dial)
 * or its ancestors in CaseReveal — a transform ancestor breaks
 * position: sticky. Reveal the head beside it instead.
 */
export default function CaseReveal({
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
  return (
    <Reveal className={className} delay={delay} y={y} as={as}>
      {children}
    </Reveal>
  )
}
