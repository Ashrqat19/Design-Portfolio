import { useLang } from '@/i18n/useLang'

// Sourced from Ashrqat's CV / portfolio only. No logo files exist in the
// repo, so these are typographic wordmarks, not fake logos.
// Divider style from her reference: grid cells, thin lines, small diamond
// nodes at intersections — on light paper (not dark), marquee kept.
// Wordmarks rest gray and appear in colour on hover.
const COMPANIES = ['MEDAR', 'Karzoun', 'DXwand', 'LARSA', 'Hamdan Awards', 'Inventor', 'Experience IT']

function Diamond({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute z-10 size-2 rotate-45 border border-electric/50 bg-paper ${className}`}
    />
  )
}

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
      <div className="group relative mt-7 overflow-x-clip py-2" dir="ltr">
        <ul className="flex w-max animate-[worked-with-ticker_32s_linear_infinite] items-stretch border-y border-electric/25 group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:animate-none">
          {row.map((name, i) => (
            <li
              key={`${name}-${i}`}
              aria-hidden={i >= COMPANIES.length || undefined}
              className="group/cell relative flex w-[240px] shrink-0 items-center justify-center border-s border-electric/25 px-6 py-10 first:border-s-0 md:w-[320px] md:px-8 md:py-12"
            >
              {i > 0 && (
                <>
                  <Diamond className="-left-[5px] -top-[5px]" />
                  <Diamond className="-left-[5px] -bottom-[5px]" />
                </>
              )}
              <span
                className={`whitespace-nowrap text-center text-[clamp(1.5rem,2.6vw,2.4rem)] font-medium leading-[0.95] tracking-[-0.025em] text-[#9aa0a6] opacity-70 transition-[color,opacity] duration-500 ease-out group-hover/cell:opacity-100 group-focus-within/cell:opacity-100 motion-reduce:transition-none ${
                  i % 2 === 0
                    ? 'group-hover/cell:text-electric group-focus-within/cell:text-electric'
                    : 'group-hover/cell:text-ink group-focus-within/cell:text-ink'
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
