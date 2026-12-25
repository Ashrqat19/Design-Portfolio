import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useLang } from '@/i18n/useLang'
import { NAV_ORDER } from '@/content/navigation'
import { EMAIL, SOCIALS, mailto } from '@/content/links'
import type { NavKey } from '@/content/types'
import { EASE_EXPO, EASE_QUART } from '@/lib/gsap'
import { setScrollLocked } from '@/lib/scroll'
import { pad } from '@/lib/cn'
import Arrow from '@/components/ui/Arrow'
import LangToggle from './LangToggle'

export default function MobileMenu({
  open,
  onClose,
  onNavigate,
}: {
  open: boolean
  onClose: () => void
  onNavigate: (key: NavKey) => void
}) {
  const { t } = useLang()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    setScrollLocked(true)
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      setScrollLocked(false)
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.menu}
          data-lenis-prevent
          className="fixed inset-0 z-[70] flex flex-col overflow-y-auto bg-electric text-white lg:hidden"
          initial={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.75, ease: EASE_QUART }}
        >
          <div aria-hidden="true" className="noise pointer-events-none absolute inset-0 opacity-[0.08]" />
          <div className="relative flex items-center justify-between px-4 pt-4">
            <span dir="ltr" className="px-1 py-2.5 text-[13.2px] font-semibold tracking-normal">
              ASHRQAT MAHER®
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              className="mono-label flex min-h-11 items-center gap-2.5 px-1 text-[10.56px]"
            >
              {t.nav.close}
              <span aria-hidden="true" className="relative size-3.5">
                <span className="absolute inset-x-0 top-1/2 h-px rotate-45 bg-current" />
                <span className="absolute inset-x-0 top-1/2 h-px -rotate-45 bg-current" />
              </span>
            </button>
          </div>

          <nav aria-label={t.nav.primary} className="relative mt-auto px-4 pb-8 pt-16">
            <ul className="border-t border-white/20">
              {NAV_ORDER.map((key, i) => (
                <li key={key} className="overflow-hidden border-b border-white/20">
                  <motion.a
                    href={`#${key}`}
                    onClick={(e) => {
                      e.preventDefault()
                      onNavigate(key)
                    }}
                    className="flex items-baseline justify-between py-3 text-[clamp(1.86rem,9.41vw,4.07rem)] font-[800] uppercase leading-[0.95] tracking-[-0.02em] rtl:font-bold rtl:leading-[1.35]"
                    initial={{ y: '105%' }}
                    animate={{ y: '0%' }}
                    exit={{ y: '105%' }}
                    transition={{ duration: 0.85, ease: EASE_EXPO, delay: 0.22 + i * 0.06 }}
                  >
                    <span>{t.nav.items[key]}</span>
                    <span dir="ltr" className="mono-label text-white/55">
                      {pad(i + 1)}
                    </span>
                  </motion.a>
                </li>
              ))}
            </ul>

            <motion.div
              className="mt-10 grid gap-8"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: EASE_EXPO, delay: 0.5 }}
            >
              <div className="flex flex-wrap items-end justify-between gap-6">
                <div>
                  <p className="mono-label text-white/55">{t.contact.email}</p>
                  <a href={mailto()} className="mt-1.5 block text-[15.84px] font-semibold tracking-normal">
                    {EMAIL}
                  </a>
                </div>
                <LangToggle />
              </div>
              <ul className="mono-label flex flex-wrap gap-x-6 gap-y-3 text-white/80">
                {SOCIALS.map((social) => (
                  <li key={social.label}>
                    <a href={social.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1.5">
                      {social.label}
                      <Arrow direction="up-right" />
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
