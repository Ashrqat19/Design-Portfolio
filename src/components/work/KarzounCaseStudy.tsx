import { useState } from 'react'
import { useLang } from '@/i18n/useLang'
import type { ProjectId } from '@/content/types'
import { cn, pad } from '@/lib/cn'
import Arrow from '@/components/ui/Arrow'
import ArrowSwap from '@/components/ui/ArrowSwap'
import Reveal from '@/components/ui/Reveal'

/* Karzoun draft (2026-12-26) applied to the preview at Ashrqat's word,
   rebuilt on the site's own tokens/rhythm for consistency with MEDAR and
   the home page: paper/ink/electric/lime, medium weight, shrunk titles,
   hairline meta strip, filled cards, mini badges, unified footer outside.
   The story is speed: an 18-month roadmap compressed into 6 months.
   No real Karzoun screens yet — the Insights chart and module map stay
   clearly labelled illustrative diagrams. No launch claim. */

interface Lap {
  title: string
  saved: string
  body: string
  tags: string[]
}

interface Segment {
  name: string
  bars: number[]
  hot: number
  focus: string
  peak: string
}

const CONTENT = {
  en: {
    eyebrow: 'Karzoun · Omnichannel SaaS · UAE',
    titleLines: ['18 months.', '6 months.', 'Same scope.'],
    lead: 'An 18-month roadmap, compressed into a 6-month launch timeline — 14+ modules, 8 channel integrations and an AI Copilot, designed end to end without losing coherence. This page is built around that one fact: speed was the design problem.',
    labTitle: 'Drag the timeline. Watch the scope refuse to shrink.',
    labHint: 'Every tick inside the bar is a module that still had to ship.',
    monthsLabel: 'months',
    pace: '× the original pace',
    ghostLabel: 'Original plan · 18 mo',
    barCaption: '14+ modules · 8 channels · AI Copilot',
    sliderLabel: 'Timeline in months',
    labNote:
      'Scope was never the problem. Time was. The only way a third of the timeline works is if every shortcut is a system decision — not a one-off screen.',
    meta: [
      ['Role', 'Senior UI/UX Designer'],
      ['Period', 'Nov 2025 — Mar 2026'],
      ['Where', 'UAE · Full-time contract'],
      ['Platform', 'Omnichannel SaaS'],
      ['Owned', 'UX strategy → UI → MVP design system'],
    ],
    stats: [
      ['14+', 'Modules designed end to end.'],
      ['8', 'Channel integrations in one product.'],
      ['4', 'Analytics dashboards, 11 data visualizations.'],
      ['3×', 'The original pace, same scope.'],
    ],
    lapsEyebrow: '01 · How the speed happened',
    lapsTitle: ['How the speed', 'actually happened.'],
    lapsIntro:
      'Not by designing faster screens. By making four decisions early that removed whole categories of future work. Open each lap.',
    savedPrefix: 'Saved',
    laps: [
      {
        title: 'Structure before screens',
        saved: 'rework across every module',
        body: 'I mapped modules, channels and user segments first, so the architecture absorbed the complexity instead of passing it to the user — or back to the team as redesigns later.',
        tags: ['Information architecture', 'Module map', 'Segment model'],
      },
      {
        title: 'An MVP design system built to scale',
        saved: 'designing every module from zero',
        body: 'Reusable components, patterns and states meant new modules inherited consistency by default. This is the main reason a 6-month timeline was realistic at all.',
        tags: ['Components', 'Patterns', 'States'],
      },
      {
        title: 'Analytics that flex by segment',
        saved: 'a separate dashboard per segment',
        body: 'One flexible Insights layout switches analytics views per customer segment — one system, many lenses — across 4 dashboards and 11 data visualizations.',
        tags: ['4 dashboards', '11 visualizations', 'Instant switching'],
      },
      {
        title: 'Prototype to decide faster',
        saved: 'waiting on stakeholder decisions',
        body: 'Interactive prototypes and AI-assisted workflows accelerated exploration and decisions, keeping design ahead of development instead of chasing it.',
        tags: ['Interactive prototypes', 'AI-assisted workflow'],
      },
    ] as Lap[],
    insightsEyebrow: '02 · Flexible Insights',
    insightsTitle: ['One Insights layout,', 'every segment.'],
    insightsIntro:
      'Different customer segments read the same data differently. Instead of a dashboard per segment — the slow path — I designed a flexible Insights layout that switches views instantly. Try the switch.',
    demoTitle: 'Insights — segment view',
    demoSub: 'Same data. Different lens. No duplicated dashboards.',
    days: ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    focusLabel: 'Focus',
    peakLabel: 'Peak',
    segments: [
      { name: 'Retail', bars: [42, 58, 50, 72, 66, 88, 96], hot: 6, focus: 'Conversion by channel', peak: 'Weekend orders' },
      { name: 'F&B', bars: [64, 52, 78, 60, 92, 84, 70], hot: 4, focus: 'Repeat orders', peak: 'Evening rush' },
      { name: 'Services', bars: [36, 48, 44, 58, 54, 68, 62], hot: 5, focus: 'Bookings & retention', peak: 'Mid-month cycle' },
    ] as Segment[],
    insightsCaption: 'Illustrative diagram — real Insights screens coming',
    modulesEyebrow: '03 · The module map',
    modulesTitle: ['14+ modules,', 'one architecture.'],
    modulesIntro:
      'Every module was built from shared patterns, so a new module inherited consistency by default instead of being designed from zero. That inheritance is what made six months realistic.',
    moduleLabel: 'Module',
    moduleLast: '14+ · 8 channels · Copilot',
    modulesCaption: 'Module map diagram — real module names and screens coming',
    decisionsEyebrow: '04 · Key decisions',
    decisionsTitle: ['Three decisions', 'that bought the time.'],
    decisionsIntro: 'Each one removed a whole category of future work — that is where the months came from.',
    decisions: [
      {
        kicker: 'Decision 01',
        title: 'Flexible Insights, not duplicated dashboards',
        text: 'Instant switching between analytics views per segment replaced whole parallel dashboard builds.',
        cls: 'bg-[#5d3fd3] text-white',
        kickerCls: 'text-lime',
        textCls: 'text-white/85',
      },
      {
        kicker: 'Decision 02',
        title: 'System-first modules',
        text: 'Every new module built from shared patterns — speed never had to cost consistency.',
        cls: 'bg-lime text-ink',
        kickerCls: 'text-[#3d0bb8]',
        textCls: 'text-ink/75',
      },
      {
        kicker: 'Decision 03',
        title: 'AI Copilot as a layer, not a page',
        text: 'Assistance woven into workflows instead of isolated in a separate destination users had to find.',
        cls: 'bg-[#17171c] text-white ring-1 ring-white/15',
        kickerCls: 'text-lime',
        textCls: 'text-white/80',
      },
    ],
    outcomeEyebrow: '05 · Outcome',
    outcomeTitle: 'Speed and quality are not opposites.',
    outcomeBody:
      'What I took from Karzoun: with the right system underneath, moving fast is exactly how you protect coherence. The roadmap compressed from 18 months to a 6-month launch timeline — and the platform still felt like one product.',
    unicorn: 'Leadership called me the team’s “unicorn” for fast problem-solving',
    walkthrough: 'Request a full walkthrough',
    prevLabel: 'Previous case',
    backLabel: 'Back to work',
    nextLabel: 'Next case',
  },
  ar: {
    eyebrow: 'Karzoun · SaaS متعددة القنوات · الإمارات',
    titleLines: ['18 شهر.', '6 شهور.', 'نفس النطاق.'],
    lead: 'خارطة طريق 18 شهرًا، اتضغطت في جدول إطلاق 6 شهور — أكثر من 14 وحدة، و8 تكاملات قنوات، وAI Copilot، اتصممت من البداية للنهاية من غير ما تفقد التماسك. الصفحة دي مبنية حوالين حقيقة واحدة: السرعة كانت هي مشكلة التصميم.',
    labTitle: 'اسحبي الـ timeline. وشوفي النطاق رافض يصغر.',
    labHint: 'كل شرطة جوه الشريط وحدة كان لازم تطلع برضه.',
    monthsLabel: 'شهور',
    pace: '× الإيقاع الأصلي',
    ghostLabel: 'الخطة الأصلية · 18 شهر',
    barCaption: 'أكثر من 14 وحدة · 8 قنوات · AI Copilot',
    sliderLabel: 'المدة بالشهور',
    labNote:
      'المشكلة عمرها ما كانت النطاق. المشكلة كانت الوقت. الطريقة الوحيدة إن ثلث الوقت يشتغل هي إن كل اختصار يكون قرار نظام — مش شاشة استثنائية.',
    meta: [
      ['الدور', 'مصممة UI/UX أولى'],
      ['الفترة', 'Nov 2025 — Mar 2026'],
      ['المكان', 'الإمارات · عقد بدوام كامل'],
      ['المنصة', 'SaaS متعددة القنوات'],
      ['المسؤولية', 'استراتيجية UX ← UI ← نظام تصميم MVP'],
    ],
    stats: [
      ['14+', 'وحدة اتصممت من البداية للنهاية.'],
      ['8', 'تكاملات قنوات في منتج واحد.'],
      ['4', 'لوحات تحليلات، 11 تصورًا للبيانات.'],
      ['3×', 'الإيقاع الأصلي، بنفس النطاق.'],
    ],
    lapsEyebrow: '01 · السرعة حصلت إزاي',
    lapsTitle: ['السرعة حصلت', 'إزاي فعليًا.'],
    lapsIntro: 'مش بتصميم شاشات أسرع. بأربع قرارات بدري شالت فئات كاملة من الشغل المستقبلي. افتحي كل لفة.',
    savedPrefix: 'وفّرت',
    laps: [
      {
        title: 'الهيكل قبل الشاشات',
        saved: 'إعادة شغل في كل وحدة',
        body: 'رسمت الوحدات والقنوات وشرائح المستخدمين الأول، عشان المعمارية تمتص التعقيد بدل ما تمرره للمستخدم — أو ترجعه للفريق كإعادة تصميم بعدين.',
        tags: ['هيكلة معلومات', 'خريطة وحدات', 'نموذج شرائح'],
      },
      {
        title: 'نظام تصميم MVP مبني للتوسع',
        saved: 'تصميم كل وحدة من الصفر',
        body: 'مكونات وأنماط وحالات قابلة لإعادة الاستخدام خلت الوحدات الجديدة ترث الاتساق افتراضيًا. وده السبب الأساسي إن جدول الـ 6 شهور كان واقعيًا أصلًا.',
        tags: ['مكونات', 'أنماط', 'حالات'],
      },
      {
        title: 'تحليلات مرنة حسب الشريحة',
        saved: 'لوحة منفصلة لكل شريحة',
        body: 'تخطيط Insights مرن واحد بيبدّل عروض التحليلات حسب شريحة العميل — نظام واحد، عدسات كتير — عبر 4 لوحات و11 تصورًا للبيانات.',
        tags: ['4 لوحات', '11 تصورًا', 'تبديل فوري'],
      },
      {
        title: 'نموذج تفاعلي لقرارات أسرع',
        saved: 'انتظار قرارات أصحاب المصلحة',
        body: 'النماذج التفاعلية وسير عمل مدعوم بالذكاء الاصطناعي سرّعوا الاستكشاف والقرارات، وخلّوا التصميم سابق التطوير بدل ما بيجري وراه.',
        tags: ['نماذج تفاعلية', 'سير عمل بالذكاء الاصطناعي'],
      },
    ] as Lap[],
    insightsEyebrow: '02 · Insights مرنة',
    insightsTitle: ['تخطيط Insights واحد،', 'لكل شريحة.'],
    insightsIntro:
      'شرائح العملاء المختلفة بتقرأ نفس البيانات بطرق مختلفة. بدل لوحة لكل شريحة — الطريق البطيء — صممت تخطيط Insights مرن بيبدّل العروض فورًا. جربي التبديل.',
    demoTitle: 'Insights — عرض الشريحة',
    demoSub: 'نفس البيانات. عدسة مختلفة. من غير تكرار لوحات.',
    days: ['سبت', 'أحد', 'اتنين', 'تلات', 'أربع', 'خميس', 'جمعة'],
    focusLabel: 'التركيز',
    peakLabel: 'الذروة',
    segments: [
      { name: 'تجزئة', bars: [42, 58, 50, 72, 66, 88, 96], hot: 6, focus: 'التحويل حسب القناة', peak: 'طلبات الويك إند' },
      { name: 'مطاعم', bars: [64, 52, 78, 60, 92, 84, 70], hot: 4, focus: 'الطلبات المتكررة', peak: 'زحمة المساء' },
      { name: 'خدمات', bars: [36, 48, 44, 58, 54, 68, 62], hot: 5, focus: 'الحجوزات والاحتفاظ', peak: 'دورة نص الشهر' },
    ] as Segment[],
    insightsCaption: 'رسم توضيحي — شاشات Insights الحقيقية جاية',
    modulesEyebrow: '03 · خريطة الوحدات',
    modulesTitle: ['أكثر من 14 وحدة،', 'معمارية واحدة.'],
    modulesIntro:
      'كل وحدة اتبنت من أنماط مشتركة، فالوحدة الجديدة ورثت الاتساق افتراضيًا بدل ما تتصمم من الصفر. الوراثة دي هي اللي خلت الست شهور واقعية.',
    moduleLabel: 'وحدة',
    moduleLast: '14+ · 8 قنوات · Copilot',
    modulesCaption: 'رسم خريطة الوحدات — أسماء وشاشات الوحدات الحقيقية جاية',
    decisionsEyebrow: '04 · أهم القرارات',
    decisionsTitle: ['ثلاث قرارات', 'اشترت الوقت.'],
    decisionsIntro: 'كل قرار شال فئة كاملة من الشغل المستقبلي — من هنا جت الشهور.',
    decisions: [
      {
        kicker: 'قرار 01',
        title: 'Insights مرنة، مش لوحات مكررة',
        text: 'التبديل الفوري بين عروض التحليلات حسب الشريحة حلّ محل بناء لوحات موازية كاملة.',
        cls: 'bg-[#5d3fd3] text-white',
        kickerCls: 'text-lime',
        textCls: 'text-white/85',
      },
      {
        kicker: 'قرار 02',
        title: 'وحدات مبنية على النظام أولًا',
        text: 'كل وحدة جديدة من أنماط مشتركة — فالسرعة عمرها ما كلفت الاتساق.',
        cls: 'bg-lime text-ink',
        kickerCls: 'text-[#3d0bb8]',
        textCls: 'text-ink/75',
      },
      {
        kicker: 'قرار 03',
        title: 'AI Copilot كطبقة، مش صفحة',
        text: 'مساعدة منسوجة جوه سير العمل بدل عزلها في وجهة منفصلة المستخدم لازم يدور عليها.',
        cls: 'bg-[#17171c] text-white ring-1 ring-white/15',
        kickerCls: 'text-lime',
        textCls: 'text-white/80',
      },
    ],
    outcomeEyebrow: '05 · النتيجة',
    outcomeTitle: 'السرعة والجودة مش ضد بعض.',
    outcomeBody:
      'اللي طلعت بيه من Karzoun: بالنظام الصح تحتك، التحرك بسرعة هو بالظبط اللي بيحمي التماسك. خارطة الطريق اتضغطت من 18 شهرًا لجدول إطلاق 6 شهور — والمنصة فضلت حاسة إنها منتج واحد.',
    unicorn: 'القيادة لقّبتني بـ “unicorn” الفريق لسرعة حل المشكلات',
    walkthrough: 'طلب استعراض كامل',
    prevLabel: 'الحالة السابقة',
    backLabel: 'العودة للأعمال',
    nextLabel: 'الحالة التالية',
  },
} as const

function Eyebrow({ children, dark }: { children: string; dark?: boolean }) {
  return (
    <p className={cn('mono-label flex items-center gap-2.5 font-medium', dark ? 'text-white/60' : 'text-ink/55')}>
      <span aria-hidden="true" className="size-[7px] shrink-0 rounded-full bg-electric" />
      {children}
    </p>
  )
}

function SectionHead({
  eyebrow,
  title,
  intro,
  dark,
}: {
  eyebrow: string
  title: string | readonly string[]
  intro: string
  dark?: boolean
}) {
  const lines = Array.isArray(title) ? title : [title]
  return (
    <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(260px,0.65fr)] lg:gap-10">
      <div>
        <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
        <h3 className="mt-5 text-[clamp(2rem,4.2vw,3.5rem)] font-extrabold uppercase leading-[0.96] tracking-[-0.03em] rtl:leading-[1.25]">
          {lines.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </h3>
      </div>
      <p className={cn('max-w-[52ch] text-[16px] font-medium leading-[1.55] rtl:leading-[1.85]', dark ? 'text-white/65' : 'text-ink/60')}>
        {intro}
      </p>
    </div>
  )
}

export default function KarzounCaseStudy({
  onClose,
  onNavigate,
}: {
  onClose: () => void
  onNavigate: (id: ProjectId) => void
}) {
  const { lang } = useLang()
  const c = CONTENT[lang]
  const [months, setMonths] = useState(6)
  const [lap, setLap] = useState(0)
  const [segment, setSegment] = useState(0)
  const activeSegment = c.segments[segment]

  return (
    <div className="bg-paper font-medium text-ink">
      {/* Hero — the compression story, on the site's dark panel rhythm */}
      <header className="mx-2 mt-4 rounded-[clamp(28px,4vw,48px)] bg-ink py-[clamp(56px,8vw,104px)] text-white md:mx-6">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
          <Eyebrow dark>{c.eyebrow}</Eyebrow>
          <h2
            id="case-title"
            className="mt-6 text-[clamp(2.8rem,6.4vw,5.8rem)] font-[850] uppercase leading-[0.94] tracking-[-0.04em] rtl:leading-[1.2]"
          >
            <span className="block text-white/45">
              <span className="line-through decoration-electric decoration-[0.09em]">{c.titleLines[0].split(' ')[0]}</span>{' '}
              {c.titleLines[0].split(' ').slice(1).join(' ')}
            </span>
            <span className="block">
              <span className="text-lime">{c.titleLines[1].split(' ')[0]}</span> {c.titleLines[1].split(' ').slice(1).join(' ')}
            </span>
            <span className="block">{c.titleLines[2]}</span>
          </h2>
          <p className="mt-8 max-w-[68ch] text-[clamp(1.05rem,1.6vw,1.3rem)] font-medium leading-[1.5] text-white/75 rtl:leading-[1.85]">
            {c.lead}
          </p>

          {/* Compression lab */}
          <div className="mt-12 rounded-[28px] bg-white/[0.06] p-6 ring-1 ring-white/10 md:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="text-[17px] font-medium tracking-[-0.01em]">{c.labTitle}</h3>
              <p className="text-[13.5px] font-medium text-white/55">{c.labHint}</p>
            </div>
            <div className="mt-7 flex flex-wrap items-baseline gap-4">
              <span dir="ltr" className="text-[clamp(2.8rem,5vw,4rem)] font-[650] leading-none tracking-[-0.04em] tabular-nums">
                {months}
              </span>
              <span className="text-[18px] font-medium text-white/60">{c.monthsLabel}</span>
              <span dir="ltr" className="rounded-full bg-electric px-4 py-1.5 text-[14px] font-medium text-white">
                {(18 / months).toFixed(1)}
                {c.pace}
              </span>
            </div>
            <div className="relative mt-10 h-16">
              <span className="mono-label absolute -top-6 end-0 font-medium text-white/45">{c.ghostLabel}</span>
              <div aria-hidden="true" className="absolute inset-0 rounded-[16px] border border-dashed border-white/30" />
              <div
                aria-hidden="true"
                className="absolute inset-y-0 start-0 flex min-w-[120px] items-center gap-1 rounded-[16px] bg-[linear-gradient(90deg,#4318e0,#7a5cff)] px-3 transition-[width] duration-150 ease-linear"
                style={{ width: `${(months / 18) * 100}%` }}
              >
                {Array.from({ length: 14 }).map((_, i) => (
                  <span key={i} className="h-[26px] min-w-[2px] max-w-[7px] flex-1 rounded-[3px] bg-lime/90" />
                ))}
              </div>
            </div>
            <p className="mt-3.5 text-[13.5px] font-medium text-lime">↳ {c.barCaption}</p>
            <input
              type="range"
              min={6}
              max={18}
              step={1}
              value={months}
              aria-label={c.sliderLabel}
              onChange={(e) => setMonths(Number(e.target.value))}
              className="mt-6 h-9 w-full accent-[#b3f401]"
            />
            <div dir="ltr" className="mono-label flex justify-between font-medium text-white/45">
              {[6, 9, 12, 15, 18].map((n) => (
                <span key={n}>{n}</span>
              ))}
            </div>
            <p className="mt-6 max-w-[72ch] text-[15px] font-medium leading-[1.6] text-white/70 rtl:leading-[1.85]">{c.labNote}</p>
          </div>
        </div>
      </header>

      {/* Meta strip + numbers */}
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
        <dl className="mt-14 grid grid-cols-2 border-y border-ink/15 md:mt-[72px] lg:grid-cols-[1fr_1.05fr_1.05fr_1.55fr_0.75fr]">
          {c.meta.map(([label, value], i) => (
            <div
              key={label}
              className={cn(
                'border-ink/15 px-[18px] py-5',
                i > 0 && 'border-s',
                i === 0 && 'ps-0',
                i === 4 && 'col-span-2 border-t lg:col-span-1 lg:border-t-0',
                i === 2 && 'border-s-0 ps-0 lg:border-s lg:ps-[18px]',
              )}
            >
              <dt className="mono-label font-medium text-ink/55">{label}</dt>
              <dd className="mt-3 text-[clamp(1rem,1.25vw,1.125rem)] font-medium leading-[1.35]">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-14 grid gap-px overflow-hidden rounded-[28px] bg-ink/15 ring-1 ring-ink/15 sm:grid-cols-2 lg:grid-cols-4">
          {c.stats.map(([metric, text]) => (
            <div key={metric} className="bg-paper p-8">
              <p dir="ltr" className="text-start text-[clamp(2.6rem,4vw,3.8rem)] font-[650] leading-none tracking-[-0.04em] text-electric">
                {metric}
              </p>
              <p className="mt-5 text-[15px] font-medium leading-[1.55] text-ink/70 rtl:leading-[1.85]">{text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 01 — Laps */}
      <section className="mx-auto max-w-[1440px] px-5 py-[clamp(72px,9vw,120px)] md:px-10 lg:px-16">
        <SectionHead eyebrow={c.lapsEyebrow} title={c.lapsTitle} intro={c.lapsIntro} />
        <div className="mt-14">
          {c.laps.map((item, i) => {
            const open = i === lap
            return (
              <div key={item.title} className={cn('border-t border-ink/15', i === c.laps.length - 1 && 'border-b')}>
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setLap(open ? -1 : i)}
                  className="flex w-full items-center gap-4 py-6 text-start md:gap-6"
                >
                  <span
                    dir="ltr"
                    className={cn(
                      'flex size-6 shrink-0 items-center justify-center rounded-full text-[10.5px] font-medium',
                      open ? 'bg-electric text-white' : 'bg-ink/10 text-ink/60',
                    )}
                  >
                    {pad(i + 1)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className={cn(
                        'block text-[clamp(1.15rem,2vw,1.6rem)] font-medium tracking-[-0.015em]',
                        open ? 'text-ink' : 'text-ink/60',
                      )}
                    >
                      {item.title}
                    </span>
                    <span className="mt-1.5 block text-[13.5px] font-medium text-electric">
                      ↳ {c.savedPrefix}: {item.saved}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'grid size-10 shrink-0 place-items-center rounded-full text-[18px] ring-1 ring-ink/15 transition-transform duration-300',
                      open && 'rotate-45 bg-ink text-white',
                    )}
                  >
                    +
                  </span>
                </button>
                <div className="grid transition-[grid-template-rows] duration-500 ease-expo" style={{ gridTemplateRows: open ? '1fr' : '0fr' }}>
                  <div className="overflow-hidden">
                    <div className="pb-7 ps-10 md:ps-12">
                      <p className="max-w-[62ch] text-[15.5px] font-medium leading-[1.6] text-ink/70 rtl:leading-[1.85]">{item.body}</p>
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <li key={tag} className="rounded-full bg-white px-3.5 py-1.5 text-[12.5px] font-medium ring-1 ring-ink/10">
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* 02 — Insights switcher */}
      <section className="border-t border-ink/10 bg-white py-[clamp(72px,9vw,120px)]">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
          <SectionHead eyebrow={c.insightsEyebrow} title={c.insightsTitle} intro={c.insightsIntro} />
          <div className="mt-14 rounded-[28px] bg-ink p-6 text-white md:p-9">
            <div className="flex flex-wrap items-center justify-between gap-5">
              <div>
                <h4 className="text-[17px] font-medium tracking-[-0.01em]">{c.demoTitle}</h4>
                <p className="mt-1.5 text-[13.5px] font-medium text-white/55">{c.demoSub}</p>
              </div>
              <div className="flex flex-wrap gap-1 rounded-full bg-white/10 p-1">
                {c.segments.map((s, i) => (
                  <button
                    key={s.name}
                    type="button"
                    aria-pressed={i === segment}
                    onClick={() => setSegment(i)}
                    className={cn(
                      'min-h-10 rounded-full px-4 text-[13.5px] font-medium transition-colors',
                      i === segment ? 'bg-lime text-ink' : 'text-white/65 hover:text-white',
                    )}
                  >
                    {s.name}
                  </button>
                ))}
              </div>
            </div>
            <div aria-hidden="true" className="mt-9 grid h-[190px] grid-cols-7 items-end gap-2 border-b border-white/15 px-1 md:gap-3">
              {activeSegment.bars.map((h, i) => (
                <div key={i} className="flex h-full flex-col items-center justify-end gap-2.5">
                  <div
                    className={cn('w-full max-w-[52px] rounded-t-[8px] transition-[height] duration-500 ease-expo', i === activeSegment.hot ? 'bg-lime' : 'bg-[#7a5cff]')}
                    style={{ height: `${h}%` }}
                  />
                  <span className="mono-label pb-2 font-medium text-white/45">{c.days[i]}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-[14px] font-medium text-white/60">
              <span>
                {c.focusLabel}: <strong className="font-medium text-white">{activeSegment.focus}</strong>
              </span>
              <span>
                {c.peakLabel}: <strong className="font-medium text-white">{activeSegment.peak}</strong>
              </span>
            </div>
            <p className="mono-label mt-6 font-medium text-white/40">{c.insightsCaption}</p>
          </div>
        </div>
      </section>

      {/* 03 — Module map */}
      <section className="mx-auto max-w-[1440px] px-5 py-[clamp(72px,9vw,120px)] md:px-10 lg:px-16">
        <SectionHead eyebrow={c.modulesEyebrow} title={c.modulesTitle} intro={c.modulesIntro} />
        <div aria-hidden="true" className="mt-14 grid grid-cols-4 gap-2.5 lg:grid-cols-7">
          {Array.from({ length: 13 }).map((_, i) => (
            <div key={i} className="flex min-h-[92px] flex-col justify-between gap-3 rounded-[18px] bg-white p-4 ring-1 ring-ink/10">
              <span className={cn('h-2 w-[26px] rounded-full', (i + 1) % 3 === 0 ? 'bg-lime ring-1 ring-ink/15' : 'bg-electric')} />
              <span dir="ltr" className="mono-label text-start font-medium text-ink/45">
                {c.moduleLabel} {pad(i + 1)}
              </span>
            </div>
          ))}
          <div className="flex min-h-[92px] flex-col justify-between gap-3 rounded-[18px] bg-electric p-4 text-white">
            <span className="h-2 w-[26px] rounded-full bg-lime" />
            <span dir="ltr" className="mono-label text-start font-medium text-white/85">
              {c.moduleLast}
            </span>
          </div>
        </div>
        <p className="mono-label mt-6 font-medium text-ink/45">{c.modulesCaption}</p>
      </section>

      {/* 04 — Decisions */}
      <section className="mx-2 rounded-[clamp(28px,4vw,48px)] bg-ink py-[clamp(72px,9vw,120px)] text-white md:mx-6">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
          <SectionHead eyebrow={c.decisionsEyebrow} title={c.decisionsTitle} intro={c.decisionsIntro} dark />
          <div className="mt-14 grid gap-4 lg:grid-cols-3">
            {c.decisions.map((d, i) => (
              <Reveal key={d.kicker} delay={i * 0.08} className={cn('flex min-h-[320px] flex-col rounded-[36px] p-8 lg:min-h-[400px]', d.cls)}>
                <p className={cn('mono-label font-medium', d.kickerCls)}>{d.kicker}</p>
                <div className="mt-auto pt-20">
                  <h4 className="flex min-h-[2.1em] items-end text-[clamp(1.2rem,1.7vw,1.55rem)] font-bold uppercase leading-[1.06] tracking-[-0.018em] rtl:leading-[1.4]">
                    {d.title}
                  </h4>
                  <p className={cn('mt-3.5 text-[15px] font-medium leading-[1.55] rtl:leading-[1.85]', d.textCls)}>{d.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — Outcome + navigation */}
      <section className="mx-auto max-w-[1440px] px-5 py-[clamp(72px,9vw,120px)] md:px-10 lg:px-16">
        <div className="rounded-[36px] bg-electric p-8 text-white md:p-12">
          <Eyebrow dark>{c.outcomeEyebrow}</Eyebrow>
          <h3 className="mt-5 max-w-[20ch] text-[clamp(2rem,4.2vw,3.5rem)] font-extrabold uppercase leading-[0.96] tracking-[-0.03em] rtl:leading-[1.3]">
            {c.outcomeTitle}
          </h3>
          <p className="mt-7 max-w-[68ch] text-[16.5px] font-medium leading-[1.6] text-white/85 rtl:leading-[1.9]">{c.outcomeBody}</p>
          <p className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-white/15 px-5 py-2.5 text-[14px] font-medium ring-1 ring-white/25">
            <span aria-hidden="true" className="text-lime">✦</span>
            {c.unicorn}
          </p>
          <div>
            <a
              href="mailto:ashrqat.m19@gmail.com?subject=Karzoun%20walkthrough"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-lime px-7 py-3.5 text-[15px] font-medium text-ink transition-transform hover:-translate-y-0.5"
            >
              {c.walkthrough}
              <Arrow direction="up-right" />
            </a>
          </div>
        </div>

        <nav aria-label="Case study navigation" className="mt-14 grid gap-4 sm:grid-cols-3">
          <button
            type="button"
            onClick={() => onNavigate('medar')}
            className="group flex flex-col items-start rounded-[20px] border border-ink/15 p-6 text-start transition-colors hover:border-electric"
          >
            <span className="mono-label font-medium text-ink/50">{c.prevLabel}</span>
            <span className="mt-3 inline-flex items-center gap-3 text-2xl font-bold tracking-[-0.02em] group-hover:text-electric">
              <Arrow className="rotate-180 rtl:rotate-0" />
              MEDAR
            </span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex flex-col items-center justify-center rounded-[20px] bg-ink p-6 text-center text-white transition-colors hover:bg-electric"
          >
            <span className="mono-label font-medium">{c.backLabel}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('noto')}
            className="group flex flex-col items-end rounded-[20px] border border-ink/15 p-6 text-end transition-colors hover:border-electric"
          >
            <span className="mono-label font-medium text-ink/50">{c.nextLabel}</span>
            <span className="mt-3 inline-flex items-center gap-3 text-2xl font-bold tracking-[-0.02em] group-hover:text-electric">
              NOTO
              <ArrowSwap />
            </span>
          </button>
        </nav>
      </section>
    </div>
  )
}
