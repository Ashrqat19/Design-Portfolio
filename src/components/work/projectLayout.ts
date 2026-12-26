import type { ProjectId } from '@/content/types'

/**
 * Even 2×2 grid: all four projects share the same column span and
 * aspect ratio, two per row on medium screens and up, top-aligned.
 */
export const PROJECT_LAYOUT: Record<ProjectId, { column: string; aspect: string; tone: 'light' | 'dark' }> = {
  medar: { column: 'md:col-span-6', aspect: 'aspect-[4/3]', tone: 'light' },
  karzoun: { column: 'md:col-span-6', aspect: 'aspect-[4/3]', tone: 'dark' },
  noto: { column: 'md:col-span-6', aspect: 'aspect-[4/3]', tone: 'light' },
  vlt: { column: 'md:col-span-6', aspect: 'aspect-[4/3]', tone: 'dark' },
}
