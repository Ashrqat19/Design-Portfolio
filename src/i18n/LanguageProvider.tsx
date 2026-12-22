import { useCallback, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import type { Lang } from '@/content/types'
import { ScrollTrigger } from '@/lib/gsap'
import { LanguageContext } from './context'
import { dictionaries } from './dictionaries'

const STORAGE_KEY = 'ashrqat-lang'

function readInitialLang(): Lang {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === 'en' || stored === 'ar') return stored
  } catch {
    // Storage can be unavailable in private modes; fall back to English.
  }
  return 'en'
}

export default function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readInitialLang)
  const [pending, setPending] = useState<Lang | null>(null)
  const timers = useRef<number[]>([])
  const t = dictionaries[lang]

  useLayoutEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.dir = t.dir
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Ignore storage failures.
    }
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(frame)
  }, [lang, t.dir])

  const setLang = useCallback(
    (next: Lang) => {
      if (next === lang || pending) return
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setLangState(next)
        return
      }
      setPending(next)
      timers.current.push(
        window.setTimeout(() => {
          setLangState(next)
          timers.current.push(window.setTimeout(() => setPending(null), 260))
        }, 620),
      )
    },
    [lang, pending],
  )

  const value = useMemo(() => ({ lang, t, dir: t.dir, setLang, pending }), [lang, t, setLang, pending])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
