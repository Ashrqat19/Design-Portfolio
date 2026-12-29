import type { ArchiveId, ProjectId } from './types'
import { PREVIOUS_PORTFOLIO } from './links'
import chatbot from '@/assets/archive/chatbot.avif'
import vitera from '@/assets/archive/vitera.avif'
import social from '@/assets/archive/social-posters.avif'
import benna from '@/assets/archive/benna.avif'
import gadwala from '@/assets/archive/gadwala.avif'
import biko from '@/assets/archive/biko.avif'

/* VLT is temporarily hidden (2026-12-27) while Climate Transformation
   Partners takes its slot — VLT copy/content/visual stay in the code,
   so restoring it is just putting 'vlt' back in this order. */
export const PROJECT_ORDER: ProjectId[] = ['medar', 'karzoun', 'noto', 'climate-transformation-partners', 'easyprep', 'idsc-app']

export function isProjectId(value: string): value is ProjectId {
  return (PROJECT_ORDER as string[]).includes(value)
}

/* Not yet closed (2026-12-29): cards stay visible marked Coming soon and
   normal visitors cannot open these case studies. The full pages are
   preserved in code for joint review behind ?draft=review links, e.g.
   /work/noto?draft=review — remove an id here once its case study closes. */
export const COMING_SOON: ProjectId[] = ['noto', 'climate-transformation-partners', 'easyprep']

export function isComingSoon(id: ProjectId): boolean {
  return COMING_SOON.includes(id)
}

/** Review flag: ?draft=review unlocks coming-soon pages for joint review. */
export function isReviewFlag(): boolean {
  return (
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('draft') === 'review'
  )
}

/**
 * Earlier work published on the previous Framer portfolio.
 * Images are the original covers from that site.
 */
export const ARCHIVE: { id: ArchiveId; image: string; href: string }[] = [
  { id: 'chatbot', image: chatbot, href: `${PREVIOUS_PORTFOLIO}/projects/chatbot` },
  { id: 'vitera', image: vitera, href: `${PREVIOUS_PORTFOLIO}/projects/vitera-website` },
  { id: 'social', image: social, href: `${PREVIOUS_PORTFOLIO}/projects/social-media-posters` },
  { id: 'benna', image: benna, href: `${PREVIOUS_PORTFOLIO}/projects` },
  { id: 'gadwala', image: gadwala, href: `${PREVIOUS_PORTFOLIO}/projects` },
  { id: 'biko', image: biko, href: `${PREVIOUS_PORTFOLIO}/projects` },
]
