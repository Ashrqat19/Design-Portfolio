import { useId } from 'react'
import { useLang } from '@/i18n/useLang'
import { pad } from '@/lib/cn'
import LineReveal from '@/components/ui/LineReveal'
import Reveal from '@/components/ui/Reveal'
import SectionLabel from '@/components/ui/SectionLabel'
import portrait from '@/assets/portrait-ashrqat.png'

function Portrait() {
  const { t } = useLang()
  const ringId = `ring-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`

  return (
    <figure className="group relative mx-auto w-full max-w-[560px]">
      <div className="relative aspect-[4/5]">
        <div className="absolute inset-0 overflow-hidden rounded-[28px] bg-electric">
          <div aria-hidden="true" className="noise pointer-events-none absolute inset-0 opacity-[0.1]" />
          <svg aria-hidden="true" viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full text-white">
            <g fill="none" stroke="currentColor" strokeOpacity="0.16">
              <circle cx="200" cy="270" r="196" />
              <circle cx="200" cy="270" r="240" strokeDasharray="2 6" />
              <path d="M200 0v500M0 270h400" />
            </g>
          </svg>
          <span
            aria-hidden="true"
            dir="ltr"
            className="absolute -bottom-[0.22em] left-[-0.03em] select-none text-[clamp(8rem,16vw,14rem)] font-[800] leading-none tracking-[-0.04em] text-white/[0.07]"
          >
            AM®
          </span>
          <div className="absolute left-1/2 top-[54%] aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full">
            <img
              src={portrait}
              alt={t.about.portraitAlt}
              width={1000}
              height={1000}
              loading="lazy"
              decoding="async"
              className="portrait-tone h-full w-full object-contain contrast-[1.06] grayscale transition-[filter,scale] duration-[900ms] ease-expo group-hover:scale-[1.04] group-hover:grayscale-0"
            />
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 200 200"
            className="pointer-events-none absolute left-1/2 top-[54%] w-[95%] -translate-x-1/2 -translate-y-1/2 animate-spin-slower text-white"
          >
            <defs>
              <path id={ringId} d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0" />
            </defs>
            <text fill="currentColor" fontFamily="Geist Mono, ui-monospace, monospace" fontSize="6.2" className="uppercase" direction="ltr">
              <textPath href={`#${ringId}`} textLength="552" lengthAdjust="spacing">
                {t.about.ring}
              </textPath>
            </text>
          </svg>
        </div>

        <span
          aria-hidden="true"
          className="absolute z-10 -top-[2.8%] end-[3.9%] grid size-[16.4%] rotate-[-12deg] place-items-center rounded-full bg-lime text-[clamp(17.6px,4.05vw,26.4px)] font-[800] tracking-[-0.02em] text-ink transition-[rotate,scale] duration-700 ease-expo group-hover:rotate-[10deg] group-hover:scale-110"
        >
          {t.about.hi}
        </span>
      </div>

      <figcaption className="mono-label mt-4 flex justify-between gap-4 text-white/50">
        <span>{t.about.caption}</span>
        <span className="hidden [@media(hover:hover)]:inline">{t.about.hint}</span>
      </figcaption>
    </figure>
  )
}

export default function About() {
  const { t } = useLang()

  return (
    <section id="profile" data-theme="dark" data-nav="about" aria-labelledby="about-title" className="relative bg-ink text-white">
      <div className="mx-auto grid max-w-[1680px] gap-16 px-6 py-24 md:px-14 lg:px-20 md:py-36 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <Portrait />
        </Reveal>

        <div className="lg:col-span-7 lg:col-start-6 xl:col-span-6 xl:col-start-7">
          <SectionLabel index="05" className="text-white/70">
            {t.about.label}
          </SectionLabel>
          <LineReveal
            id="about-title"
            lines={t.about.headline}
            accentFrom={1}
            accentClass="text-lime"
            disableInView
            className="mt-8 text-[clamp(1.64rem,4.42vw,5.13rem)] font-[800] uppercase leading-[0.88] tracking-[-0.025em] md:mt-12 rtl:font-bold rtl:leading-[1.25]"
          />
          <Reveal>
            <p className="mt-12 text-[clamp(1.23rem,1.94vw,2.02rem)] font-medium leading-[1.2] tracking-[-0.01em] md:mt-16 rtl:leading-[1.6]">
              {t.about.lead}
            </p>
          </Reveal>
          <div className="mt-8 grid gap-5 text-[14.08px] leading-[1.65] text-white/65 md:grid-cols-2 rtl:leading-[1.9]">
            {t.about.paragraphs.map((paragraph, i) => (
              <Reveal key={paragraph} delay={0.06 * i} className={i === 2 ? 'md:col-span-2' : undefined}>
                <p>{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 md:mt-24">
            <p className="mono-label text-white/50">{t.about.toolsLabel}</p>
            <dl className="mt-6 border-t border-white/15">
              {t.about.tools.map((group, gi) => (
                <Reveal
                  key={group.category}
                  delay={gi * 0.08}
                  className="grid gap-3 border-b border-white/15 py-6 md:grid-cols-[minmax(0,13rem)_1fr] md:items-baseline md:gap-8 md:py-8"
                >
                  <dt className="mono-label text-white/50">
                    <span dir="ltr">{pad(gi + 1)}</span> / {group.category}
                  </dt>
                  <dd className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[clamp(1.76rem,3.34vw,3.34rem)] font-[750] leading-[1.05] tracking-[-0.02em]">
                    {group.items.map((tool, ti) => (
                      <span key={tool} className="inline-flex items-baseline gap-3">
                        <span className="transition-colors duration-300 hover:text-acid">{tool}</span>
                        {ti < group.items.length - 1 && (
                          <span aria-hidden="true" className="font-light text-white/25">
                            /
                          </span>
                        )}
                      </span>
                    ))}
                  </dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
