import { useLang } from '@/i18n/useLang'

// Sourced from Ashrqat's CV / portfolio only. No logo files exist in the
// repo, so these are typographic wordmarks, not fake logos.
// Presented like the Achievements stats (paper, dividers, editorial type)
// while keeping the marquee motion.
const COMPANIES = ['MEDAR', 'Karzoun', 'DXwand', 'LARSA', 'Hamdan Awards', 'Inventor', 'Experience IT']

export default function WorkedWith() {
  const { lang } = useLang()
  const label = lang === 'ar' ? 'اشتغلت مع' : 'Worked with'
  const row = [...COMPANIES, ...COMPANIES]

  return (
    <section aria-label={label} data-theme="light" className="relative z-20 overflow-hidden bg-paper text-ink">
      <div className="mx-auto max-w-[1680px] px-6 md:px-14 lg:px-20">
        <p className="mono-label flex items-center gap-2.5 text-ink/70">
          <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-current" />
          <span>{label}</span>
        </p>
      </div>
      <div className="group relative mt-7 overflow-hidden border-y border-ink/15" dir="ltr">
        <ul className="flex w-max animate-[worked-with-ticker_32s_linear_infinite] items-stretch group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:animate-none">
          {row.map((name, i) => (
            <li
              key={`${name}-${i}`}
              aria-hidden={i >= COMPANIES.length || undefined}
              className="flex w-[240px] shrink-0 items-start border-s border-ink/15 px-6 py-7 first:border-s-0 md:w-[320px] md:px-8 md:py-9"
            >
              <span
                className={`whitespace-nowrap text-[clamp(1.6rem,2.8vw,2.6rem)] font-medium leading-[0.95] tracking-[-0.025em] ${
                  i % 2 === 0 ? 'text-electric' : 'text-ink'
                }`}
              >
                {name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
