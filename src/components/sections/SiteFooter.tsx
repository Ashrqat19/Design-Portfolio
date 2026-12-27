import { useLang } from '@/i18n/useLang'
import useLocalTime from '@/hooks/useLocalTime'
import { scrollToTarget } from '@/lib/scroll'
import ArrowSwap from '@/components/ui/ArrowSwap'
import FitText from '@/components/ui/FitText'
import Magnetic from '@/components/ui/Magnetic'

export default function SiteFooter({ onBackToTop }: { onBackToTop?: () => void }) {
  const { t } = useLang()
  const time = useLocalTime('Africa/Cairo')
  const year = new Date().getFullYear()

  return (
    <footer data-theme="light" data-nav="contact" className="relative isolate z-10 -mt-px overflow-hidden bg-electric text-white">
      <div aria-hidden="true" className="noise pointer-events-none absolute inset-0 opacity-[0.09]" />
      <div className="relative mx-auto max-w-[1680px] px-6 pt-2 md:px-14 md:pt-3 lg:px-20">
        <FitText text="ASHRQAT MAHER®" className="font-[800] uppercase leading-[0.82] tracking-[-0.025em]" />
      </div>
      <div className="relative border-t border-white/20">
        <div className="mono-label relative mx-auto flex max-w-[1680px] flex-wrap items-center justify-between gap-x-8 gap-y-4 px-6 py-5 text-white/75 md:px-14 lg:px-20">
          <p>
            <span dir="ltr">© {year} Ashrqat Maher</span> — {t.contact.rights}
          </p>
          <p className="flex items-center gap-2">
            <span aria-hidden="true" className="size-2 animate-pulse-dot rounded-full bg-acid" />
            {t.contact.available}
          </p>
          <p>
            {t.contact.localTime} — {t.contact.city}{' '}
            <time dir="ltr" className="tabular-nums text-white">
              {time}
            </time>
          </p>
          <Magnetic>
            <button
              type="button"
              onClick={() => (onBackToTop ? onBackToTop() : scrollToTarget(0))}
              className="group mono-label inline-flex min-h-11 items-center gap-3 whitespace-nowrap rounded-full border border-white/35 px-5 transition-colors duration-300 hover:bg-white hover:text-electric"
            >
              {t.contact.backToTop}
              <ArrowSwap direction="up" />
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  )
}
