import { useId, useState } from 'react'
import { useLang } from '@/i18n/useLang'
import { cn, pad } from '@/lib/cn'
import LineReveal from '@/components/ui/LineReveal'
import Reveal from '@/components/ui/Reveal'
import SectionLabel from '@/components/ui/SectionLabel'

function ServiceRow({
  index,
  title,
  description,
  capabilities,
  capabilitiesLabel,
  open,
  onToggle,
}: {
  index: number
  title: string
  description: string
  capabilities: string[]
  capabilitiesLabel: string
  open: boolean
  onToggle: () => void
}) {
  const id = useId()
  const buttonId = `${id}-button`
  const panelId = `${id}-panel`

  return (
    <li className="border-b border-white/15">
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="group relative grid w-full grid-cols-[2rem_1fr_auto] items-center gap-2.5 py-5 text-start md:grid-cols-[4rem_1fr_auto] md:gap-6 md:py-7"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -inset-x-5 origin-left scale-x-0 bg-white/[0.035] transition-transform duration-700 ease-expo group-hover:scale-x-100 md:-inset-x-10 rtl:origin-right"
          />
          <span
            dir="ltr"
            className={cn(
              'mono-label relative tabular-nums transition-colors duration-300',
              open ? 'text-lime' : 'text-white/65 group-hover:text-lime',
            )}
          >
            {pad(index + 1)}
          </span>
          <span className="relative text-[clamp(0.79rem,2.11vw,2.29rem)] font-[750] uppercase leading-[0.95] tracking-[-0.02em] transition-transform duration-700 ease-expo group-hover:translate-x-3 rtl:font-bold rtl:leading-[1.35] rtl:group-hover:-translate-x-3">
            {title}
          </span>
          <span
            aria-hidden="true"
            className={cn(
              'relative grid size-9 place-items-center rounded-full border transition-[rotate,background-color,border-color,color] duration-500 ease-expo md:size-11',
              open ? 'rotate-45 border-lime bg-lime text-ink' : 'border-white/25 text-white group-hover:border-white',
            )}
          >
            <span className="absolute h-px w-3 bg-current md:w-3.5" />
            <span className="absolute h-3 w-px bg-current md:h-3.5" />
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        inert={!open}
        className={cn(
          'grid transition-[grid-template-rows] duration-700 ease-expo',
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )}
      >
        <div className="overflow-hidden">
          <div
            className={cn(
              'grid gap-6 pb-8 transition-opacity duration-500 md:grid-cols-[4rem_1fr] md:gap-6 md:pb-10',
              open ? 'opacity-100 delay-150' : 'opacity-0',
            )}
          >
            <span aria-hidden="true" className="hidden md:block" />
            <div className="grid gap-6 lg:grid-cols-12 lg:gap-5">
              <p className="text-[clamp(0.84rem,1.19vw,1.1rem)] leading-[1.35] text-white/80 lg:col-span-5 rtl:leading-[1.8]">
                {description}
              </p>
              <div className="lg:col-span-6 lg:col-start-7">
                <p className="mono-label text-white/45">{capabilitiesLabel}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {capabilities.map((capability) => (
                    <li
                      key={capability}
                      className="rounded-full border border-white/20 px-3 py-1.5 text-[11.44px] transition-colors duration-300 hover:border-lime hover:text-lime"
                    >
                      {capability}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </li>
  )
}

export default function Services() {
  const { t } = useLang()
  const [open, setOpen] = useState(0)

  return (
    <section id="services" data-theme="dark" data-nav="services" aria-labelledby="services-title" className="relative bg-ink text-white">
      <div className="mx-auto max-w-[1680px] px-6 py-20 md:px-14 lg:px-20 md:py-28">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-9">
            <SectionLabel index="04" className="text-white/70">
              {t.services.label}
            </SectionLabel>
            <LineReveal
              id="services-title"
              lines={t.services.headline}
              accentFrom={1}
              accentClass="text-chrome"
              className="mt-6 text-[clamp(1.36rem,4.49vw,5.19rem)] font-[800] uppercase leading-[0.88] tracking-[-0.025em] md:mt-9 rtl:font-bold rtl:leading-[1.2]"
            />
          </div>
          <Reveal className="md:col-span-3 md:text-end">
            <p className="mono-label text-white/55">{t.services.sub}</p>
          </Reveal>
        </div>

        <ul className="mt-12 border-t border-white/15 md:mt-16">
          {t.services.items.map((service, i) => (
            <ServiceRow
              key={service.title}
              index={i}
              title={service.title}
              description={service.description}
              capabilities={service.capabilities}
              capabilitiesLabel={t.services.capabilities}
              open={open === i}
              onToggle={() => setOpen(open === i ? -1 : i)}
            />
          ))}
        </ul>
      </div>
    </section>
  )
}
