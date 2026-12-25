import { useLang } from '@/i18n/useLang'

// Sourced from Ashrqat's CV / portfolio only. No logo files exist in the
// repo, so these are typographic wordmarks (grayscale), not fake logos.
const COMPANIES = [
  { name: 'MEDAR', className: 'font-semibold tracking-[0.28em]' },
  { name: 'Karzoun', className: 'font-medium italic tracking-tight' },
  { name: 'DXwand', className: 'font-semibold tracking-tight' },
  { name: 'LARSA', className: 'font-medium tracking-[0.34em]' },
  { name: 'Hamdan Awards', className: 'font-medium tracking-tight' },
  { name: 'Inventor', className: 'font-semibold lowercase tracking-tight' },
  { name: 'Experience IT', className: 'font-medium tracking-wide' },
]

export default function WorkedWith() {
  const { lang } = useLang()
  const label = lang === 'ar' ? 'اشتغلت مع' : 'Worked with'
  const row = [...COMPANIES, ...COMPANIES]

  return (
    <section aria-label={label} data-theme="light" className="relative z-20 overflow-hidden bg-paper text-ink">
      <div className="mx-auto max-w-[1680px] px-5 md:px-10">
        <div className="flex items-center gap-5 border-t border-ink/15 py-6 md:py-7">
          <span className="mono-label shrink-0 text-ink/55">{label}</span>
          <span aria-hidden="true" className="hidden h-px w-10 shrink-0 bg-ink/20 sm:block" />
          <div
            dir="ltr"
            className="group relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
          >
            <ul className="flex w-max animate-[worked-with-ticker_32s_linear_infinite] items-center gap-12 pe-12 group-hover:[animation-play-state:paused] motion-reduce:animate-none md:gap-16 md:pe-16">
              {row.map((company, i) => (
                <li
                  key={`${company.name}-${i}`}
                  aria-hidden={i >= COMPANIES.length || undefined}
                  className={`whitespace-nowrap text-[clamp(1rem,1.6vw,1.35rem)] leading-none text-ink/45 grayscale transition-colors duration-300 hover:text-ink ${company.className}`}
                >
                  {company.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
