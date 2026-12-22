import { cn } from '@/lib/cn'

/**
 * The oversized hero word. Rendered three times with identical metrics:
 * `back` sits behind the sculpture, `front` repeats only the weave letter in
 * front of it, and `measure` is an invisible copy used to fit the word.
 */
export default function HeroWord({
  lines,
  splitLetters,
  layer,
  weaveIndex,
}: {
  lines: string[]
  splitLetters: boolean
  layer: 'back' | 'front' | 'measure'
  weaveIndex?: number | null
}) {
  const stacked = lines.length > 1
  let letterIndex = 0

  return (
    <span
      aria-hidden="true"
      data-layer={layer}
      className="block w-max whitespace-nowrap font-[800] uppercase leading-[0.8] tracking-[-0.03em] rtl:font-bold rtl:leading-[1.22]"
      style={{ fontSize: layer === 'measure' ? undefined : 'var(--hero-size, 18vw)' }}
    >
      {lines.map((line, lineIndex) => (
        <span
          key={`${line}-${lineIndex}`}
          className={cn(
            'flex overflow-hidden pb-[0.035em] pe-[0.07em]',
            stacked && lineIndex === 1 ? 'justify-end' : 'justify-start',
          )}
        >
          {splitLetters ? (
            Array.from(line).map((char) => {
              const i = letterIndex++
              return (
                <span
                  key={i}
                  data-hero-letter
                  className={cn('inline-block will-change-transform', layer === 'front' && i !== weaveIndex && 'opacity-0')}
                >
                  {char}
                </span>
              )
            })
          ) : (
            // Arabic letters join, so the word animates as one unit.
            <span data-hero-letter className="inline-block will-change-transform">
              {line}
            </span>
          )}
        </span>
      ))}
    </span>
  )
}
