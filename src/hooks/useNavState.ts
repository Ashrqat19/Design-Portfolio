import { useEffect, useState } from 'react'
import type { NavKey } from '@/content/types'

export type SurfaceTheme = 'blue' | 'light' | 'dark'

interface NavState {
  theme: SurfaceTheme
  active: NavKey | null
  hidden: boolean
  atTop: boolean
}

/**
 * Reads `data-theme` / `data-nav` from the section under the navigation bar
 * so the nav can recolour itself and highlight the current section.
 */
export default function useNavState(): NavState {
  const [state, setState] = useState<NavState>({ theme: 'blue', active: null, hidden: false, atTop: true })

  useEffect(() => {
    let lastY = window.scrollY
    let frame = 0

    const compute = () => {
      frame = 0
      const y = window.scrollY
      const themeProbe = 34
      const activeProbe = window.innerHeight * 0.45
      let theme: SurfaceTheme = 'blue'
      let active: NavKey | null = null

      // Later sections overlap earlier ones (the hero curtain), so the last match wins.
      document.querySelectorAll<HTMLElement>('[data-theme]').forEach((section) => {
        const rect = section.getBoundingClientRect()
        if (rect.top <= themeProbe && rect.bottom > themeProbe) theme = section.dataset.theme as SurfaceTheme
        if (rect.top <= activeProbe && rect.bottom > activeProbe) active = (section.dataset.nav as NavKey) || null
      })

      const delta = y - lastY
      lastY = y

      setState((prev) => {
        let hidden = prev.hidden
        if (y < 160) hidden = false
        else if (delta > 2) hidden = true
        else if (delta < -2) hidden = false
        const atTop = y < 24
        if (prev.theme === theme && prev.active === active && prev.hidden === hidden && prev.atTop === atTop) {
          return prev
        }
        return { theme, active, hidden, atTop }
      })
    }

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(compute)
    }

    compute()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
    }
  }, [])

  return state
}
