import { useLang } from '@/i18n/useLang'
import dxwand from '@/assets/logos/dxwand.webp'
import vodafone from '@/assets/logos/vodafone.webp'
import ministryAgriculture from '@/assets/logos/ministry-of-agriculture-egypt.webp'
import ministryCommunications from '@/assets/logos/ministry-of-communications-egypt.webp'
import idsc from '@/assets/logos/idsc-egypt.webp'
import ministryJusticeEgypt from '@/assets/logos/ministry-of-justice-egypt.webp'
import efgHermes from '@/assets/logos/efg-hermes.webp'
import egyptPost from '@/assets/logos/egypt-post.webp'
import ministryJusticeQatar from '@/assets/logos/ministry-of-justice-qatar.webp'
import ministryElectricityKuwait from '@/assets/logos/ministry-of-electricity-water-kuwait.webp'
import larsa from '@/assets/logos/larsa.webp'
import omanVision from '@/assets/logos/oman-vision-2040.webp'
import arenaCapital from '@/assets/logos/arena-capital.webp'
import kailab from '@/assets/logos/kailab.webp'
import tamkeenHub from '@/assets/logos/tamkeen-hub.webp'
import djedStudio from '@/assets/logos/djed-studio.webp'
import minaExcellence from '@/assets/logos/mina-excellence.webp'

// Real logos from Ashrqat's Framer portfolio About marquee.
// Divider style from her reference: grid cells, thin lines, small diamond
// nodes at intersections — on light paper (not dark), marquee kept.
// Logos rest grayscale and appear in colour on hover.
const COMPANIES = [
  { name: 'DXwand', src: dxwand },
  { name: 'Vodafone', src: vodafone },
  { name: 'Ministry of Agriculture and Land Reclamation, Egypt', src: ministryAgriculture },
  { name: 'Ministry of Communications and Information Technology, Egypt', src: ministryCommunications },
  { name: 'Information and Decision Support Center, Egypt', src: idsc },
  { name: 'Ministry of Justice, Egypt', src: ministryJusticeEgypt },
  { name: 'EFG Hermes', src: efgHermes },
  { name: 'Egypt Post', src: egyptPost },
  { name: 'Ministry of Justice, Qatar', src: ministryJusticeQatar },
  { name: 'Ministry of Electricity and Water, Kuwait', src: ministryElectricityKuwait },
  { name: 'LARSA Information Technology', src: larsa },
  { name: 'Oman Vision 2040', src: omanVision },
  { name: 'Arena Capital', src: arenaCapital },
  { name: 'KAILAB', src: kailab },
  { name: 'Tamkeen Hub', src: tamkeenHub },
  { name: 'Djed Design Studio', src: djedStudio },
  { name: 'Mina Excellence', src: minaExcellence },
]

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
        <ul className="flex w-max animate-[worked-with-ticker_70s_linear_infinite] items-stretch border-y border-electric/25 group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:animate-none">
          {row.map((company, i) => (
            <li
              key={`${company.name}-${i}`}
              aria-hidden={i >= COMPANIES.length || undefined}
              className="group/cell relative flex w-[240px] shrink-0 items-center justify-center border-s border-electric/25 px-6 py-10 first:border-s-0 md:w-[320px] md:px-8 md:py-12"
            >
              {i > 0 && (
                <>
                  <Diamond className="-left-[5px] -top-[5px]" />
                  <Diamond className="-left-[5px] -bottom-[5px]" />
                </>
              )}
              <img
                src={company.src}
                alt={i >= COMPANIES.length ? '' : company.name}
                loading="lazy"
                className="h-20 w-auto max-w-[190px] object-contain opacity-60 grayscale transition-[filter,opacity] duration-500 ease-out group-hover/cell:opacity-100 group-hover/cell:grayscale-0 group-focus-within/cell:opacity-100 group-focus-within/cell:grayscale-0 motion-reduce:transition-none md:h-24 md:max-w-[230px]"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
