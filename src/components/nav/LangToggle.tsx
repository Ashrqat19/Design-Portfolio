import { useLang } from '@/i18n/useLang'
import { cn } from '@/lib/cn'
import type { Lang } from '@/content/types'

const OPTIONS: { code: Lang; label: string }[] = [
  { code: 'ar', label: 'AR' },
  { code: 'en', label: 'EN' },
]

export default function LangToggle({ className }: { className?: string }) {
  const { lang, setLang, t } = useLang()
  return (
    <div role="group" aria-label={t.nav.language} dir="ltr" className={cn('mono-label flex items-center gap-1.5 text-[10.56px]', className)}>
      {OPTIONS.map((option, i) => (
        <span key={option.code} className="flex items-center gap-1.5">
          {i > 0 && (
            <span aria-hidden="true" className="opacity-35">
              /
            </span>
          )}
          <button
            type="button"
            lang={option.code}
            aria-pressed={lang === option.code}
            onClick={() => setLang(option.code)}
            className={cn(
              'relative py-1 transition-opacity duration-300 hover:opacity-100',
              lang === option.code ? 'opacity-100' : 'opacity-45',
            )}
          >
            {option.label}
            <span
              aria-hidden="true"
              className={cn(
                'absolute inset-x-0 -bottom-0.5 h-px origin-left bg-current transition-transform duration-500 ease-expo',
                lang === option.code ? 'scale-x-100' : 'scale-x-0',
              )}
            />
          </button>
        </span>
      ))}
    </div>
  )
}
