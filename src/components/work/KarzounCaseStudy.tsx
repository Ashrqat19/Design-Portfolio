import { useState } from 'react'
import { useLang } from '@/i18n/useLang'
import type { ProjectId } from '@/content/types'
import { cn, pad } from '@/lib/cn'
import Arrow from '@/components/ui/Arrow'
import ArrowSwap from '@/components/ui/ArrowSwap'
import Reveal from '@/components/ui/Reveal'

/* Karzoun case study, realigned 2026-12-26 to the exact MEDAR rhythm at
   Ashrqat's word ("not same to the medar... another side project"): About
   header on paper -> 01 story cards on dark panel -> 02 paper -> 03 white
   -> 04 system stats -> 05 process -> 06 ink closing with nav inside.
   The speed story stays as content. No real Karzoun screens yet — the
   Insights chart and module map stay labelled illustrative. No launch claim. */

interface Segment {
  name: string
  bars: number[]
  hot: number
  focus: string
  peak: string
}

const CONTENT = {
  en: {
    aboutEyebrow: 'About the project · Omnichannel SaaS · UAE',
    aboutLead:
      'An 18-month roadmap compressed into a 6-month launch timeline — same scope, designed end to end without losing coherence.',
    aboutStatus: 'Full-time contract, Nov 2025 — Mar 2026. Speed was the design problem.',
    meta: [
      ['Role', 'Senior UI/UX Designer'],
      ['Timeline', 'Nov 2025 — Mar 2026'],
      ['Scope', '14+ modules · 8 integrations'],
      ['Focus', 'UX strategy · MVP design system · AI Copilot'],
      ['Status', 'Contract completed'],
    ],
    whatLabel: 'What it is',
    what1:
      'Karzoun is an omnichannel SaaS platform: 14+ modules and 8 channel integrations in one product, with analytics across 4 dashboards and 11 data visualizations. The original roadmap allowed 18 months; the business needed a 6-month launch timeline — with the scope intact.',
    what2:
      'As Senior UI/UX Designer I owned the work end to end, from UX strategy to the MVP design system. The only way a third of the timeline works is if every shortcut is a system decision, not a one-off screen — so the system came first, and speed followed.',
    storyEyebrow: '01 · The story in 30 seconds',
    storyTitle: 'Start here.',
    storyIntro:
      'The whole case in three moves: the plan, the compression, and the system that made the compression possible.',
    story: [
      {
        metric: '18',
        badge: 'Months planned',
        num: '01 — The plan',
        title: 'A full platform, on a normal clock.',
        text: '14+ modules, 8 channel integrations, analytics and an AI Copilot — an omnichannel SaaS platform scoped for an 18-month roadmap.',
        cls: 'bg-[#5d3fd3] text-white',
        badgeCls: 'bg-lime text-ink',
        numCls: 'text-lime',
        textCls: 'text-white/90',
      },
      {
        metric: '6',
        badge: 'Months given',
        num: '02 — The challenge',
        title: 'Same scope. A third of the time.',
        text: 'The launch timeline compressed to 6 months without cutting modules or channels. Designing faster screens was never going to close a 3× gap.',
        cls: 'bg-lime text-ink',
        badgeCls: 'bg-white text-ink',
        numCls: 'text-[#3d0bb8]',
        textCls: 'text-ink/80',
      },
      {
        metric: '14+',
        badge: 'Modules shipped in design',
        num: '03 — The solution',
        title: 'A system, not screens.',
        text: 'Structure first, an MVP design system built to scale, flexible analytics and prototypes to decide faster — four early decisions that removed whole categories of future work.',
        cls: 'bg-[#17171c] text-white ring-1 ring-white/15',
        badgeCls: 'bg-lime text-ink',
        numCls: 'text-lime',
        textCls: 'text-white/80',
      },
    ],
    labEyebrow: '02 · The compression',
    labTitle: ['Drag the timeline.', 'Scope refuses to shrink.'],
    labIntro:
      'Every tick inside the bar is a module that still had to ship. Compress the months and watch what does not move.',
    labHint: 'Every tick is a module that still had to ship.',
    monthsLabel: 'months',
    pace: '× the original pace',
    ghostLabel: 'Original plan · 18 mo',
    barCaption: '14+ modules · 8 channels · AI Copilot',
    sliderLabel: 'Timeline in months',
    labNote:
      'Scope was never the problem. Time was. The only way a third of the timeline works is if every shortcut is a system decision — not a one-off screen.',
    insightsEyebrow: '03 · Flexible Insights',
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
    systemEyebrow: '04 · The system underneath',
    systemTitle: ['Built once.', 'Used everywhere.'],
    systemIntro:
      'Every module was built from shared patterns, so a new module inherited consistency by default instead of being designed from zero. That inheritance is what made six months realistic.',
    stats: [
      ['14+', 'Modules designed end to end.'],
      ['8', 'Channel integrations in one product.'],
      ['4', 'Analytics dashboards, 11 data visualizations.'],
      ['3×', 'The original pace, same scope.'],
    ],
    moduleLabel: 'Module',
    moduleLast: '14+ · 8 channels · Copilot',
    modulesCaption: 'Module map diagram — real module names and screens coming',
    processEyebrow: '05 · Process, compressed',
    processTitle: 'How the speed happened.',
    processIntro:
      'Not by designing faster screens. By making four decisions early that removed whole categories of future work.',
    savedPrefix: 'Saved',
    steps: [
      ['Structure before screens', 'Modules, channels and segments mapped first, so the architecture absorbed the complexity.', 'rework across every module'],
      ['An MVP design system built to scale', 'Reusable components, patterns and states — new modules inherited consistency by default.', 'designing every module from zero'],
      ['Analytics that flex by segment', 'One flexible Insights layout switches views per segment — one system, many lenses.', 'a separate dashboard per segment'],
      ['Prototype to decide faster', 'Interactive prototypes and AI-assisted workflows kept design ahead of development.', 'waiting on stakeholder decisions'],
      ['AI Copilot as a layer, not a page', 'Assistance woven into workflows instead of isolated in a separate destination.', 'a feature users had to find'],
      ['System-first, every time', 'Speed never had to cost consistency — each module started from the foundation.', 'drift between modules'],
    ],
    outcomeEyebrow: '06 · Outcome',
    outcomeTitle: ['Speed and quality', 'are not opposites.'],
    outcomeBody:
      'What I took from Karzoun: with the right system underneath, moving fast is exactly how you protect coherence. The roadmap compressed from 18 months to a 6-month launch timeline — and the platform still felt like one product.',
    unicorn: 'Leadership called me the team’s “unicorn” for fast problem-solving',
    walkthrough: 'Request a full walkthrough',
    prevLabel: 'Previous case',
    backLabel: 'Back to work',
    nextLabel: 'Next case',
  },
  ar: {
    aboutEyebrow: 'عن المشروع · SaaS متعددة القنوات · الإمارات',
    aboutLead: 'خارطة طريق 18 شهرًا اتضغطت في جدول إطلاق 6 شهور — نفس النطاق، اتصمم من البداية للنهاية من غير ما يفقد التماسك.',
    aboutStatus: 'عقد بدوام كامل، Nov 2025 — Mar 2026. السرعة كانت هي مشكلة التصميم.',
    meta: [
      ['الدور', 'مصممة UI/UX أولى'],
      ['الفترة', 'Nov 2025 — Mar 2026'],
      ['النطاق', 'أكثر من 14 وحدة · 8 تكاملات'],
      ['التركيز', 'استراتيجية UX · نظام تصميم MVP · AI Copilot'],
      ['الحالة', 'اكتمل العقد'],
    ],
    whatLabel: 'ما هو المشروع',
    what1:
      'Karzoun منصة SaaS متعددة القنوات: أكثر من 14 وحدة و8 تكاملات قنوات في منتج واحد، وتحليلات عبر 4 لوحات و11 تصورًا للبيانات. خارطة الطريق الأصلية كانت 18 شهرًا؛ والعمل احتاج جدول إطلاق 6 شهور — بالنطاق كاملًا.',
    what2:
      'كمصممة UI/UX أولى كنت مسؤولة عن الشغل من البداية للنهاية، من استراتيجية UX لنظام تصميم MVP. الطريقة الوحيدة إن ثلث الوقت يشتغل هي إن كل اختصار يكون قرار نظام مش شاشة استثنائية — فالنظام جه الأول، والسرعة تبعته.',
    storyEyebrow: '01 · القصة في 30 ثانية',
    storyTitle: 'ابدأ هنا.',
    storyIntro: 'الحالة كلها في ثلاث خطوات: الخطة، والضغط، والنظام اللي خلا الضغط ممكنًا.',
    story: [
      {
        metric: '18',
        badge: 'شهرًا مخططًا',
        num: '01 — The plan',
        title: 'منصة كاملة، على ساعة طبيعية.',
        text: 'أكثر من 14 وحدة، و8 تكاملات قنوات، وتحليلات وAI Copilot — منصة SaaS متعددة القنوات مخططة على خارطة طريق 18 شهرًا.',
        cls: 'bg-[#5d3fd3] text-white',
        badgeCls: 'bg-lime text-ink',
        numCls: 'text-lime',
        textCls: 'text-white/90',
      },
      {
        metric: '6',
        badge: 'شهور متاحة',
        num: '02 — The challenge',
        title: 'نفس النطاق. ثلث الوقت.',
        text: 'جدول الإطلاق اتضغط لـ 6 شهور من غير قص وحدات أو قنوات. تصميم شاشات أسرع عمره ما كان هيقفل فجوة 3×.',
        cls: 'bg-lime text-ink',
        badgeCls: 'bg-white text-ink',
        numCls: 'text-[#3d0bb8]',
        textCls: 'text-ink/80',
      },
      {
        metric: '14+',
        badge: 'وحدة في التصميم',
        num: '03 — The solution',
        title: 'نظام، مش شاشات.',
        text: 'الهيكل الأول، ونظام تصميم MVP مبني للتوسع، وتحليلات مرنة، ونماذج لقرارات أسرع — أربع قرارات بدري شالت فئات كاملة من الشغل المستقبلي.',
        cls: 'bg-[#17171c] text-white ring-1 ring-white/15',
        badgeCls: 'bg-lime text-ink',
        numCls: 'text-lime',
        textCls: 'text-white/80',
      },
    ],
    labEyebrow: '02 · الضغط',
    labTitle: ['اسحبي الـ timeline.', 'النطاق رافض يصغر.'],
    labIntro: 'كل شرطة جوه الشريط وحدة كان لازم تطلع برضه. اضغطي الشهور وشوفي إيه اللي مش بيتحرك.',
    labHint: 'كل شرطة وحدة كان لازم تطلع برضه.',
    monthsLabel: 'شهور',
    pace: '× الإيقاع الأصلي',
    ghostLabel: 'الخطة الأصلية · 18 شهر',
    barCaption: 'أكثر من 14 وحدة · 8 قنوات · AI Copilot',
    sliderLabel: 'المدة بالشهور',
    labNote:
      'المشكلة عمرها ما كانت النطاق. المشكلة كانت الوقت. الطريقة الوحيدة إن ثلث الوقت يشتغل هي إن كل اختصار يكون قرار نظام — مش شاشة استثنائية.',
    insightsEyebrow: '03 · Insights مرنة',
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
    systemEyebrow: '04 · النظام في الأسفل',
    systemTitle: ['اتبنى مرة.', 'واستُخدم في كل مكان.'],
    systemIntro:
      'كل وحدة اتبنت من أنماط مشتركة، فالوحدة الجديدة ورثت الاتساق افتراضيًا بدل ما تتصمم من الصفر. الوراثة دي هي اللي خلت الست شهور واقعية.',
    stats: [
      ['14+', 'وحدة اتصممت من البداية للنهاية.'],
      ['8', 'تكاملات قنوات في منتج واحد.'],
      ['4', 'لوحات تحليلات، 11 تصورًا للبيانات.'],
      ['3×', 'الإيقاع الأصلي، بنفس النطاق.'],
    ],
    moduleLabel: 'وحدة',
    moduleLast: '14+ · 8 قنوات · Copilot',
    modulesCaption: 'رسم خريطة الوحدات — أسماء وشاشات الوحدات الحقيقية جاية',
    processEyebrow: '05 · العملية، مضغوطة',
    processTitle: 'السرعة حصلت إزاي.',
    processIntro: 'مش بتصميم شاشات أسرع. بأربع قرارات بدري شالت فئات كاملة من الشغل المستقبلي.',
    savedPrefix: 'وفّرت',
    steps: [
      ['الهيكل قبل الشاشات', 'الوحدات والقنوات والشرائح اترسمت الأول، فالمعمارية امتصت التعقيد.', 'إعادة شغل في كل وحدة'],
      ['نظام تصميم MVP مبني للتوسع', 'مكونات وأنماط وحالات قابلة لإعادة الاستخدام — الوحدات الجديدة ورثت الاتساق افتراضيًا.', 'تصميم كل وحدة من الصفر'],
      ['تحليلات مرنة حسب الشريحة', 'تخطيط Insights مرن واحد بيبدّل العروض حسب الشريحة — نظام واحد، عدسات كتير.', 'لوحة منفصلة لكل شريحة'],
      ['نموذج تفاعلي لقرارات أسرع', 'النماذج التفاعلية وسير عمل مدعوم بالذكاء الاصطناعي خلّوا التصميم سابق التطوير.', 'انتظار قرارات أصحاب المصلحة'],
      ['AI Copilot كطبقة، مش صفحة', 'مساعدة منسوجة جوه سير العمل بدل عزلها في وجهة منفصلة.', 'ميزة المستخدم لازم يدور عليها'],
      ['النظام أولًا، كل مرة', 'السرعة عمرها ما كلفت الاتساق — كل وحدة بدأت من الأساس.', 'انحراف بين الوحدات'],
    ],
    outcomeEyebrow: '06 · النتيجة',
    outcomeTitle: ['السرعة والجودة', 'مش ضد بعض.'],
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
      <span className="min-w-0">{children}</span>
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
      <div className="min-w-0">
        <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
        <h3 className="mt-5 text-[clamp(2rem,4.2vw,3.5rem)] font-extrabold uppercase leading-[1.02] tracking-[-0.03em] [overflow-wrap:anywhere] rtl:leading-[1.25]">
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
  const [segment, setSegment] = useState(0)
  const activeSegment = c.segments[segment]

  return (
    <div className="overflow-x-clip bg-paper font-medium text-ink">
      {/* About the project — same opening rhythm as MEDAR */}
      <header className="mx-auto max-w-[1440px] px-5 pb-4 pt-12 md:px-10 md:pt-20 lg:px-16">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(300px,0.75fr)] lg:gap-24">
          <div className="min-w-0">
            <Eyebrow>{c.aboutEyebrow}</Eyebrow>
            <h2
              id="case-title"
              dir="ltr"
              className="mt-6 text-start text-[clamp(3.2rem,8.6vw,8rem)] font-[850] uppercase leading-[0.92] tracking-[-0.045em]"
            >
              KARZOUN<span className="text-electric">.</span>
            </h2>
          </div>
          <div className="min-w-0">
            <p className="text-[clamp(1.2rem,1.9vw,1.7rem)] font-medium leading-[1.25] tracking-[-0.015em] rtl:leading-[1.6]">{c.aboutLead}</p>
            <p className="mt-6 flex items-center gap-2.5 text-[13.5px] leading-snug text-ink/60">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-[#58b51f]" />
              <span className="min-w-0">{c.aboutStatus}</span>
            </p>
          </div>
        </div>

        <dl className="mt-14 grid grid-cols-2 border-y border-ink/15 md:mt-[72px] lg:grid-cols-[1fr_1.05fr_1.05fr_1.55fr_0.75fr]">
          {c.meta.map(([label, value], i) => (
            <div
              key={label}
              className={cn(
                'min-w-0 border-ink/15 px-[18px] py-5',
                i > 0 && 'border-s',
                i === 0 && 'ps-0',
                i === 4 && 'col-span-2 border-t lg:col-span-1 lg:border-t-0',
                i === 2 && 'border-s-0 ps-0 lg:border-s lg:ps-[18px]',
              )}
            >
              <dt className="mono-label font-medium text-ink/55">{label}</dt>
              <dd className="mt-3 text-[clamp(1rem,1.25vw,1.125rem)] font-medium leading-[1.35] [overflow-wrap:anywhere]">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-12 md:mt-14">
          <p className="mono-label font-medium text-electric">{c.whatLabel}</p>
          <div className="mt-5 grid gap-8 md:grid-cols-2 md:gap-16 lg:gap-24">
            <p className="text-[clamp(1.05rem,1.35vw,1.2rem)] font-medium leading-[1.55] rtl:leading-[1.9]">{c.what1}</p>
            <p className="text-[clamp(1.05rem,1.35vw,1.2rem)] font-medium leading-[1.55] text-ink/60 rtl:leading-[1.9]">{c.what2}</p>
          </div>
        </div>
      </header>

      {/* 01 — Story in 30 seconds */}
      <section className="mx-2 mt-20 rounded-[clamp(28px,4vw,48px)] bg-ink py-[clamp(72px,9vw,120px)] text-white md:mx-6 md:mt-[132px]">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
          <SectionHead eyebrow={c.storyEyebrow} title={c.storyTitle} intro={c.storyIntro} dark />
          <div className="mt-14 grid gap-4 lg:grid-cols-3">
            {c.story.map((card, i) => (
              <Reveal
                key={card.num}
                delay={i * 0.08}
                className={cn('flex min-h-[400px] min-w-0 flex-col rounded-[36px] p-7 sm:p-8 lg:min-h-[500px]', card.cls)}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <span dir="ltr" className="text-[clamp(3rem,4.4vw,4.25rem)] font-[650] leading-[1] tracking-[-0.045em]">
                    {card.metric}
                  </span>
                  <span className={cn('mono-label mt-2 max-w-full rounded-full px-3.5 py-2 text-center font-medium leading-snug', card.badgeCls)}>
                    {card.badge}
                  </span>
                </div>
                <div className="mt-auto pt-16 lg:pt-24">
                  <p dir="ltr" className={cn('mono-label text-start font-medium', card.numCls)}>
                    {card.num}
                  </p>
                  <h4 className="mt-3.5 flex min-h-[2.2em] items-end text-[clamp(1.2rem,1.7vw,1.55rem)] font-bold uppercase leading-[1.14] tracking-[-0.018em] [overflow-wrap:anywhere] rtl:leading-[1.4]">
                    {card.title}
                  </h4>
                  <p className={cn('mt-3.5 text-[15px] font-medium leading-[1.55] rtl:leading-[1.85]', card.textCls)}>{card.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 02 — The compression lab */}
      <section className="mx-auto max-w-[1440px] px-5 py-[clamp(72px,9vw,120px)] md:px-10 lg:px-16">
        <SectionHead eyebrow={c.labEyebrow} title={c.labTitle} intro={c.labIntro} />
        <div className="mt-12 min-w-0 rounded-[28px] bg-ink p-5 text-white ring-1 ring-ink/10 sm:p-6 md:p-9">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="mono-label font-medium text-lime">{c.barCaption}</p>
            <p className="text-[13.5px] font-medium text-white/55">{c.labHint}</p>
          </div>
          <div className="mt-7 flex flex-wrap items-baseline gap-4">
            <span dir="ltr" className="text-[clamp(2.6rem,5vw,4rem)] font-[650] leading-[1.05] tracking-[-0.04em] tabular-nums">
              {months}
            </span>
            <span className="text-[18px] font-medium text-white/60">{c.monthsLabel}</span>
            <span dir="ltr" className="max-w-full rounded-full bg-electric px-4 py-1.5 text-center text-[14px] font-medium leading-snug text-white">
              {(18 / months).toFixed(1)}
              {c.pace}
            </span>
          </div>
          <div className="relative mt-12 h-16">
            <span className="mono-label absolute -top-6 end-0 max-w-full font-medium text-white/45">{c.ghostLabel}</span>
            <div aria-hidden="true" className="absolute inset-0 rounded-[16px] border border-dashed border-white/30" />
            <div
              aria-hidden="true"
              className="absolute inset-y-0 start-0 flex min-w-[96px] items-center gap-[3px] rounded-[16px] bg-[linear-gradient(90deg,#4318e0,#7a5cff)] px-3 transition-[width] duration-150 ease-linear"
              style={{ width: `${(months / 18) * 100}%` }}
            >
              {Array.from({ length: 14 }).map((_, i) => (
                <span key={i} className="h-[26px] min-w-0 max-w-[7px] flex-1 rounded-[3px] bg-lime/90" />
              ))}
            </div>
          </div>
          <p className="mt-3.5 text-[13.5px] font-medium leading-snug text-lime">↳ {c.barCaption}</p>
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
      </section>

      {/* 03 — Flexible Insights */}
      <section className="border-t border-ink/10 bg-white py-[clamp(72px,9vw,120px)]">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
          <SectionHead eyebrow={c.insightsEyebrow} title={c.insightsTitle} intro={c.insightsIntro} />
          <div className="mt-14 min-w-0 rounded-[28px] bg-ink p-5 text-white sm:p-6 md:p-9">
            <div className="flex flex-wrap items-center justify-between gap-5">
              <div className="min-w-0">
                <h4 className="text-[17px] font-medium leading-snug tracking-[-0.01em]">{c.demoTitle}</h4>
                <p className="mt-1.5 text-[13.5px] font-medium leading-snug text-white/55">{c.demoSub}</p>
              </div>
              <div className="flex max-w-full flex-wrap gap-1 rounded-[24px] bg-white/10 p-1 sm:rounded-full">
                {c.segments.map((s, i) => (
                  <button
                    key={s.name}
                    type="button"
                    aria-pressed={i === segment}
                    onClick={() => setSegment(i)}
                    className={cn(
                      'min-h-10 rounded-full px-3.5 text-[13.5px] font-medium transition-colors',
                      i === segment ? 'bg-lime text-ink' : 'text-white/65 hover:text-white',
                    )}
                  >
                    {s.name}
                  </button>
                ))}
              </div>
            </div>
            <div aria-hidden="true" className="mt-9 grid h-[210px] grid-cols-7 gap-2 border-b border-white/15 px-1 md:gap-3">
              {activeSegment.bars.map((h, i) => (
                <div key={i} className="flex h-full min-w-0 flex-col items-center justify-end gap-2.5">
                  <div className="flex min-h-0 w-full flex-1 items-end justify-center">
                    <div
                      className={cn(
                        'w-full max-w-[52px] rounded-t-[8px] transition-[height] duration-500 ease-expo',
                        i === activeSegment.hot ? 'bg-lime' : 'bg-[#7a5cff]',
                      )}
                      style={{ height: `${h}%` }}
                    />
                  </div>
                  <span className="mono-label pb-2 font-medium text-white/45">{c.days[i]}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-[14px] font-medium leading-snug text-white/60">
              <span className="min-w-0">
                {c.focusLabel}: <strong className="font-medium text-white">{activeSegment.focus}</strong>
              </span>
              <span className="min-w-0">
                {c.peakLabel}: <strong className="font-medium text-white">{activeSegment.peak}</strong>
              </span>
            </div>
            <p className="mono-label mt-6 font-medium leading-relaxed text-white/40">{c.insightsCaption}</p>
          </div>
        </div>
      </section>

      {/* 04 — The system underneath */}
      <section className="mx-auto max-w-[1440px] px-5 py-[clamp(72px,9vw,120px)] md:px-10 lg:px-16">
        <SectionHead eyebrow={c.systemEyebrow} title={c.systemTitle} intro={c.systemIntro} />
        <div className="mt-14 grid gap-px overflow-hidden rounded-[28px] bg-ink/15 ring-1 ring-ink/15 sm:grid-cols-2 lg:grid-cols-4">
          {c.stats.map(([metric, text]) => (
            <div key={metric} className="min-w-0 bg-paper p-6 sm:p-8">
              <p dir="ltr" className="text-start text-[clamp(2.4rem,4vw,3.6rem)] font-[650] leading-[1.05] tracking-[-0.04em] text-electric">
                {metric}
              </p>
              <p className="mt-5 text-[15px] font-medium leading-[1.55] text-ink/70 rtl:leading-[1.85]">{text}</p>
            </div>
          ))}
        </div>
        <div aria-hidden="true" className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
          {Array.from({ length: 13 }).map((_, i) => (
            <div key={i} className="flex min-h-[92px] min-w-0 flex-col justify-between gap-3 rounded-[18px] bg-white p-3.5 ring-1 ring-ink/10 sm:p-4">
              <span className={cn('h-2 w-[26px] shrink-0 rounded-full', (i + 1) % 3 === 0 ? 'bg-lime ring-1 ring-ink/15' : 'bg-electric')} />
              <span dir="ltr" className="mono-label break-words text-start font-medium leading-relaxed text-ink/45">
                {c.moduleLabel} {pad(i + 1)}
              </span>
            </div>
          ))}
          <div className="flex min-h-[92px] min-w-0 flex-col justify-between gap-3 rounded-[18px] bg-electric p-3.5 text-white sm:p-4">
            <span className="h-2 w-[26px] shrink-0 rounded-full bg-lime" />
            <span dir="ltr" className="mono-label break-words text-start font-medium leading-relaxed text-white/85">
              {c.moduleLast}
            </span>
          </div>
        </div>
        <p className="mono-label mt-6 font-medium leading-relaxed text-ink/45">{c.modulesCaption}</p>
      </section>

      {/* 05 — Process, compressed */}
      <section className="border-t border-ink/10 bg-white py-[clamp(72px,9vw,120px)]">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
          <SectionHead eyebrow={c.processEyebrow} title={c.processTitle} intro={c.processIntro} />
          <ol className="mt-14 grid gap-x-10 gap-y-0 sm:grid-cols-2 lg:grid-cols-3">
            {c.steps.map(([title, text, saved], i) => (
              <li key={title} className="min-w-0 border-t border-ink/15 py-7">
                <span dir="ltr" className="mono-label font-medium text-electric">
                  {pad(i + 1)}
                </span>
                <h4 className="mt-4 text-[1.35rem] font-medium leading-snug tracking-[-0.015em] [overflow-wrap:anywhere]">{title}</h4>
                <p className="mt-2 text-[15px] font-medium leading-[1.55] text-ink/65 rtl:leading-[1.85]">{text}</p>
                <p className="mt-3 text-[13.5px] font-medium leading-snug text-electric">
                  ↳ {c.savedPrefix}: {saved}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 06 — Outcome + navigation, same ink closing as MEDAR */}
      <section className="bg-ink py-[clamp(72px,9vw,120px)] text-white">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
          <Eyebrow dark>{c.outcomeEyebrow}</Eyebrow>
          <h3 className="mt-5 text-[clamp(2.2rem,5.4vw,5rem)] font-extrabold uppercase leading-[1] tracking-[-0.03em] [overflow-wrap:anywhere] rtl:leading-[1.3]">
            {c.outcomeTitle.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </h3>
          <p className="mt-8 max-w-[60ch] text-[17px] font-medium leading-[1.6] text-white/75 rtl:leading-[1.9]">{c.outcomeBody}</p>
          <p className="mt-8 flex max-w-full items-center gap-2.5 rounded-[24px] bg-white/15 px-5 py-2.5 text-[14px] font-medium leading-snug ring-1 ring-white/25 sm:inline-flex sm:rounded-full">
            <span aria-hidden="true" className="shrink-0 text-lime">✦</span>
            <span className="min-w-0">{c.unicorn}</span>
          </p>
          <div>
            <a
              href="mailto:ashrqat.m19@gmail.com?subject=Karzoun%20walkthrough"
              className="mt-10 inline-flex max-w-full items-center justify-center gap-3 rounded-full bg-lime px-6 py-3.5 text-center text-[15px] font-medium leading-snug text-ink transition-transform hover:-translate-y-0.5 sm:px-7"
            >
              {c.walkthrough}
              <Arrow direction="up-right" />
            </a>
          </div>

          <nav aria-label="Case study navigation" className="mt-20 grid gap-4 border-t border-white/15 pt-10 sm:grid-cols-3">
            <button
              type="button"
              onClick={() => onNavigate('medar')}
              className="group flex min-w-0 flex-col items-start rounded-[20px] border border-white/15 p-6 text-start transition-colors hover:border-lime"
            >
              <span className="mono-label font-medium text-white/50">{c.prevLabel}</span>
              <span className="mt-3 inline-flex items-center gap-3 text-2xl font-bold tracking-[-0.02em] group-hover:text-lime">
                <Arrow className="rotate-180 rtl:rotate-0" />
                MEDAR
              </span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex min-w-0 flex-col items-center justify-center rounded-[20px] bg-white/10 p-6 text-center transition-colors hover:bg-white hover:text-ink"
            >
              <span className="mono-label font-medium">{c.backLabel}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('noto')}
              className="group flex min-w-0 flex-col items-end rounded-[20px] border border-white/15 p-6 text-end transition-colors hover:border-lime"
            >
              <span className="mono-label font-medium text-white/50">{c.nextLabel}</span>
              <span className="mt-3 inline-flex items-center gap-3 text-2xl font-bold tracking-[-0.02em] group-hover:text-lime">
                NOTO
                <ArrowSwap />
              </span>
            </button>
          </nav>
        </div>
      </section>
    </div>
  )
}
