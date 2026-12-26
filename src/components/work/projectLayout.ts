import type { ProjectId } from '@/content/types'

/**
 * Gallery rhythm: a full-width opener, one equal two-column pair,
 * then a full-width panoramic closer. Pairs are top-aligned, no offsets.
 */
export const PROJECT_LAYOUT: Record<ProjectId, { column: string; aspect: string; tone: 'light' | 'dark' }> = {
  medar: { column: 'md:col-span-12', aspect: 'aspect-[4/3] sm:aspect-[16/9] lg:aspect-[2/1]', tone: 'light' },
  karzoun: { column: 'md:col-span-6', aspect: 'aspect-[4/3]', tone: 'dark' },
  noto: { column: 'md:col-span-6', aspect: 'aspect-[4/3]', tone: 'light' },
  vlt: { column: 'md:col-span-12', aspect: 'aspect-[4/3] sm:aspect-[16/9] lg:aspect-[3/1]', tone: 'dark' },
}
