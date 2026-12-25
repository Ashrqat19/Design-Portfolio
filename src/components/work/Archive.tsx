import { useEffect, useRef, useState } from 'react'
import { useLang } from '@/i18n/useLang'
import { ARCHIVE } from '@/content/projects'
import { PREVIOUS_PORTFOLIO } from '@/content/links'
import type { ArchiveId } from '@/content/types'
import { gsap } from '@/lib/gsap'
import { cn, pad } from '@/lib/cn'
import ArrowSwap from '@/components/ui/ArrowSwap'
import Reveal from '@/components/ui/Reveal'

/** Earlier work from the previous portfolio, with a pointer-following preview on desktop. */
export default function Archive() {
  const { t } = useLang()
  const [hovered, setHovered] = useState<ArchiveId | null>(null)
  const [expanded, setExpanded] = useState<ArchiveId | null>(null)
  const list = useRef<HTMLUListElement>(null)
  const preview = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const area = list.current
    const card = preview.current
    if (!area || !card) return
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const xTo = gsap.quickTo(card, 'x', { duration: 0.7, ease: 'power3.out' })
    const yTo = gsap.quickTo(card, 'y', { duration: 0.7, ease: 'power3.out' })
    const clampX = (x: number) => Math.min(Math.max(x, 190), window.innerWidth - 190)
    const clampY = (y: number) => Math.min(Math.max(y, 150), window.innerHeight - 150)
    const onMove = (e: PointerEvent) => {
      xTo(clampX(e.clientX))
      yTo(clampY(e.clientY))
    }
    const onEnter = (e: PointerEvent) => gsap.set(card, { x: clampX(e.clientX), y: clampY(e.clientY) })
    area.addEventListener('pointermove', onMove)
    area.addEventListener('pointerenter', onEnter)
    return () => {
      area.removeEventListener('pointermove', onMove)
      area.removeEventListener('pointerenter', onEnter)
    }
  }, [])

  const onRowFocus = (id: ArchiveId, el: HTMLElement) => {
    setHovered(id)
    const card = preview.current
    if (!card || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const r = el.getBoundingClientRect()
    const rtl = document.documentElement.dir === 'rtl'
    gsap.to(card, {
      x: Math.min(Math.max(rtl ? r.left + 220 : r.right - 220, 190), window.innerWidth - 190),
      y: Math.min(Math.max(r.top + r.height / 2, 150), window.innerHeight - 150),
      duration: 0.5,
      ease: 'power3.out',
    })
  }

  return (
    <div className="mt-28 md:mt-44">
      <Reveal className="flex flex-wrap items-end justify-between gap-6 border-b border-ink/15 pb-8">
        <div>
          <p className="mono-label text-ink/50">
            {t.work.archive.label} — <span dir="ltr">{pad(ARCHIVE.length)}</span>
          </p>
          <h3 className="mt-3 text-[clamp(1.21rem,2.28vw,2.14rem)] font-[800] uppercase leading-[0.94] tracking-[-0.02em] rtl:font-bold rtl:leading-[1.3]">
            {t.work.archive.title}
          </h3>
          <p className="mt-3 text-[13.2px] text-ink/60">{t.work.archive.note}</p>
        </div>
        <a
          href={`${PREVIOUS_PORTFOLIO}/projects`}
          target="_blank"
          rel="noreferrer"
          className="group mono-label inline-flex items-center gap-2 border-b border-ink/30 pb-1.5 transition-colors hover:border-electric hover:text-electric"
        >
          {t.work.archive.viewAll}
          <ArrowSwap direction="up-right" />
        </a>
      </Reveal>

      <ul ref={list} onPointerLeave={() => setHovered(null)}>
        {ARCHIVE.map((item, i) => {
          const copy = t.work.archive.items[item.id]
          return (
            <li key={item.id} className="border-b border-ink/15">
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                aria-expanded={expanded === item.id}
                onPointerEnter={() => setHovered(item.id)}
                onFocus={(e) => onRowFocus(item.id, e.currentTarget)}
                onBlur={() => setHovered(null)}
                onClick={(e) => {
                  if (window.matchMedia('(hover: none)').matches && expanded !== item.id) {
                    e.preventDefault()
                    setExpanded(item.id)
                  }
                }}
                className={cn(
                  'group grid grid-cols-[4rem_1fr_auto] items-center gap-4 px-2 py-4 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vivid md:grid-cols-[4rem_1fr_1fr_auto] md:gap-6 md:py-6',
                  (hovered === item.id || expanded === item.id) && 'bg-vivid/[0.04]',
                )}
              >
                <img
                  src={item.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="size-16 rounded-xl object-cover md:hidden"
                />
                <span dir="ltr" className="mono-label hidden text-ink/40 md:block">
                  {pad(i + 1)}
                </span>
                <span className="min-w-0">
                  <span className="block text-[clamp(0.79rem,1.58vw,1.58rem)] md:truncate font-semibold tracking-[0.03em] transition-[translate,color] duration-500 ease-expo group-hover:translate-x-2 group-hover:text-vivid rtl:group-hover:-translate-x-2">
                    {copy.name}
                  </span>
                  <span className="mono-label mt-1 block text-ink/50 md:hidden">{copy.discipline}</span>
                </span>
                <span className="mono-label hidden text-ink/55 md:block">{copy.discipline}</span>
                <span className="grid size-10 place-items-center rounded-full border border-ink/15 transition-colors duration-300 group-hover:border-vivid group-hover:bg-vivid group-hover:text-white md:size-12">
                  <ArrowSwap direction="up-right" />
                </span>
              </a>
              <div
                className={cn(
                  'grid transition-[grid-template-rows] duration-500 ease-expo md:hidden',
                  expanded === item.id ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                )}
              >
                <div className="overflow-hidden">
                  <a href={item.href} target="_blank" rel="noreferrer" tabIndex={expanded === item.id ? 0 : -1} className="block px-2 pb-5">
                    <img src={item.image} alt={copy.name} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-[20px] object-cover" />
                    <span className="mono-label mt-3 inline-flex items-center gap-2 text-vivid">
                      {copy.discipline}
                      <ArrowSwap direction="up-right" />
                    </span>
                  </a>
                </div>
              </div>
            </li>
          )
        })}
      </ul>

      <div
        ref={preview}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-40 hidden md:block"
      >
        <div
          className={cn(
            'relative -ml-[170px] -mt-[128px] aspect-[4/3] w-[340px] overflow-hidden rounded-[20px] bg-chrome shadow-[0_30px_60px_-20px_rgba(17,17,17,0.45)] transition-[opacity,scale,rotate] duration-500 ease-expo',
            hovered ? 'scale-100 rotate-[-2deg] opacity-100' : 'scale-75 rotate-0 opacity-0',
          )}
        >
          {ARCHIVE.map((item) => (
            <img
              key={item.id}
              src={item.image}
              alt=""
              loading="lazy"
              decoding="async"
              className={cn(
                'absolute inset-0 h-full w-full object-cover transition-[opacity,scale] duration-700 ease-expo',
                hovered === item.id ? 'scale-100 opacity-100' : 'scale-110 opacity-0',
              )}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
