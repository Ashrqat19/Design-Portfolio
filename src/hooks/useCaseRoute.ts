import { useCallback, useEffect, useState } from 'react'
import type { ProjectId } from '@/content/types'
import { isProjectId } from '@/content/projects'

function parseHash(): ProjectId | null {
  const match = window.location.hash.match(/^#case\/([a-z]+)/)
  return match && isProjectId(match[1]) ? match[1] : null
}

/** Case studies open as an overlay addressed by `#case/<id>` so links and Back work. */
export default function useCaseRoute() {
  const [id, setId] = useState<ProjectId | null>(() => (typeof window === 'undefined' ? null : parseHash()))

  useEffect(() => {
    const sync = () => setId(parseHash())
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [])

  const open = useCallback((next: ProjectId) => {
    const url = `#case/${next}`
    if (parseHash()) window.history.replaceState({ caseStudy: true }, '', url)
    else window.history.pushState({ caseStudy: true }, '', url)
    setId(next)
  }, [])

  const close = useCallback(() => {
    if (window.history.state?.caseStudy) {
      window.history.back()
      return
    }
    window.history.replaceState(null, '', window.location.pathname + window.location.search)
    setId(null)
  }, [])

  return { id, open, close }
}
