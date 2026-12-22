import type { ProjectId } from '@/content/types'

/** Per-project grid placement and surface; alternating 7/5 then 5/7 columns on large screens. */
export const PROJECT_LAYOUT: Record<ProjectId, { column: string; aspect: string; tone: 'light' | 'dark' }> = {
  medar: { column: 'md:col-span-6 lg:col-span-7', aspect: 'aspect-[4/5] lg:aspect-[7/6]', tone: 'light' },
  karzoun: { column: 'md:col-span-6 lg:col-span-5 lg:mt-44', aspect: 'aspect-[4/5]', tone: 'dark' },
  noto: { column: 'md:col-span-6 lg:col-span-5', aspect: 'aspect-[4/5]', tone: 'light' },
  vlt: { column: 'md:col-span-6 lg:col-span-7 lg:mt-44', aspect: 'aspect-[4/5] lg:aspect-[7/6]', tone: 'dark' },
}
