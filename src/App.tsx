import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import LanguageProvider from '@/i18n/LanguageProvider'
import useCaseRoute from '@/hooks/useCaseRoute'
import { startSmoothScroll } from '@/lib/scroll'
import Nav from '@/components/nav/Nav'
import Hero from '@/components/hero/Hero'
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

function Site() {
  const caseStudy = useCaseRoute()

  useEffect(() => startSmoothScroll(), [])

  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Intro />
        <Achievements />
        <WorkedWith />
        <Work onOpen={caseStudy.open} />
        <Services />
        <About />
        <Approach />
        <Testimonials />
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
