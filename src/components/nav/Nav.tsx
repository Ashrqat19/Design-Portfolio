import { useCallback, useState, type MouseEvent } from 'react'
import { motion } from 'motion/react'
import useNavState from '@/hooks/useNavState'
import { useLang } from '@/i18n/useLang'
import { NAV_ORDER } from '@/content/navigation'
import type { NavKey } from '@/content/types'
import { scrollToTarget, setScrollLocked } from '@/lib/scroll'
import { cn } from '@/lib/cn'
import RollText from '@/components/ui/RollText'
import LangToggle from './LangToggle'
import MobileMenu from './MobileMenu'

export default function Nav() {
  const { t } = useLang()
  const { theme, active, hidden, atTop } = useNavState()
  const [menuOpen, setMenuOpen] = useState(false)
  const onLight = theme === 'light'

  // Floating pills appear once the page has moved, so the nav stays legible on any surface.
  const pill = atTop
    ? 'px-1 py-2.5'
    : cn(
        'px-4 py-2.5 backdrop-blur-md',
        onLight ? 'bg-paper/85 ring-1 ring-ink/10' : theme === 'dark' ? 'bg-ink/75 ring-1 ring-white/10' : 'bg-deep/70 ring-1 ring-white/15',
      )

  const closeMenu = useCallback(() => setMenuOpen(false), [])

  const navigate = useCallback((key: NavKey) => {
    setScrollLocked(false)
    setMenuOpen(false)
    scrollToTarget(`#${key}`)
  }, [])

  const onLinkClick = (key: NavKey) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    navigate(key)
  }

  return (
    <>
      <a
        href="#main"
        className="mono-label fixed start-4 top-4 z-[90] -translate-y-24 rounded-full bg-acid px-4 py-3 text-white transition-transform focus:translate-y-0"
      >
        {t.nav.skip}
      </a>

      <header
        className={cn(
          'pointer-events-none fixed inset-x-0 top-0 z-50 transition-[translate,color] duration-700 ease-expo',
          onLight ? 'text-ink' : 'text-white',
          hidden && !menuOpen ? '-translate-y-[130%]' : 'translate-y-0',
        )}
      >
        <div className="flex items-center justify-between gap-4 px-6 pt-4 md:px-14 md:pt-5 lg:px-20">
          <a
            href="#top"
            dir="ltr"
            aria-label={t.nav.home}
            onClick={(e) => {
              e.preventDefault()
              scrollToTarget(0)
            }}
            className={cn(
              'group pointer-events-auto rounded-full text-[13.2px] font-semibold tracking-normal transition-[padding,background-color,box-shadow] duration-500',
              pill,
            )}
          >
            <RollText>ASHRQAT MAHER®</RollText>
          </a>

          <nav
            aria-label={t.nav.primary}
            className={cn(
              'pointer-events-auto hidden items-center gap-6 rounded-full transition-[padding,background-color,box-shadow] duration-500 lg:flex',
              pill,
            )}
          >
            <ul className="flex items-center gap-6">
              {NAV_ORDER.map((key) => (
                <li key={key}>
                  <a
                    href={`#${key}`}
                    onClick={onLinkClick(key)}
                    aria-current={active === key ? 'location' : undefined}
                    className="group mono-label flex items-center gap-2 text-[10.56px]"
                  >
                    <span aria-hidden="true" className="relative size-1.5">
                      {active === key && (
                        <motion.span
                          layoutId="nav-active"
                          className={cn('absolute inset-0 rounded-full', onLight ? 'bg-electric' : 'bg-acid')}
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                    </span>
                    <RollText>{t.nav.items[key]}</RollText>
                  </a>
                </li>
              ))}
            </ul>
            <span aria-hidden="true" className="h-3 w-px bg-current opacity-30" />
            <LangToggle />
          </nav>

          <div
            className={cn(
              'pointer-events-auto flex items-center gap-5 rounded-full transition-[padding,background-color] duration-500 lg:hidden',
              pill,
            )}
          >
            <LangToggle />
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="mono-label flex min-h-6 items-center gap-2 text-[10.56px]"
            >
              <span aria-hidden="true" className="flex flex-col gap-[3px]">
                <span className="h-px w-4 bg-current" />
                <span className="h-px w-4 bg-current" />
              </span>
              {t.nav.menu}
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} onNavigate={navigate} />
    </>
  )
}
