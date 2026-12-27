import { useEffect, useRef, useState } from 'react'
import { useLang } from '@/i18n/useLang'
import { EMAIL, SOCIALS, mailto } from '@/content/links'
import ArrowSwap from '@/components/ui/ArrowSwap'
import Cta from '@/components/ui/Cta'
import LineReveal from '@/components/ui/LineReveal'
import Magnetic from '@/components/ui/Magnetic'
import Reveal from '@/components/ui/Reveal'
import RollText from '@/components/ui/RollText'
import SectionLabel from '@/components/ui/SectionLabel'

export default function Contact({ embedded = false }: { embedded?: boolean }) {
  const { t } = useLang()
  const [copied, setCopied] = useState(false)
  const timer = useRef<number>(0)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = mailto()
    }
  }

  return (
    <section
      id={embedded ? undefined : 'contact'}
      data-theme="light"
      data-nav="contact"
      aria-labelledby={embedded ? undefined : 'contact-title'}
      aria-label={embedded ? t.contact.label : undefined}
      className="relative isolate z-10 -mt-10 overflow-hidden rounded-t-[28px] bg-acid text-white md:-mt-14 md:rounded-t-[48px]"
    >
      <div aria-hidden="true" className="noise pointer-events-none absolute inset-0 opacity-[0.09]" />
      <div className="relative mx-auto max-w-[1680px] px-6 pb-10 pt-16 md:px-14 lg:px-20 md:pb-12 md:pt-24">
        <SectionLabel index="08" className="text-white/70">
          {t.contact.label}
        </SectionLabel>
        <LineReveal
          id={embedded ? undefined : 'contact-title'}
          lines={t.contact.headline}
          accentFrom={1}
          accentClass="text-lime"
          viewportMargin={embedded ? '0px 0px 0px 0px' : undefined}
          className="mt-8 text-[clamp(1.86rem,6.63vw,7.84rem)] font-[800] uppercase leading-[0.86] tracking-[-0.025em] md:mt-12 rtl:font-bold rtl:leading-[1.25]"
        />

        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12 md:items-end">
          <Reveal viewportMargin={embedded ? '0px 0px 0px 0px' : undefined} className="md:col-span-6 lg:col-span-5">
            <p className="text-[clamp(1.1rem,1.67vw,1.58rem)] font-medium leading-[1.3] tracking-[-0.01em] rtl:leading-[1.7]">
              {t.contact.statement[0]}
            </p>
            <p className="mt-4 text-[clamp(1.1rem,1.67vw,1.58rem)] leading-[1.3] tracking-[-0.01em] text-white/70 rtl:leading-[1.7]">
              {t.contact.statement[1]}
            </p>
          </Reveal>
          <Reveal delay={0.1} viewportMargin={embedded ? '0px 0px 0px 0px' : undefined} className="md:col-span-6 md:flex md:justify-end lg:col-start-7">
            <Magnetic strength={0.22}>
              <Cta href={mailto(t.contact.ctaSubject)} variant="light" size="lg">
                {t.contact.cta}
              </Cta>
            </Magnetic>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-10 border-t border-white/20 pt-7 md:mt-14 md:grid-cols-12 md:gap-6 md:pt-8">
          <div className="md:col-span-7">
            <p className="mono-label text-white/60">{t.contact.email}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href={mailto()}
                dir="ltr"
                className="break-all text-[clamp(1.03rem,2.2vw,2.25rem)] font-semibold leading-[1.08] tracking-[-0.015em] underline decoration-white/30 decoration-1 underline-offset-[0.18em] transition-colors duration-300 hover:text-white/70 hover:decoration-white/70"
              >
                {EMAIL}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="mono-label min-h-11 rounded-full border border-white/35 px-5 transition-colors duration-300 hover:bg-white hover:text-acid"
              >
                <span aria-live="polite">{copied ? t.contact.copied : t.contact.copy}</span>
              </button>
            </div>
          </div>
          <div className="md:col-span-4 md:col-start-9">
            <p className="mono-label text-white/60">{t.contact.social}</p>
            <ul className="mt-4 border-t border-white/20">
              {SOCIALS.map((social) => (
                <li key={social.label} className="border-b border-white/20">
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex min-h-12 items-center justify-between text-[15px] font-medium tracking-normal"
                  >
                    <RollText>{social.label}</RollText>
                    <ArrowSwap direction="up-right" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
