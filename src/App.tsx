import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import LanguageProvider from '@/i18n/LanguageProvider'
import useCaseRoute from '@/hooks/useCaseRoute'
import { startSmoothScroll } from '@/lib/scroll'
import Nav from '@/components/nav/Nav'
import Hero from '@/components/hero/Hero'
import HeroPortraitDraft from '@/components/hero/HeroPortraitDraft'
import HeroCharacterDraft from '@/components/hero/HeroCharacterDraft'
import Intro from '@/components/sections/Intro'
import Services from '@/components/sections/Services'
import Work from '@/components/sections/Work'
import Achievements from '@/components/sections/Achievements'
import WorkedWith from '@/components/sections/WorkedWith'
import About from '@/components/sections/About'
import Approach from '@/components/sections/Approach'
import Testimonials from '@/components/sections/Testimonials'
import Contact from '@/components/sections/Contact'
import SiteFooter from '@/components/sections/SiteFooter'
import CaseStudy from '@/components/work/CaseStudy'
import LanguageCurtain from '@/components/LanguageCurtain'

// Temporarily hidden 2027-01-02 until real testimonials are recovered.
// Flip to true to restore; daily reminder runs alongside Shared Patterns.
const SHOW_TESTIMONIALS = false

function Site() {
  const caseStudy = useCaseRoute()
  // Draft hero variants, visible only behind their ?draft= flags.
  const draftHero =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('draft')
      : null
  const portraitDraftHero = draftHero === 'hero-portrait'
  const characterDraftHero =
    draftHero === 'hero-character' ||
    draftHero === 'hero-character-old' ||
    draftHero === 'hero-mini' ||
    draftHero === 'hero-designer'

  useEffect(() => startSmoothScroll(), [])

  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        {characterDraftHero ? (
          <HeroCharacterDraft
            variant={
              draftHero === 'hero-mini'
                ? 'mini'
                : draftHero === 'hero-designer'
                  ? 'designer'
                  : draftHero === 'hero-character-old'
                    ? 'character-old'
                    : 'character'
            }
          />
        ) : portraitDraftHero ? (
          <HeroPortraitDraft />
        ) : (
          <Hero />
        )}
        <Intro flatTop={portraitDraftHero || characterDraftHero} />
        <Achievements />
        <WorkedWith />
        <Work onOpen={caseStudy.open} />
        <Services />
        <About />
        <Approach />
        {SHOW_TESTIMONIALS && <Testimonials />}
        <Contact />
      </main>
      <SiteFooter />
      <CaseStudy id={caseStudy.id} onClose={caseStudy.close} onNavigate={caseStudy.open} />
      <LanguageCurtain />
    </>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <MotionConfig reducedMotion="user">
        <Site />
      </MotionConfig>
    </LanguageProvider>
  )
}
