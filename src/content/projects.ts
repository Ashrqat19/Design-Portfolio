import type { ArchiveId, ProjectId } from './types'
import { PREVIOUS_PORTFOLIO } from './links'
import chatbot from '@/assets/archive/chatbot.avif'
import vitera from '@/assets/archive/vitera.avif'
import social from '@/assets/archive/social-posters.avif'
import benna from '@/assets/archive/benna.avif'
import gadwala from '@/assets/archive/gadwala.avif'
import idsc from '@/assets/archive/idsc.avif'
import biko from '@/assets/archive/biko.avif'

/* VLT is temporarily hidden (2026-12-27) while Climate Transformation
   Partners takes its slot — VLT copy/content/visual stay in the code,
   so restoring it is just putting 'vlt' back in this order. */
export const PROJECT_ORDER: ProjectId[] = ['medar', 'karzoun', 'noto', 'climate-transformation-partners', 'easyprep']

export function isProjectId(value: string): value is ProjectId {
  return (PROJECT_ORDER as string[]).includes(value)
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
  { id: 'idsc', image: idsc, href: `${PREVIOUS_PORTFOLIO}/projects` },
  { id: 'biko', image: biko, href: `${PREVIOUS_PORTFOLIO}/projects` },
]
