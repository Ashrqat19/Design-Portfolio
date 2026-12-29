export type Lang = 'en' | 'ar'
export type Direction = 'ltr' | 'rtl'
export type NavKey = 'work' | 'about' | 'services' | 'contact'
export type ProjectId = 'medar' | 'karzoun' | 'noto' | 'vlt' | 'easyprep' | 'climate-transformation-partners' | 'idsc-app'
export type ArchiveId = 'chatbot' | 'vitera' | 'social' | 'benna' | 'gadwala' | 'idsc' | 'biko'

export interface Metric {
  /** Small word shown before the number, e.g. "Top". */
  lead?: string
  /** Small word shown after the number, e.g. "Years". */
  trail?: string
  from: number
  to: number
  prefix?: string
  suffix?: string
  text: string
}

export interface ProjectCopy {
  name: string
  /** Shorter display name for the Work card when the full name would wrap. */
  cardName?: string
  category: string
  role: string
  description: string
  highlights: string[]
  sectors?: string[]
}

export interface Content {
  dir: Direction
  nav: {
    items: Record<NavKey, string>
    menu: string
    close: string
    language: string
    skip: string
    home: string
    primary: string
  }
  hero: {
    word: string
    /** Two-line arrangement used on small screens (Latin only). */
    stack?: [string, string]
    /** Shorter single word used on small screens when the script cannot be split (Arabic). */
    compactWord?: string
    /** Letter index that passes in front of the sculpture. */
    weaveIndex?: number
    srTitle: string
    label: string
    available: string
    location: string
    lines: string[]
    statement: string
    ctaPrimary: string
    ctaSecondary: string
    ctaCv: string
    /** Copy for the ?draft=hero-portrait hero variant only. */
    portraitDraft: {
      name: string
      titleLines: string[]
      intro: string
      cta: string
    }
    /** Copy for the ?draft=hero-character hero variant only. */
    characterDraft: {
      eyebrow: string
      headlineLines: string[]
      intro: string
      cta: string
      characterAlt: string
      miniCharacterAlt: string
      designerCharacterAlt: string
    }
  }
  intro: {
    label: string
    headline: string[]
    lead: string
    paragraphs: string[]
    signature: string
  }
  services: {
    label: string
    headline: string[]
    sub: string
    capabilities: string
    items: { title: string; description: string; capabilities: string[] }[]
  }
  work: {
    label: string
    headline: string[]
    sub: string
    viewCase: string
    comingSoon: string
    comingSoonNote: string
    view: string
    placeholder: string
    role: string
    highlights: string
    sectors: string
    projects: Record<ProjectId, ProjectCopy>
    archive: {
      label: string
      title: string
      note: string
      viewAll: string
      items: Record<ArchiveId, { name: string; discipline: string }>
    }
  }
  caseStudy: {
    back: string
    next: string
    overview: string
    role: string
    scope: string
    sectors: string
    status: string
    statusTitle: string
    statusText: string
    request: string
    requestSubject: string
  }
  achievements: {
    label: string
    items: Metric[]
    profile: string
  }
  about: {
    label: string
    headline: string[]
    lead: string
    paragraphs: string[]
    toolsLabel: string
    tools: { category: string; items: string[] }[]
    portraitAlt: string
    caption: string
    hint: string
    ring: string
    hi: string
  }
  approach: {
    label: string
    headline: string[]
    sub: string
    steps: { title: string; text: string }[]
  }
  testimonials: {
    label: string
    headline: string[]
    sub: string
    placeholder: string
    slots: { quote: string; name: string; role: string }[]
    share: string
    shareCta: string
    shareSubject: string
    prev: string
    next: string
    region: string
  }
  contact: {
    label: string
    headline: string[]
    statement: string[]
    cta: string
    ctaSubject: string
    email: string
    copy: string
    copied: string
    social: string
    backToTop: string
    rights: string
    localTime: string
    city: string
    available: string
  }
  curtain: string
}
