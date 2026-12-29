import { useCallback, useEffect, useState } from 'react'
import type { ProjectId } from '@/content/types'
import { isComingSoon, isProjectId, isReviewFlag } from '@/content/projects'
import en from '@/content/en'

const SITE = 'https://ashrqatmaher.vercel.app'

const HOME_META = {
  title: 'Ashrqat Maher — UI/UX Designer, Product Builder & Design Engineer',
  description:
    'Ashrqat Maher (اشرقت ماهر) is a UI/UX Designer, Product Builder and Design Engineer in Egypt, open to remote work. 6+ years designing SaaS, ERP and AI products — design systems, Arabic RTL, and AI-assisted design-to-code.',
  url: `${SITE}/`,
}

function parsePath(): ProjectId | null {
  const match = window.location.pathname.match(/^\/work\/([a-z-]+)\/?$/)
  return match && isProjectId(match[1]) ? match[1] : null
}

function parseLegacyHash(): ProjectId | null {
  const match = window.location.hash.match(/^#case\/([a-z-]+)/)
  return match && isProjectId(match[1]) ? match[1] : null
}

function setMeta(selector: string, attr: string, value: string) {
  document.querySelector(selector)?.setAttribute(attr, value)
}

/** Per-page title/meta/canonical/OG so each case study is its own indexable page. */
function applySeo(id: ProjectId | null) {
  const project = id ? en.work.projects[id] : null
  const meta = project
    ? {
        title:
          id && isComingSoon(id) && !isReviewFlag()
            ? `${project.name} — Coming soon | Ashrqat Maher`
            : `${project.name} — ${project.category} | Ashrqat Maher`,
        description: project.description,
        url: `${SITE}/work/${id}`,
      }
    : HOME_META

  document.title = meta.title
  setMeta('meta[name="description"]', 'content', meta.description)
  setMeta('link[rel="canonical"]', 'href', meta.url)
  setMeta('meta[property="og:title"]', 'content', meta.title)
  setMeta('meta[property="og:description"]', 'content', meta.description)
  setMeta('meta[property="og:url"]', 'content', meta.url)
  setMeta('meta[name="twitter:title"]', 'content', meta.title)
  setMeta('meta[name="twitter:description"]', 'content', meta.description)
}

/**
 * Case studies live at real URLs (`/work/<id>`) so each one is its own
 * indexable page. Legacy `#case/<id>` links are replaced with the new URL.
 */
export default function useCaseRoute() {
  const [id, setId] = useState<ProjectId | null>(() => {
    if (typeof window === 'undefined') return null
    const legacy = parseLegacyHash()
    if (legacy) {
      window.history.replaceState({ caseStudy: true }, '', `/work/${legacy}`)
      return legacy
    }
    return parsePath()
  })

  useEffect(() => {
    const sync = () => {
      const legacy = parseLegacyHash()
      if (legacy) {
        window.history.replaceState({ caseStudy: true }, '', `/work/${legacy}`)
        setId(legacy)
        return
      }
      setId(parsePath())
    }
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [])

  useEffect(() => {
    applySeo(id)
  }, [id])

  const open = useCallback((next: ProjectId) => {
    // Coming-soon pages open in full only behind the ?draft=review flag.
    const url = `/work/${next}${isComingSoon(next) && isReviewFlag() ? '?draft=review' : ''}`
    if (parsePath()) window.history.replaceState({ caseStudy: true }, '', url)
    else window.history.pushState({ caseStudy: true }, '', url)
    setId(next)
  }, [])

  const close = useCallback(() => {
    if (window.history.state?.caseStudy) {
      window.history.back()
      return
    }
    window.history.replaceState(null, '', '/')
    setId(null)
  }, [])

  return { id, open, close }
}
