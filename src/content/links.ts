export const EMAIL = 'ashrqat.m19@gmail.com'

export const SOCIALS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ashrqat-maher19/' },
  { label: 'Behance', href: 'https://www.behance.net/ashrqat_maher19' },
  { label: 'Dribbble', href: 'https://dribbble.com/ashrqat_maher19' },
  { label: 'Instagram', href: 'https://www.instagram.com/ashrqat_maher19/' },
] as const

export const UXCEL_PROFILE = 'https://app.uxcel.com/ux/P9ZT8ZUMCKY2'

export const PREVIOUS_PORTFOLIO = 'https://ashrqatmaher-uix.framer.website'

export function mailto(subject?: string) {
  return subject ? `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}` : `mailto:${EMAIL}`
}
