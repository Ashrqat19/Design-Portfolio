import { useLang } from '@/i18n/useLang'
import { pad } from '@/lib/cn'
import LineReveal from '@/components/ui/LineReveal'
import Reveal from '@/components/ui/Reveal'
import SectionLabel from '@/components/ui/SectionLabel'

export default function Services() {
  const { t } = useLang()

  return (
    <section id="services" data-nav="services" aria-labelledby="services-title" className="relative bg-paper text-ink">
      <div className="mx-auto max-w-[1680px] px-6 py-20 md:px-14 md:py-28 lg:px-20">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-9">
            <SectionLabel index="04" className="text-ink/60">
              {t.services.label}
            </SectionLabel>
            <LineReveal
              id="services-title"
              lines={t.services.headline}
              accentFrom={1}
              accentClass="text-electric"
              className="mt-6 text-[clamp(1.36rem,4.49vw,5.19rem)] font-[800] uppercase leading-[0.88] tracking-[-0.025em] md:mt-9 rtl:font-bold rtl:leading-[1.2]"
            />
          </div>
          <Reveal className="md:col-span-3 md:text-end">
            <p className="mono-label text-ink/50">{t.services.sub}</p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-x-8 gap-y-14 sm:grid-cols-2 md:mt-20 lg:grid-cols-3">
          {t.services.items.map((service, i) => (
            <Reveal
              as="li"
              key={service.title}
              delay={i * 0.06}
              className="group flex min-h-[320px] flex-col border-s border-ink/15 ps-6 md:min-h-[380px] md:ps-8"
            >
              <span dir="ltr" className="mono-label tabular-nums text-electric">
                {pad(i + 1)}
              </span>
              <h3 className="mt-10 max-w-[12ch] text-[clamp(1.55rem,2.4vw,2.35rem)] font-medium leading-[1.08] tracking-[-0.02em] transition-colors duration-500 group-hover:text-electric rtl:leading-[1.35]">
                {service.title}
              </h3>
              <ul className="mt-auto pt-16 text-[13px] leading-[1.55] text-ink/55 rtl:leading-[1.9]">
                {service.capabilities.slice(0, 4).map((capability) => (
                  <li key={capability}>{capability},</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
