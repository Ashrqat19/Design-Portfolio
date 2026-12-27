import { useLang } from '@/i18n/useLang'
import LineReveal from '@/components/ui/LineReveal'
import Reveal from '@/components/ui/Reveal'
import SectionLabel from '@/components/ui/SectionLabel'
import Monogram from '@/components/ui/Monogram'

export default function Intro({ flatTop = false }: { flatTop?: boolean }) {
  const { t, lang } = useLang()
  const year = new Date().getFullYear()

  return (
    <section
      id="about"
      data-theme="light"
      data-nav="about"
      aria-labelledby="intro-title"
      className={`relative z-10 -mt-[100svh] rounded-t-[28px] bg-paper text-ink md:rounded-t-[48px] ${
        // Draft hero-portrait: no upward shadow, so its solid electric
        // background stays one flat colour right to the bottom edge.
        flatTop ? '' : 'shadow-[0_-30px_90px_-20px_rgba(10,30,16,0.55)]'
      }`}
    >
      <div className="mx-auto max-w-[1680px] px-6 pb-12 pt-16 md:px-14 lg:px-20 md:pb-16 md:pt-24">
        <div className="flex items-center justify-between gap-6">
          <SectionLabel index="01" className="text-ink/70">
            {t.intro.label}
          </SectionLabel>
          <p dir="ltr" className="mono-label hidden text-ink/45 md:block">
            ASHRQAT MAHER® — ©{year}
          </p>
        </div>

        <LineReveal
          id="intro-title"
          lines={t.intro.headline}
          lineClassNames={[
            undefined,
            undefined,
            lang === 'en'
              ? 'whitespace-nowrap text-[clamp(0.98rem,4.85vw,5.65rem)]'
              : 'whitespace-nowrap',
          ]}
          accentFrom={2}
          accentClass="text-vivid"
          className="mt-[56px] mr-0 mb-0 ml-0 text-[clamp(1.64rem,5.27vw,6.13rem)] font-[800] uppercase leading-[0.88] tracking-[-0.025em] rtl:font-bold rtl:leading-[1.2]"
        />

        <div className="mt-14 grid gap-10 md:mt-24 md:grid-cols-12 md:gap-6">
          <Reveal className="md:col-span-4">
            <div className="flex items-center gap-4">
              <span className="grid size-14 shrink-0 place-items-center rounded-full bg-electric text-[30px] text-white">
                <Monogram />
              </span>
              <p className="mono-label max-w-[22ch] text-ink/55">{t.intro.signature}</p>
            </div>
          </Reveal>
          <div className="md:col-span-8 lg:col-span-7 lg:col-start-6">
            <Reveal>
              <p className="text-[clamp(1.23rem,2.11vw,2.2rem)] font-medium leading-[1.18] tracking-[-0.01em] rtl:leading-[1.55]">
                {t.intro.lead}
              </p>
            </Reveal>
            <div className="mt-10 grid gap-6 text-[14.08px] leading-[1.65] text-ink/65 sm:grid-cols-2 md:mt-14 rtl:leading-[1.9]">
              {t.intro.paragraphs.map((paragraph, i) => (
                <Reveal key={paragraph} delay={0.08 * i}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
