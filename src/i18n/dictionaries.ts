import en from '@/content/en'
import ar from '@/content/ar'
import type { Content, Lang } from '@/content/types'

export const dictionaries: Record<Lang, Content> = { en, ar }

export function getDictionary(lang: Lang) {
  return dictionaries[lang]
}
