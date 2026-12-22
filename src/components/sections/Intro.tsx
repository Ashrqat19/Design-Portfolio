import { useLang } from '@/i18n/useLang'
import { cn, pad } from '@/lib/cn'
import LineReveal from '@/components/ui/LineReveal'
import Reveal from '@/components/ui/Reveal'
import SectionLabel from '@/components/ui/SectionLabel'
import Monogram from '@/components/ui/Monogram'
import IntroGlyph from './IntroGlyph'

const CARD_SURFACES = ['bg-white text-ink ring-1 ring-ink/10', 'bg-card text-ink', 'bg-ink text-white']

export default function Intro() {
  const { t } = useLang()
  const year = new Date().getFullYear()

  return (
    <section
      id="about"
      data-theme="light"
      data-nav="about"
      aria-labelledby="intro-title"
      className="relative z-10 -mt-[100svh] rounded-t-[28px] bg-paper text-ink shadow-[0_-30px_90px_-20px_rgba(10,30,16,0.55)] md:rounded-t-[48px]"
    >
      <div className="mx-auto max-w-[1680px] px-5 pb-24 pt-16 md:px-10 md:pb-36 md:pt-28">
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
          accentFrom={2}
          accentClass="text-vivid"
          className="mt-[56px] mr-0 mb-0 ml-0 text-[clamp(2.6rem,8.6vw,10rem)] font-[800] uppercase leading-[0.88] tracking-[-0.025em] rtl:font-bold rtl:leading-[1.2]"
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
              <p className="text-[clamp(1.4rem,2.4vw,2.5rem)] font-medium leading-[1.18] tracking-[-0.01em] rtl:leading-[1.55]">
                {t.intro.lead}
              </p>
            </Reveal>
            <div className="mt-10 grid gap-6 text-[16px] leading-[1.65] text-ink/65 sm:grid-cols-2 md:mt-14 rtl:leading-[1.9]">
              {t.intro.paragraphs.map((paragraph, i) => (
                <Reveal key={paragraph} delay={0.08 * i}>
                  <p>{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <ul className="mt-20 grid gap-4 md:mt-28 md:grid-cols-3 md:gap-5">
          {t.intro.cards.map((card, i) => (
            <Reveal
              as="li"
              key={card.title}
              delay={i * 0.1}
              className={cn(
                'group relative flex min-h-[400px] flex-col justify-between overflow-hidden rounded-[28px] p-6 transition-transform duration-700 ease-expo hover:-translate-y-2 md:min-h-[500px] md:p-8',
                CARD_SURFACES[i],
              )}
            >
              <div className="flex items-start justify-between">
                <span dir="ltr" className="mono-label opacity-60">
                  {pad(i + 1)} —
                </span>
                <span aria-hidden="true" className="size-2 rounded-full bg-current opacity-40" />
              </div>
              <div className="mx-auto my-8 size-40 md:size-48">
                <IntroGlyph kind={i as 0 | 1 | 2} />
              </div>
              <div>
                <h3 className="text-[clamp(2.6rem,4.8vw,5rem)] font-[800] uppercase leading-[0.86] tracking-[-0.02em] rtl:font-bold rtl:leading-[1.3]">
                  {card.title}
                </h3>
                <p className="mt-4 max-w-[32ch] text-[15px] leading-[1.55] opacity-70 rtl:leading-[1.8]">{card.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
