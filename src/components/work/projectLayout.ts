import type { ProjectId } from '@/content/types'

/**
 * Even 2-column grid: six projects in three balanced rows.
 */
export const PROJECT_LAYOUT: Record<ProjectId, { column: string; aspect: string; tone: 'light' | 'dark' }> = {
  medar: { column: 'md:col-span-6', aspect: 'aspect-[4/3]', tone: 'light' },
  karzoun: { column: 'md:col-span-6', aspect: 'aspect-[4/3]', tone: 'dark' },
  noto: { column: 'md:col-span-6', aspect: 'aspect-[4/3]', tone: 'light' },
  vlt: { column: 'md:col-span-6', aspect: 'aspect-[4/3]', tone: 'dark' },
  'climate-transformation-partners': { column: 'md:col-span-6', aspect: 'aspect-[4/3]', tone: 'dark' },
  easyprep: { column: 'md:col-span-6', aspect: 'aspect-[4/3]', tone: 'light' },
  'idsc-app': { column: 'md:col-span-6', aspect: 'aspect-[4/3]', tone: 'dark' },
}
