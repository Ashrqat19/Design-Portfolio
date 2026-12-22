import { createContext } from 'react'
import type { Content, Lang } from '@/content/types'

export interface LanguageContextValue {
  lang: Lang
  t: Content
  dir: Content['dir']
  setLang: (next: Lang) => void
  /** Target language while the transition curtain is covering the page. */
  pending: Lang | null
}

// Kept in its own module so editing copy (which hot-reloads the provider) never
// replaces the context object that mounted consumers are subscribed to.
export const LanguageContext = createContext<LanguageContextValue | null>(null)
