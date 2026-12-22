import { AnimatePresence, motion } from 'motion/react'
import { useLang } from '@/i18n/useLang'
import { getDictionary } from '@/i18n/dictionaries'
import { EASE_QUART } from '@/lib/gsap'
import Monogram from '@/components/ui/Monogram'

/** Blue wipe that covers the page while the language and reading direction switch. */
export default function LanguageCurtain() {
  const { pending } = useLang()
  return (
    <AnimatePresence>
      {pending && (
        <motion.div
          key="language-curtain"
          aria-hidden="true"
          className="fixed inset-0 z-[80] flex items-center justify-center bg-electric text-white"
          initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.6, ease: EASE_QUART }}
        >
          <div className="noise pointer-events-none absolute inset-0 opacity-[0.09]" />
          <div className="relative flex flex-col items-center gap-5">
            <span className="text-[72px]">
              <Monogram />
            </span>
            <span className="mono-label text-white/80">{getDictionary(pending).curtain}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
