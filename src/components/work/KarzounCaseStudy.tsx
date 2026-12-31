import { useRef, useState, type KeyboardEvent } from 'react'
import { useLang } from '@/i18n/useLang'
import type { ProjectId } from '@/content/types'
import { cn, pad } from '@/lib/cn'
import Arrow from '@/components/ui/Arrow'
import CaseReveal from './CaseReveal'
import heroInbox from '@/assets/karzoun-hero-inbox.svg'
import dashboardContacts from '@/assets/karzoun-dashboard-contacts.svg'
import complexWorkflows from '@/assets/karzoun-complex-workflows.svg'
import administrativeChannel from '@/assets/karzoun-administrative-channel.svg'
import insightsDashboard from '@/assets/karzoun-insights.svg'
import {
  ClosingThumbs,
  DelayedSectionNav,
  Eyebrow,
  SectionHead,
  STRUCTURE_EYEBROWS,
  STRUCTURE_NAV,
} from './CaseStructure'

/* Karzoun case study — rebuilt 2026-12-26 from Ashrqat's own detailed
   prompt, restructured 2026-12-31 into the live MEDAR structure
   (Overview + visual, delayed nav, Problem, Thinking, Challenge &
   Decision merged, Solution accordion + design-system foundation,
   Process, dark Closing with current status + open-project
   thumbnails excluding Karzoun itself). Existing content rearranged
   only; batch 1 content (sharper positioning, documented scope,
   overview merged into Problem) merged live 2026-12-31 at
   Ashrqat's direction once the real screens were published, and
   ?draft=karzoun-batch1 remains a safe alias of the same page.
   Facts are hers: Senior UI/UX Designer, Nov 2025 – Mar 2026, UAE,
   SaaS web application, MVP design system from scratch, delivery
   roadmap accelerated from an estimated 12+ months to under 6 months
   as a broader product-delivery achievement (not design alone).
   Real Karzoun screens from Ashrqat's Figma files (Portal +
   Design System), published 2026-12-31 at her direction without
   blur, in the mockup frame she chose.
   No invented metrics, research, or testimonials. "Closer to launch"
   only — no launch claim. */

const CONTENT = {
  en: {
    nav: [
      ['kz-overview', 'Overview'],
      ['kz-challenge', 'Challenge'],
      ['kz-strategy', 'Strategy'],
      ['kz-product', 'Product'],
      ['kz-system', 'System'],
      ['kz-ai', 'AI workflow'],
      ['kz-outcome', 'Outcome'],
    ],
    heroEyebrow: 'Case study · SaaS web application · UAE',
    heroHeadline: 'Building a scalable SaaS experience, from strategy to launch.',
    heroLead:
      'A complete SaaS product experience designed to simplify complex workflows through structured UX, scalable architecture, and an AI-assisted product development process.',
    heroStatus: 'Senior UI/UX Designer · Nov 2025 — Mar 2026 · UAE',
    meta: [
      ['Role', 'Senior UI/UX Designer'],
      ['Timeline', 'Nov 2025 — Mar 2026'],
      ['Location', 'UAE'],
      ['Product', 'SaaS web application'],
      ['Tools', 'Figma · ChatGPT · Claude · Lovable · Figma Make AI'],
    ],
    heroCaption: 'Karzoun Inbox — unified conversations across channels',
    heroAlt: 'Karzoun Inbox screen in a dark rounded mockup frame: conversation list, open chat, and customer details panel',
    screenAlts: [
      'Karzoun Contacts screen in a mockup frame: contacts table with channel, segment, brand and tag filters',
      'Karzoun Broadcast setup screen in a mockup frame: new campaign steps and channel choices',
      'Karzoun Edit Channel screen in a mockup frame: channel and bot setup controls',
    ],
    overviewEyebrow: '01 · Project overview',
    overviewTitle: ['From requirements', 'to a product foundation.'],
    overviewIntro:
      'Karzoun is a SaaS web application built around complex, multi-step workflows. My job was to turn those requirements into a structured, scalable product experience — and the design system underneath it.',
    overviewBody1:
      'As Senior UI/UX Designer I owned the product experience end to end: UX strategy and information architecture, translating user needs and requirements into user flows, and designing the dashboards, administrative interfaces, and conversion-focused landing pages the product runs on.',
    overviewBody2:
      'Alongside the product itself, I created the MVP design system from scratch — reusable components, design tokens, and responsive patterns — so the experience could stay consistent as the product grows, instead of being redesigned screen by screen.',
    respLabel: 'My responsibilities',
    responsibilities: [
      'Product UX strategy and information architecture',
      'Translating user needs and requirements into user flows',
      'Designing a scalable SaaS product experience',
      'Creating the MVP design system from scratch',
      'Reusable components, design tokens, responsive patterns',
      'Complex dashboards and administrative interfaces',
      'Improving navigation, simplifying complex workflows',
      'AI-assisted research synthesis, wireframing, UX writing, prototyping',
      'Conversion-focused landing pages',
    ],
    challengeEyebrow: '02 · The challenge',
    challengeTitle: 'Complexity, made usable.',
    challengeIntro:
      'The design problem was never a single screen. It was holding a complex product together — consistent across workflows, simple to navigate, and ready to scale.',
    story: [
      {
        metric: '12+',
        badge: 'Months estimated',
        num: '01 — The starting point',
        title: 'A complex product, a long road.',
        text: 'Complex requirements, multiple workflows, and a delivery roadmap estimated at more than twelve months.',
        cls: 'bg-electric text-white',
        badgeCls: 'bg-lime text-ink',
        numCls: 'text-lime',
        textCls: 'text-white/90',
      },
      {
        metric: '<6',
        badge: 'Months, delivered roadmap',
        num: '02 — The challenge',
        title: 'Structure it, simplify it, ship it sooner.',
        text: 'Translate complexity into an intuitive product: clear architecture, simpler navigation, one consistent experience across every workflow.',
        cls: 'bg-lime text-ink',
        badgeCls: 'bg-white text-ink',
        numCls: 'text-[#3d0bb8]',
        textCls: 'text-ink/80',
      },
      {
        metric: '1',
        badge: 'MVP design system',
        num: '03 — The foundation',
        title: 'A system, not screens.',
        text: 'An MVP design system built from scratch, so every new workflow inherited consistency instead of starting from zero.',
        cls: 'bg-[#17171c] text-white ring-1 ring-white/15',
        badgeCls: 'bg-lime text-ink',
        numCls: 'text-lime',
        textCls: 'text-white/80',
      },
    ],
    challengePoints: [
      ['Complex requirements', 'Turning dense product requirements into an experience users can actually move through.'],
      ['Information architecture', 'Structuring the product so everything has a clear, findable place.'],
      ['Navigation', 'Simplifying how users move between workflows without losing context.'],
      ['Consistency at scale', 'One coherent experience across dashboards, admin interfaces, and landing pages.'],
      ['A scalable foundation', 'Patterns and components ready for the product’s next stage of growth.'],
    ],
    strategyEyebrow: '03 · Product strategy & UX architecture',
    strategyTitle: ['Structure first.', 'Screens second.'],
    strategyIntro:
      'Before interfaces, the product needed a skeleton: how information is organised, how users flow through it, and how navigation holds it together.',
    iaLabel: 'Core product structure',
    ia: [
      ['Dashboards', 'Complex data, structured for scanning and decisions.'],
      ['Administrative interfaces', 'Dense controls organised into clear, repeatable patterns.'],
      ['Core workflows', 'Multi-step tasks simplified into guided, consistent flows.'],
      ['Landing pages', 'Conversion-focused entry points in the same visual language.'],
    ],
    decisionsLabel: 'Key UX decisions',
    productEyebrow: '04 · Designing the product',
    productTitle: ['The interface', 'is the evidence.'],
    productIntro:
      'Dashboards, workflows, and administrative interfaces — designed as one product, not a set of separate screens. Actual Karzoun screens sit in these frames.',
    purposeLabel: 'Purpose',
    problemLabel: 'UX problem',
    decisionLabel: 'Design decision',
    screens: [
      {
        name: 'Dashboard experience',
        purpose: 'Give users a clear read of the product’s state the moment they arrive.',
        problem: 'Complex, dense information competing for attention on one surface.',
        decision: 'A strict hierarchy and shared data patterns, so scanning stays fast as the product grows.',
      },
      {
        name: 'Complex workflows',
        purpose: 'Carry users through multi-step tasks without losing their place.',
        problem: 'Long workflows where one unclear step blocks the whole task.',
        decision: 'Guided flow structure with consistent states and navigation, reused across every workflow.',
      },
      {
        name: 'Administrative interfaces',
        purpose: 'Let teams manage the product’s depth without fighting the interface.',
        problem: 'Administrative depth usually means cluttered, inconsistent controls.',
        decision: 'The same components and patterns as the rest of the product — admin is not a separate design language.',
      },
    ],
    systemEyebrow: '05 · Building the design system',
    systemTitle: ['Built once.', 'Used everywhere.'],
    systemIntro:
      'I established the MVP design system from scratch — the foundation that kept a fast-moving product consistent, and made new screens faster to design well.',
    systemItems: [
      ['Design tokens', 'Colour, spacing, and type decisions named once, applied everywhere.'],
      ['Typography', 'A clear type scale that holds hierarchy from dashboard to landing page.'],
      ['Colour system', 'A disciplined palette with defined roles, not decoration.'],
      ['Spacing', 'A consistent spacing rhythm across every layout and density.'],
      ['Components', 'Reusable UI elements with their states, ready to compose.'],
      ['Responsive patterns', 'Layouts that adapt cleanly instead of breaking at smaller widths.'],
    ],
    aiEyebrow: '06 · AI-assisted product workflow',
    aiTitle: ['AI as accelerator.', 'Design as the driver.'],
    aiIntro:
      'AI tools were woven into the process to move faster — synthesising, analysing, prototyping — while design thinking stayed in charge of every decision.',
    aiTools: [
      ['ChatGPT', 'Research synthesis and ideation — turning raw input into structured starting points.'],
      ['Claude', 'Requirements analysis and content refinement — pressure-testing briefs and UX writing.'],
      ['Lovable', 'Rapid prototyping — getting flows in front of stakeholders early, not late.'],
      ['Figma Make AI', 'Interface exploration and component development inside the design workflow.'],
    ],
    aiNote:
      'This workflow supported faster iteration across the whole product effort — one part of how the broader delivery roadmap accelerated from an estimated 12+ months to under 6 months.',
    outcomeEyebrow: '07 · Outcome & impact',
    outcomeTitle: ['A foundation', 'ready to scale.'],
    outcomeIntro: 'Confirmed outcomes from the engagement — no invented metrics, just what was built and what it changed.',
    outcomes: [
      ['MVP design system', 'Established from scratch: tokens, components, and responsive patterns.'],
      ['Scalable SaaS experience', 'A structured product experience across dashboards, workflows, and admin.'],
      ['Reusable by default', 'Components and patterns that keep new work consistent as it ships.'],
      ['12+ → <6 months', 'Contributed to accelerating the estimated delivery roadmap to under six months.'],
    ],
    showcaseEyebrow: '08 · Final showcase',
    showcaseTitle: ['More than', 'interfaces.'],
    closing:
      'More than designing interfaces, I helped shape the product foundation, systems, and experiences that brought Karzoun closer to launch.',
    walkthrough: 'Request a full walkthrough',
    prevLabel: 'Previous case',
    backLabel: 'Back to work',
    nextLabel: 'Next case',
  },
  ar: {
    nav: [
      ['kz-overview', 'نظرة عامة'],
      ['kz-challenge', 'التحدي'],
      ['kz-strategy', 'الاستراتيجية'],
      ['kz-product', 'المنتج'],
      ['kz-system', 'النظام'],
      ['kz-ai', 'سير عمل AI'],
      ['kz-outcome', 'النتيجة'],
    ],
    heroEyebrow: 'دراسة حالة · تطبيق SaaS ويب · الإمارات',
    heroHeadline: 'بناء تجربة SaaS قابلة للتوسع، من الاستراتيجية للإطلاق.',
    heroLead:
      'تجربة منتج SaaS كاملة اتصممت لتبسيط سير عمل معقد، عبر UX منظمة، ومعمارية قابلة للتوسع، وعملية تطوير منتج مدعومة بالذكاء الاصطناعي.',
    heroStatus: 'مصممة UI/UX أولى · Nov 2025 — Mar 2026 · الإمارات',
    meta: [
      ['الدور', 'مصممة UI/UX أولى'],
      ['الفترة', 'Nov 2025 — Mar 2026'],
      ['المكان', 'الإمارات'],
      ['المنتج', 'تطبيق SaaS ويب'],
      ['الأدوات', 'Figma · ChatGPT · Claude · Lovable · Figma Make AI'],
    ],
    heroCaption: 'Inbox في Karzoun — محادثات موحدة عبر القنوات',
    heroAlt: 'شاشة Inbox في Karzoun داخل إطار موكب غامق مدوّر: قائمة المحادثات والمحادثة المفتوحة وبانل تفاصيل العميل',
    screenAlts: [
      'شاشة Contacts في Karzoun داخل إطار موكب: جدول جهات الاتصال بفلاتر القنوات والشرائح والبراندات والوسوم',
      'شاشة إعداد Broadcast في Karzoun داخل إطار موكب: خطوات حملة جديدة واختيارات القنوات',
      'شاشة Edit Channel في Karzoun داخل إطار موكب: تحكمات إعداد القناة والبوت',
    ],
    overviewEyebrow: '01 · نظرة عامة على المشروع',
    overviewTitle: ['من المتطلبات', 'لأساس منتج.'],
    overviewIntro:
      'Karzoun تطبيق SaaS ويب مبني حوالين سير عمل معقد ومتعدد الخطوات. شغلي كان تحويل المتطلبات دي لتجربة منتج منظمة وقابلة للتوسع — ونظام التصميم اللي تحتها.',
    overviewBody1:
      'كمصممة UI/UX أولى كنت مسؤولة عن تجربة المنتج من البداية للنهاية: استراتيجية UX ومعمارية المعلومات، وتحويل احتياجات المستخدمين والمتطلبات لتدفقات استخدام، وتصميم اللوحات وواجهات الإدارة وصفحات الهبوط الموجهة للتحويل اللي المنتج شغال عليها.',
    overviewBody2:
      'وجنب المنتج نفسه، عملت نظام تصميم MVP من الصفر — مكونات قابلة لإعادة الاستخدام، وdesign tokens، وأنماط responsive — عشان التجربة تفضل متسقة مع نمو المنتج، بدل ما تتعاد شاشة شاشة.',
    respLabel: 'مسؤولياتي',
    responsibilities: [
      'استراتيجية UX للمنتج ومعمارية المعلومات',
      'تحويل احتياجات المستخدمين والمتطلبات لتدفقات استخدام',
      'تصميم تجربة منتج SaaS قابلة للتوسع',
      'إنشاء نظام تصميم MVP من الصفر',
      'مكونات قابلة لإعادة الاستخدام وdesign tokens وأنماط responsive',
      'لوحات معقدة وواجهات إدارية',
      'تحسين التنقل وتبسيط سير العمل المعقد',
      'توليف بحث وwireframing وكتابة UX ونماذج أولية بمساعدة AI',
      'صفحات هبوط موجهة للتحويل',
    ],
    challengeEyebrow: '02 · التحدي',
    challengeTitle: 'تعقيد، بقى قابل للاستخدام.',
    challengeIntro:
      'مشكلة التصميم عمرها ما كانت شاشة واحدة. كانت تماسك منتج معقد — متسق عبر سير العمل، سهل التنقل، وجاهز يتوسع.',
    story: [
      {
        metric: '12+',
        badge: 'شهرًا تقديريًا',
        num: '01 — The starting point',
        title: 'منتج معقد، وطريق طويل.',
        text: 'متطلبات معقدة، وسير عمل متعدد، وخارطة طريق تسليم مقدرة بأكثر من اثني عشر شهرًا.',
        cls: 'bg-electric text-white',
        badgeCls: 'bg-lime text-ink',
        numCls: 'text-lime',
        textCls: 'text-white/90',
      },
      {
        metric: '<6',
        badge: 'شهور، خارطة التسليم',
        num: '02 — The challenge',
        title: 'نظّمه، بسّطه، وسلّمه أسرع.',
        text: 'تحويل التعقيد لمنتج بديهي: معمارية واضحة، تنقل أبسط، وتجربة واحدة متسقة عبر كل سير عمل.',
        cls: 'bg-lime text-ink',
        badgeCls: 'bg-white text-ink',
        numCls: 'text-[#3d0bb8]',
        textCls: 'text-ink/80',
      },
      {
        metric: '1',
        badge: 'نظام تصميم MVP',
        num: '03 — The foundation',
        title: 'نظام، مش شاشات.',
        text: 'نظام تصميم MVP اتبنى من الصفر، فكل سير عمل جديد ورث الاتساق بدل ما يبدأ من الصفر.',
        cls: 'bg-[#17171c] text-white ring-1 ring-white/15',
        badgeCls: 'bg-lime text-ink',
        numCls: 'text-lime',
        textCls: 'text-white/80',
      },
    ],
    challengePoints: [
      ['متطلبات معقدة', 'تحويل متطلبات منتج كثيفة لتجربة المستخدم يقدر يتحرك فيها فعلًا.'],
      ['معمارية المعلومات', 'تنظيم المنتج بحيث كل حاجة ليها مكان واضح وسهل الوصول.'],
      ['التنقل', 'تبسيط حركة المستخدم بين سير العمل من غير ما يفقد السياق.'],
      ['اتساق على نطاق واسع', 'تجربة واحدة متماسكة عبر اللوحات وواجهات الإدارة وصفحات الهبوط.'],
      ['أساس قابل للتوسع', 'أنماط ومكونات جاهزة لمرحلة نمو المنتج الجاية.'],
    ],
    strategyEyebrow: '03 · استراتيجية المنتج ومعمارية UX',
    strategyTitle: ['الهيكل الأول.', 'الشاشات بعدين.'],
    strategyIntro:
      'قبل الواجهات، المنتج كان محتاج هيكل: المعلومات بتتنظم إزاي، والمستخدم بيتدفق فيها إزاي، والتنقل ماسكها مع بعض إزاي.',
    iaLabel: 'هيكل المنتج الأساسي',
    ia: [
      ['اللوحات', 'بيانات معقدة منظمة للمسح السريع واتخاذ القرار.'],
      ['واجهات الإدارة', 'تحكمات كثيفة منظمة في أنماط واضحة وقابلة للتكرار.'],
      ['سير العمل الأساسي', 'مهام متعددة الخطوات مبسطة لتدفقات موجهة ومتسقة.'],
      ['صفحات الهبوط', 'نقاط دخول موجهة للتحويل بنفس اللغة البصرية.'],
    ],
    decisionsLabel: 'قرارات UX أساسية',
    productEyebrow: '04 · تصميم المنتج',
    productTitle: ['الواجهة', 'هي الدليل.'],
    productIntro:
      'لوحات وسير عمل وواجهات إدارية — اتصممت كمنتج واحد، مش مجموعة شاشات منفصلة. شاشات Karzoun الحقيقية قاعدة في الإطارات دي.',
    purposeLabel: 'الهدف',
    problemLabel: 'مشكلة UX',
    decisionLabel: 'قرار التصميم',
    screens: [
      {
        name: 'تجربة اللوحة',
        purpose: 'إعطاء المستخدم قراءة واضحة لحالة المنتج لحظة وصوله.',
        problem: 'معلومات معقدة وكثيفة بتتنافس على الانتباه في سطح واحد.',
        decision: 'تسلسل هرمي صارم وأنماط بيانات مشتركة، فالمسح يفضل سريع مع نمو المنتج.',
      },
      {
        name: 'سير العمل المعقد',
        purpose: 'حمل المستخدم عبر مهام متعددة الخطوات من غير ما يفقد مكانه.',
        problem: 'سير عمل طويل خطوة واحدة غير واضحة فيه بتوقف المهمة كلها.',
        decision: 'هيكل تدفق موجه بحالات وتنقل متسقين، بيتعاد استخدامه عبر كل سير عمل.',
      },
      {
        name: 'واجهات الإدارة',
        purpose: 'تمكين الفرق من إدارة عمق المنتج من غير ما يحاربوا الواجهة.',
        problem: 'عمق الإدارة عادة يعني تحكمات مزدحمة وغير متسقة.',
        decision: 'نفس المكونات والأنماط بتاعة باقي المنتج — الإدارة مش لغة تصميم منفصلة.',
      },
    ],
    systemEyebrow: '05 · بناء نظام التصميم',
    systemTitle: ['اتبنى مرة.', 'واستُخدم في كل مكان.'],
    systemIntro:
      'أسست نظام تصميم MVP من الصفر — الأساس اللي خلا منتج سريع الحركة متسق، وخلا الشاشات الجديدة أسرع في التصميم الجيد.',
    systemItems: [
      ['Design tokens', 'قرارات اللون والمسافة والخط اتسمت مرة، واتطبقت في كل مكان.'],
      ['الخطوط', 'مقياس خط واضح ماسك التسلسل الهرمي من اللوحة لصفحة الهبوط.'],
      ['نظام الألوان', 'لوحة منضبطة بأدوار محددة، مش زخرفة.'],
      ['المسافات', 'إيقاع مسافات متسق عبر كل تخطيط وكثافة.'],
      ['المكونات', 'عناصر واجهة قابلة لإعادة الاستخدام بحالاتها، جاهزة للتركيب.'],
      ['أنماط responsive', 'تخطيطات بتتكيف بنظافة بدل ما تتكسر عند العروض الأصغر.'],
    ],
    aiEyebrow: '06 · سير عمل منتج مدعوم بالذكاء الاصطناعي',
    aiTitle: ['الذكاء الاصطناعي مسرّع.', 'والتصميم هو السائق.'],
    aiIntro:
      'أدوات الذكاء الاصطناعي اتنسجت في العملية للتحرك أسرع — توليف وتحليل ونماذج أولية — بينما التفكير التصميمي فضل مسؤول عن كل قرار.',
    aiTools: [
      ['ChatGPT', 'توليف البحث والأفكار — تحويل المدخلات الخام لنقاط بداية منظمة.'],
      ['Claude', 'تحليل المتطلبات وتنقيح المحتوى — اختبار البريفات وكتابة UX.'],
      ['Lovable', 'نماذج أولية سريعة — عرض التدفقات على أصحاب المصلحة بدري، مش متأخر.'],
      ['Figma Make AI', 'استكشاف الواجهات وتطوير المكونات جوه سير عمل التصميم.'],
    ],
    aiNote:
      'سير العمل ده دعم تكرار أسرع عبر مجهود المنتج كله — جزء من إزاي خارطة طريق التسليم الأوسع اتسارعت من تقدير 12+ شهرًا لأقل من 6 شهور.',
    outcomeEyebrow: '07 · النتيجة والأثر',
    outcomeTitle: ['أساس', 'جاهز يتوسع.'],
    outcomeIntro: 'نتائج مؤكدة من الشغل — من غير مقاييس مخترعة، بس اللي اتبنى وإيه اللي غيّره.',
    outcomes: [
      ['نظام تصميم MVP', 'اتأسس من الصفر: tokens ومكونات وأنماط responsive.'],
      ['تجربة SaaS قابلة للتوسع', 'تجربة منتج منظمة عبر اللوحات وسير العمل والإدارة.'],
      ['قابل لإعادة الاستخدام افتراضيًا', 'مكونات وأنماط بتخلي الشغل الجديد متسق وهو بيطلع.'],
      ['12+ ← أقل من 6 شهور', 'ساهمت في تسريع خارطة طريق التسليم المقدرة لأقل من ست شهور.'],
    ],
    showcaseEyebrow: '08 · العرض الأخير',
    showcaseTitle: ['أكثر من', 'واجهات.'],
    closing:
      'أكثر من تصميم واجهات، ساعدت في تشكيل أساس المنتج وأنظمته وتجاربه اللي قرّبت Karzoun من الإطلاق.',
    walkthrough: 'طلب استعراض كامل',
    prevLabel: 'الحالة السابقة',
    backLabel: 'العودة للأعمال',
    nextLabel: 'الحالة التالية',
  },
} as const

/* Batch 1 (drafted 2026-12-29 on ?draft=karzoun-batch1, merged live
   2026-12-31; the flag is now an alias of the default page): sharper hero
   positioning, documented meta/scope, overview merged into the
   challenge, launch-adjacent wording softened, and the roadmap outcome
   stated explicitly as a team + AI-assisted effort. Facts stay within
   Ashrqat's brief/CV: 14+ modules, 8 channel integrations, AI Copilot,
   MVP design system, 12+ months estimated to under 6 months. */
const BATCH1 = {
  en: {
    nav: [
      ['kz-challenge', 'Challenge'],
      ['kz-strategy', 'Strategy'],
      ['kz-product', 'Product'],
      ['kz-system', 'System'],
      ['kz-ai', 'AI workflow'],
      ['kz-outcome', 'Outcome'],
    ],
    heroEyebrow: 'Case study · Omnichannel SaaS · UAE',
    heroHeadline: 'BUILDING A COMPLEX SAAS PRODUCT. FASTER.',
    heroLead:
      'Karzoun is a complex omnichannel SaaS product — my work was turning dense business requirements into a clear, structured experience, faster: 14+ modules, 8 channel integrations, and an AI Copilot, held together by one design system.',
    meta: [
      ['Role', 'Senior UI/UX Designer'],
      ['Company', 'Karzoun (UAE)'],
      ['Timeline', 'Nov 2025 – Mar 2026'],
      ['Product', 'Omnichannel SaaS web application'],
      ['Scope', '14+ modules · 8 channel integrations · AI Copilot · MVP design system'],
      ['Tools', 'Figma · ChatGPT · Claude · Lovable · Figma Make'],
    ],
    challengeEyebrow: '01 · The challenge',
    challengeTitle: 'Complexity was the real challenge.',
    challengeIntro:
      'Karzoun brings 14+ modules, 8 channel integrations, and an AI Copilot into one product. The design problem was never a single screen — it was holding that complexity together: consistent across workflows, simple to navigate, and ready to scale.',
    story: [
      {
        metric: '12+',
        badge: 'Months estimated',
        num: '01 — The starting point',
        title: 'A complex product, a long road.',
        text: '14+ modules, 8 channel integrations, and an AI Copilot — on a delivery roadmap estimated at more than twelve months.',
        cls: 'bg-electric text-white',
        badgeCls: 'bg-lime text-ink',
        numCls: 'text-lime',
        textCls: 'text-white/90',
      },
      {
        metric: '<6',
        badge: 'Months — team roadmap',
        num: '02 — The challenge',
        title: 'Structure it, simplify it, move faster.',
        text: 'Translate complexity into an intuitive product: clear architecture, simpler navigation, one consistent experience across every workflow.',
        cls: 'bg-lime text-ink',
        badgeCls: 'bg-white text-ink',
        numCls: 'text-[#3d0bb8]',
        textCls: 'text-ink/80',
      },
      {
        metric: '1',
        badge: 'MVP design system',
        num: '03 — The foundation',
        title: 'A system, not screens.',
        text: 'An MVP design system built from scratch, so every new workflow inherited consistency instead of starting from zero.',
        cls: 'bg-[#17171c] text-white ring-1 ring-white/15',
        badgeCls: 'bg-lime text-ink',
        numCls: 'text-lime',
        textCls: 'text-white/80',
      },
    ],
    strategyEyebrow: '02 · Product strategy & UX architecture',
    productEyebrow: '03 · Designing the product',
    systemEyebrow: '04 · Building the design system',
    aiEyebrow: '05 · AI-assisted product workflow',
    aiNote:
      'This workflow supported faster iteration across the whole product effort — one part of a team effort, alongside a structured design approach and reusable foundations, that accelerated the broader delivery roadmap from an estimated 12+ months to under 6 months.',
    outcomeEyebrow: '06 · Outcome & impact',
    outcomeTitle: ['From a long roadmap', 'to a faster journey.'],
    outcomeIntro:
      'Stated plainly: a structured design approach, reusable foundations, and an AI-assisted workflow — as part of a team effort, not design alone — helped accelerate the estimated delivery roadmap from 12+ months to under 6 months.',
    outcomes: [
      ['MVP design system', 'Established from scratch: tokens, components, and responsive patterns.'],
      ['Scalable SaaS experience', 'A structured product experience across dashboards, workflows, and admin.'],
      ['Reusable by default', 'Components and patterns that keep new work consistent as the product grows.'],
      ['12+ → under 6 months', 'A team outcome: structured design, reusable foundations, and AI-assisted workflow helped accelerate the estimated roadmap.'],
    ],
    showcaseEyebrow: '07 · Final showcase',
    closing:
      'More than designing interfaces, I helped shape the product foundation, systems, and experiences that gave Karzoun a structured base to keep building on.',
  },
  ar: {
    nav: [
      ['kz-challenge', 'التحدي'],
      ['kz-strategy', 'الاستراتيجية'],
      ['kz-product', 'المنتج'],
      ['kz-system', 'النظام'],
      ['kz-ai', 'سير عمل AI'],
      ['kz-outcome', 'النتيجة'],
    ],
    heroEyebrow: 'دراسة حالة · SaaS متعدد القنوات · الإمارات',
    heroHeadline: 'بناء منتج SaaS معقد. بسرعة أكبر.',
    heroLead:
      'Karzoun منتج SaaS معقد متعدد القنوات — وشغلي كان تحويل متطلبات Business كثيفة لتجربة واضحة ومنظمة بسرعة أكبر: أكثر من 14 وحدة، و8 تكاملات قنوات، وAI Copilot، يربطهم نظام تصميم واحد.',
    meta: [
      ['الدور', 'مصممة UI/UX أولى'],
      ['الشركة', 'Karzoun (الإمارات)'],
      ['الفترة', 'Nov 2025 – Mar 2026'],
      ['المنتج', 'تطبيق SaaS ويب متعدد القنوات'],
      ['النطاق', 'أكثر من 14 وحدة · 8 تكاملات قنوات · AI Copilot · نظام تصميم MVP'],
      ['الأدوات', 'Figma · ChatGPT · Claude · Lovable · Figma Make'],
    ],
    challengeEyebrow: '01 · التحدي',
    challengeTitle: 'التعقيد كان هو التحدي الحقيقي.',
    challengeIntro:
      'Karzoun بيجمع أكثر من 14 وحدة، و8 تكاملات قنوات، وAI Copilot في منتج واحد. مشكلة التصميم عمرها ما كانت شاشة واحدة — كانت تماسك التعقيد ده: متسق عبر سير العمل، سهل التنقل، وجاهز يتوسع.',
    story: [
      {
        metric: '12+',
        badge: 'شهرًا تقديريًا',
        num: '01 — The starting point',
        title: 'منتج معقد، وطريق طويل.',
        text: 'أكثر من 14 وحدة، و8 تكاملات قنوات، وAI Copilot — على خارطة طريق تسليم مقدرة بأكثر من اثني عشر شهرًا.',
        cls: 'bg-electric text-white',
        badgeCls: 'bg-lime text-ink',
        numCls: 'text-lime',
        textCls: 'text-white/90',
      },
      {
        metric: '<6',
        badge: 'شهور — خارطة الفريق',
        num: '02 — The challenge',
        title: 'نظّمه، بسّطه، واتحرك أسرع.',
        text: 'تحويل التعقيد لمنتج بديهي: معمارية واضحة، تنقل أبسط، وتجربة واحدة متسقة عبر كل سير عمل.',
        cls: 'bg-lime text-ink',
        badgeCls: 'bg-white text-ink',
        numCls: 'text-[#3d0bb8]',
        textCls: 'text-ink/80',
      },
      {
        metric: '1',
        badge: 'نظام تصميم MVP',
        num: '03 — The foundation',
        title: 'نظام، مش شاشات.',
        text: 'نظام تصميم MVP اتبنى من الصفر، فكل سير عمل جديد ورث الاتساق بدل ما يبدأ من الصفر.',
        cls: 'bg-[#17171c] text-white ring-1 ring-white/15',
        badgeCls: 'bg-lime text-ink',
        numCls: 'text-lime',
        textCls: 'text-white/80',
      },
    ],
    strategyEyebrow: '02 · استراتيجية المنتج ومعمارية UX',
    productEyebrow: '03 · تصميم المنتج',
    systemEyebrow: '04 · بناء نظام التصميم',
    aiEyebrow: '05 · سير عمل منتج مدعوم بالذكاء الاصطناعي',
    aiNote:
      'سير العمل ده دعم تكرار أسرع عبر مجهود المنتج كله — جزء من مجهود فريق، جنب منهج تصميم منظم وأسس قابلة لإعادة الاستخدام، سرّع خارطة طريق التسليم الأوسع من تقدير 12+ شهرًا لأقل من 6 شهور.',
    outcomeEyebrow: '06 · النتيجة والأثر',
    outcomeTitle: ['من خارطة طريق طويلة', 'لرحلة منتج أسرع.'],
    outcomeIntro:
      'بوضوح: منهج تصميم منظم، وأسس قابلة لإعادة الاستخدام، وسير عمل مدعوم بالذكاء الاصطناعي — كجزء من مجهود فريق، مش تصميم لوحده — ساعدوا في تسريع خارطة طريق التسليم المقدرة من 12+ شهرًا لأقل من 6 شهور.',
    outcomes: [
      ['نظام تصميم MVP', 'اتأسس من الصفر: tokens ومكونات وأنماط responsive.'],
      ['تجربة SaaS قابلة للتوسع', 'تجربة منتج منظمة عبر اللوحات وسير العمل والإدارة.'],
      ['قابل لإعادة الاستخدام افتراضيًا', 'مكونات وأنماط بتخلي الشغل الجديد متسق مع نمو المنتج.'],
      ['12+ ← أقل من 6 شهور', 'نتيجة فريق: تصميم منظم، وأسس قابلة لإعادة الاستخدام، وسير عمل مدعوم بالذكاء الاصطناعي ساعدوا في تسريع الخارطة المقدرة.'],
    ],
    showcaseEyebrow: '07 · العرض الأخير',
    closing:
      'أكثر من تصميم واجهات، ساعدت في تشكيل أساس المنتج وأنظمته وتجاربه اللي ادت Karzoun أساسًا منظمًا يكمل البناء عليه.',
  },
} as const

/* Overview restored (Ashrqat, 2026-12-31: «overview missing»):
   batch 1 had merged it into Problem, leaving the page without a
   clear opening section. Documented positioning and a concise
   account of her responsibilities only; the Problem section below
   keeps its own challenge copy without repeating these paragraphs. */
const OVERVIEW = {
  en: {
    intro:
      'An omnichannel SaaS product spanning 14+ modules and 8 channel integrations, with an AI Copilot — structured as one experience rather than a set of separate tools.',
    /* Responsibilities re-presented as three ownership axes
       (Ashrqat, 2026-12-31: «قدم المعلومة بسياق تاني») instead of
       the flat nine-item list; every documented item is kept,
       grouped, with less text. Shown once, here in Overview. */
    respLabel: 'What I owned',
    axes: [
      [
        'Strategy & structure',
        'Product UX strategy and information architecture — translating user needs and dense requirements into flows, with navigation and workflows simplified across the product.',
      ],
      [
        'Product & system',
        'A scalable SaaS experience across complex dashboards, administrative interfaces, and conversion-focused landing pages, on an MVP design system built from scratch: reusable components, design tokens, and responsive patterns.',
      ],
      [
        'Delivery & speed',
        'An AI-assisted workflow across research synthesis, wireframing, UX writing, and prototyping — faster iteration without handing design decisions to the tools.',
      ],
    ],
  },
  ar: {
    intro:
      'منتج SaaS متعدد القنوات بيضم أكثر من 14 وحدة و8 تكاملات قنوات وAI Copilot — منظم كتجربة واحدة، مش مجموعة أدوات منفصلة.',
    respLabel: 'اللي كنت أملكه',
    axes: [
      [
        'الاستراتيجية والبنية',
        'استراتيجية UX للمنتج ومعمارية المعلومات — ترجمة احتياجات المستخدمين ومتطلبات كثيفة لتدفقات استخدام، مع تبسيط التنقل وسير العمل عبر المنتج.',
      ],
      [
        'المنتج والنظام',
        'تجربة SaaS قابلة للتوسع عبر لوحات معقدة وواجهات إدارية وصفحات هبوط موجهة للتحويل، على نظام تصميم MVP اتبنى من الصفر: مكونات قابلة لإعادة الاستخدام وdesign tokens وأنماط responsive.',
      ],
      [
        'التسليم والسرعة',
        'سير عمل مدعوم بالذكاء الاصطناعي عبر توليف البحث والwireframing وكتابة UX والنماذج الأولية — تكرار أسرع من غير ما قرارات التصميم تتسلم للأدوات.',
      ],
    ],
  },
} as const

/* Insights spotlight (Ashrqat, 2026-12-31: «عايزة اضيف سكشن
   مخصوص لدي انها اصعب نقطة اشتغلنا عليها»): a dedicated section
   after Solution for the hardest point the team worked on.
   Documented scope only — 4 analytics dashboards, 11 data
   visualizations, and the flexible Insights layout for switching
   analytics views by customer segment. No outcome metrics. */
const INSIGHTS = {
  en: {
    navLabel: 'Insights',
    eyebrow: '06 · Insights — the hardest point',
    title: ['The hardest point', 'we worked on.'],
    intro:
      'Insights had to turn dense, segment-by-segment analytics into views teams could scan and decide from — without turning every new question into a new dashboard.',
    alt: 'Karzoun Insights Inbox Overview dashboard in a mockup frame: conversations by status, message volume, response time trend and total messages charts, with the dashboards list beside them',
    caption: 'Karzoun Insights — Inbox Overview, one of four analytics dashboards',
    /* Quote segments [text, strong] mirror MEDAR's Problem cards:
       key phrases dark, the rest muted. Concatenated, they are the
       exact documented card texts. */
    cards: [
      [
        'Why it was hard',
        [
          ['Data density, multiple customer segments', 1],
          [', and several ways of reading the same performance ', 0],
          ['all competed on one surface. ', 1],
          ['The layout had to stay scannable ', 0],
          ['while the questions kept changing.', 1],
        ],
      ],
      [
        'The decision',
        [
          ['A flexible Insights layout ', 1],
          ['that lets analytics views ', 0],
          ['switch by customer segment ', 1],
          ['— the structure stays familiar while ', 0],
          ['the data lens changes.', 1],
        ],
      ],
      [
        'What it covered',
        [
          ['4 analytics dashboards ', 1],
          ['and ', 0],
          ['11 data visualizations: ', 1],
          ['Inbox Overview, Contact Analytics, Sales Performance, and Automation Insights.', 0],
        ],
      ],
    ],
  },
  ar: {
    navLabel: 'Insights',
    eyebrow: '06 · Insights — أصعب نقطة',
    title: ['أصعب نقطة', 'اشتغلنا عليها.'],
    intro:
      'Insights كان لازم يحوّل تحليلات كثيفة، شريحة ورا شريحة، لعروض يقدر الفريق يمسحها بعينه ويقرر منها — من غير ما كل سؤال جديد يتحول لـ dashboard جديد.',
    alt: 'لوحة Inbox Overview في Karzoun Insights داخل إطار موكب: رسوم المحادثات حسب الحالة وحجم الرسائل واتجاه زمن الرد وإجمالي الرسائل، وقائمة اللوحات جنبها',
    caption: 'Karzoun Insights — Inbox Overview، واحدة من أربع لوحات تحليلات',
    cards: [
      [
        'ليه كانت صعبة',
        [
          ['كثافة بيانات، وشرائح عملاء متعددة،', 1],
          [' وطرق مختلفة لقراءة نفس الأداء، ', 0],
          ['كلها بتتنافس على سطح واحد. ', 1],
          ['التخطيط كان لازم يفضل قابل للمسح بسرعة ', 0],
          ['بينما الأسئلة بتتغير.', 1],
        ],
      ],
      [
        'القرار',
        [
          ['تخطيط Insights مرن ', 1],
          ['يخلي عروض التحليلات ', 0],
          ['تتبدل حسب شريحة العميل ', 1],
          ['— البنية تفضل مألوفة بينما ', 0],
          ['عدسة البيانات تتغير.', 1],
        ],
      ],
      [
        'غطت إيه',
        [
          ['4 لوحات تحليلات ', 1],
          ['و', 0],
          ['11 تصورًا للبيانات: ', 1],
          ['Inbox Overview وContact Analytics وSales Performance وAutomation Insights.', 0],
        ],
      ],
    ],
  },
} as const

/* Real Karzoun screens in Ashrqat's chosen mockup frame (dark
   rounded frame on a soft blue backdrop, baked into the images),
   published without blur at her direction, 2026-12-31. The
   Dashboard slot is a single image reference so the Lovable
   Insights screen can replace it in a follow-up batch. */
const SOLUTION_IMAGES = [dashboardContacts, complexWorkflows, administrativeChannel]

/* Supporting numbers under each Solution item (Ashrqat, 2026-12-31:
   «عايزين نضيف ارقام تدعم المشروع مكان البلوكات اللي ضفتها»).
   Documented scope only, matched to each item: analytics scale for
   the dashboard, channels/modules/team roadmap for workflows, and
   the design-system foundation for admin. No new metrics. */
const SOLUTION_STATS = {
  en: [
    [
      ['4', 'analytics dashboards'],
      ['11', 'data visualizations'],
      ['14+', 'product modules'],
    ],
    [
      ['8', 'channel integrations'],
      ['14+', 'product modules'],
      ['12+ → <6', 'team roadmap, months'],
    ],
    [
      ['1', 'MVP design system'],
      ['8', 'channel integrations'],
      ['14+', 'product modules'],
    ],
  ],
  ar: [
    [
      ['4', 'لوحات تحليلات'],
      ['11', 'تصورًا للبيانات'],
      ['14+', 'وحدة في المنتج'],
    ],
    [
      ['8', 'تكاملات قنوات'],
      ['14+', 'وحدة في المنتج'],
      ['12+ → <6', 'خارطة طريق الفريق، بالشهور'],
    ],
    [
      ['1', 'نظام تصميم MVP'],
      ['8', 'تكاملات قنوات'],
      ['14+', 'وحدة في المنتج'],
    ],
  ],
} as const

function ScreenImage({
  src,
  alt,
  className,
  eager,
}: {
  src: string
  alt: string
  className?: string
  eager?: boolean
}) {
  return (
    <figure className={cn('min-w-0 overflow-hidden rounded-[28px] ring-1 ring-ink/10', className)}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="block h-auto w-full"
      />
    </figure>
  )
}


/* MEDAR live card system, applied to Karzoun at Ashrqat's direction
   (2026-12-31: «خلي كرزون بنظام كروت زي مدار»): Challenge lighter
   #fdfbf3 with a coloured icon on a white
   circle, Decision paper cards with a hairline ring, responsibilities
   as divider columns — all rounded-[24px], gap-3, no border/shadow
   except where MEDAR itself uses a ring. Scoped to this file only;
   the shared CaseStructure template and the other studies are
   untouched. Content is unchanged. */
const CARD_ICON_COLORS = ['#4f10fd', '#2a9d8f', '#ff8a3d', '#e94f7a', '#4f10fd']
const CARD_ICONS = [
  <svg key="w" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-5"><circle cx="5" cy="6" r="2.2" /><circle cx="19" cy="12" r="2.2" /><circle cx="5" cy="18" r="2.2" /><path d="M7.2 6h6a3.8 3.8 0 0 1 3.8 3.8M7.2 18h6a3.8 3.8 0 0 0 3.8-3.8" /></svg>,
  <svg key="r" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-5"><circle cx="9" cy="8" r="3.2" /><path d="M3.5 19.5c.8-3 2.9-4.5 5.5-4.5s4.7 1.5 5.5 4.5M16 5.4a3.2 3.2 0 0 1 0 5.9M17.8 15.3c1.5.6 2.5 1.9 2.9 4" /></svg>,
  <svg key="q" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-5"><rect x="5" y="4" width="14" height="17" rx="2" /><path d="m8.5 10 1.6 1.6 3-3.2M8.5 16.5h7" /></svg>,
  <svg key="b" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-5"><path d="M12 4v13M6 20h12M12 6H5m7 0h7M5 6l-2.4 5a3.4 3.4 0 0 0 4.8 0L5 6Zm14 0-2.4 5a3.4 3.4 0 0 0 4.8 0L19 6Z" /></svg>,
  <svg key="s" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-5"><path d="M4 20V10m8 10V4m8 16v-8" /><path d="M2.5 20h19" /></svg>,
]

/* Responsibilities as MEDAR divider columns: side rule, electric
   number, medium title-size text, hover turns electric. */
function RespList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((r, i) => (
        <CaseReveal as="li" key={r} delay={(i % 3) * 0.08} y={24} className="group min-w-0 border-s border-ink/20 ps-6">
          <span dir="ltr" className="mono-label font-medium text-electric">
            {pad(i + 1)}
          </span>
          <p className="mt-4 text-[clamp(1.1rem,1.4vw,1.3rem)] font-medium leading-[1.3] tracking-[-0.015em] transition-colors duration-500 group-hover:text-electric motion-reduce:transition-none rtl:leading-[1.7] rtl:tracking-normal">
            {r}
          </p>
        </CaseReveal>
      ))}
    </ul>
  )
}

/* Solution tabs in the old MEDAR sector-row style (Ashrqat,
   2026-12-31: «بدل دا» + «و العرض للي تحتها ابيض» + «شيل الجاب
   و الحواف»): straight cream cells with hairline dividers, small
   number over title and short purpose, selected cell white with
   electric number and a thick electric bottom rule — no full
   electric border, no rounded container and no lavender selected
   fill. The white display panel attaches directly below the row
   with no gap, ring, border or rounded corners, and carries the
   selected item's Purpose / UX problem / Design decision beside
   its real mockup screen. The item title is not repeated inside
   the panel — the selected tab already names it — and documented
   supporting numbers fill the space under the text column
   (Ashrqat, 2026-12-31). Full keyboard tabs pattern; mobile tabs
   scroll horizontally and the panel stacks text then image.
   Scoped to Karzoun only. */

function KarzounSolutionTabs({
  items,
}: {
  items: readonly {
    name: string
    rows: readonly (readonly [string, string])[]
    stats: readonly (readonly [string, string])[]
    image: string
    alt: string
  }[]
}) {
  const [open, setOpen] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const active = items[open]

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const rtl = typeof document !== 'undefined' && document.documentElement.dir === 'rtl'
    let next: number | null = null
    if (e.key === 'ArrowRight') next = (i + (rtl ? -1 : 1) + items.length) % items.length
    else if (e.key === 'ArrowLeft') next = (i + (rtl ? 1 : -1) + items.length) % items.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = items.length - 1
    if (next !== null) {
      e.preventDefault()
      setOpen(next)
      tabRefs.current[next]?.focus()
    }
  }

  return (
    <CaseReveal delay={0.1} y={32} className="mt-7">
      <div
        role="tablist"
        aria-label="Solution"
        className="scrollbar-none flex snap-x snap-mandatory overflow-x-auto border-y border-ink/15 md:grid md:grid-cols-3 md:overflow-visible"
      >
        {items.map((item, i) => {
          const isOpen = i === open
          return (
            <button
              key={item.name}
              ref={(el) => {
                tabRefs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`kz-solution-tab-${i}`}
              aria-selected={isOpen}
              aria-controls={`kz-solution-panel-${i}`}
              tabIndex={isOpen ? 0 : -1}
              onClick={() => setOpen(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                'group relative min-w-[260px] flex-1 snap-start px-6 pb-6 pt-5 text-start transition-colors duration-300 focus:outline-none focus-visible:outline-none motion-reduce:transition-none md:min-w-0',
                i > 0 && 'border-s border-ink/15',
                isOpen ? 'bg-white text-ink' : 'bg-[#faf7ef] text-ink/60 hover:bg-white hover:text-ink',
              )}
            >
              <span
                dir="ltr"
                className={cn(
                  'mono-label block text-start font-medium transition-colors duration-300 motion-reduce:transition-none',
                  isOpen ? 'text-electric' : 'text-ink/50 group-hover:text-electric',
                )}
              >
                {pad(i + 1)}
              </span>
              <span
                className={cn(
                  'mt-7 block text-[clamp(1.05rem,1.5vw,1.25rem)] font-medium leading-tight tracking-[-0.01em] transition-transform duration-300 motion-reduce:transition-none rtl:leading-[1.5] rtl:tracking-normal',
                  'group-hover:translate-x-[3px] rtl:group-hover:-translate-x-[3px]',
                  isOpen && 'translate-x-[3px] text-ink rtl:-translate-x-[3px]',
                )}
              >
                {item.name}
              </span>
              <span
                className={cn(
                  'mt-1.5 block text-[13px] font-medium leading-[1.55] rtl:leading-[1.85]',
                  isOpen ? 'text-ink/65' : 'text-ink/55',
                )}
              >
                {item.rows[0][1]}
              </span>
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] overflow-hidden bg-ink/10">
                <span
                  className={cn(
                    'absolute inset-0 bg-electric transition-opacity duration-300 motion-reduce:transition-none',
                    isOpen ? 'opacity-100' : 'opacity-0 group-hover:opacity-55',
                  )}
                />
              </span>
            </button>
          )
        })}
      </div>
      <div
        role="tabpanel"
        id={`kz-solution-panel-${open}`}
        aria-labelledby={`kz-solution-tab-${open}`}
        className="grid gap-10 overflow-hidden bg-white p-6 sm:p-10 lg:grid-cols-[minmax(300px,0.85fr)_minmax(0,1.15fr)] lg:gap-14"
      >
          <div className="flex min-w-0 flex-col justify-center">
            <dl className="space-y-5">
              {active.rows.map(([label, text]) => (
                <div key={label} className="min-w-0 border-t border-ink/10 pt-3.5 first:border-t-0 first:pt-0">
                  <dt className="mono-label font-medium text-electric">{label}</dt>
                  <dd className="mt-1.5 max-w-[52ch] text-[15.5px] font-medium leading-[1.6] text-ink/80 rtl:leading-[1.9]">
                    {text}
                  </dd>
                </div>
              ))}
            </dl>
            <dl className="mt-8 grid grid-cols-3 border-t border-ink/10 pt-6">
              {active.stats.map(([value, label], i) => (
                <div
                  key={label}
                  className={cn('min-w-0', i > 0 && 'border-s border-ink/10 ps-4 sm:ps-5')}
                >
                  <dd
                    dir="ltr"
                    className="text-start text-[clamp(1.35rem,2.4vw,1.9rem)] font-[800] leading-none tracking-[-0.02em] text-electric"
                  >
                    {value}
                  </dd>
                  <dt className="mt-2 text-[11px] font-medium leading-[1.45] text-ink/60 rtl:leading-[1.7] sm:text-[12px]">
                    {label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative min-w-0 self-center">
            <ScreenImage src={active.image} alt={active.alt} />
          </div>
      </div>
    </CaseReveal>
  )
}

export default function KarzounCaseStudy({
  onNavigate,
}: {
  onClose: () => void
  onNavigate: (id: ProjectId) => void
}) {
  const { lang } = useLang()
  // Batch 1 merged live 2026-12-31 («ادمجي دفعة 1 لايف دلوقت»):
  // its content and overview-merged-into-Problem behaviour are now
  // the default page, and ?draft=karzoun-batch1 is a safe alias.
  const isBatch1 = true
  const c = { ...CONTENT[lang], ...BATCH1[lang] } as unknown as typeof CONTENT.en
  const eb = STRUCTURE_EYEBROWS[lang]
  const ins = INSIGHTS[lang]
  const ov = OVERVIEW[lang]
  const navLabels = STRUCTURE_NAV[lang]
  const navItems = [
    ['kz-overview', navLabels[0]],
    ['kz-problem', navLabels[1]],
    ['kz-thinking', navLabels[2]],
    ['kz-challenge', navLabels[3]],
    ['kz-solution', navLabels[4]],
    ['kz-insights', ins.navLabel],
    ['kz-process', navLabels[5]],
  ] as const

  const overviewAxes = (
    <>
      <p className="mono-label font-medium text-electric">{ov.respLabel}</p>
      <div className="mt-6 grid gap-x-10 gap-y-8 md:grid-cols-3">
        {ov.axes.map(([title, text], i) => (
          <CaseReveal
            key={title}
            delay={i * 0.08}
            y={24}
            className="group min-w-0 border-s border-ink/20 ps-6"
          >
            <span dir="ltr" className="mono-label font-medium text-electric">
              {pad(i + 1)}
            </span>
            <h4 className="mt-3 text-[clamp(1.15rem,1.6vw,1.4rem)] font-[850] leading-[1.15] tracking-[-0.015em] transition-colors duration-500 group-hover:text-electric motion-reduce:transition-none rtl:leading-[1.5] rtl:tracking-normal">
              {title}
            </h4>
            <p className="mt-2.5 text-[14.5px] font-medium leading-[1.6] text-ink/65 rtl:leading-[1.9]">{text}</p>
          </CaseReveal>
        ))}
      </div>
    </>
  )
  const heroVisual = (
    <CaseReveal y={36}>
      <ScreenImage src={heroInbox} alt={c.heroAlt} eager />
      <figcaption className="mono-label mt-4 font-medium leading-relaxed text-ink/45">{c.heroCaption}</figcaption>
    </CaseReveal>
  )

  return (
    <div className="overflow-x-clip bg-paper font-medium text-ink">
      {/* Hero — same opening rhythm as MEDAR */}
      <header className="mx-auto max-w-[1440px] px-6 pb-4 pt-12 md:px-14 md:pt-20 lg:px-20">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(300px,0.75fr)] lg:gap-24">
          <div className="min-w-0">
            <Eyebrow>{c.heroEyebrow}</Eyebrow>
            <h2
              id="case-title"
              dir="ltr"
              className="mt-6 text-start text-[clamp(3.2rem,8.6vw,8rem)] font-[850] uppercase leading-[0.92] tracking-[-0.045em]"
            >
              KARZOUN<span className="text-electric">.</span>
            </h2>
            <p className="mt-6 max-w-[24ch] text-[clamp(1.6rem,3vw,2.6rem)] font-medium leading-[1.12] tracking-[-0.02em] rtl:leading-[1.45]">
              {c.heroHeadline}
            </p>
          </div>
          <div className="min-w-0">
            <p className="text-[clamp(1.2rem,1.9vw,1.7rem)] font-medium leading-[1.25] tracking-[-0.015em] rtl:leading-[1.6]">{c.heroLead}</p>
            <p className="mt-6 flex items-center gap-2.5 text-[13.5px] leading-snug text-ink/60">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-[#58b51f]" />
              <span className="min-w-0">{c.heroStatus}</span>
            </p>
          </div>
        </div>

        <dl
          className={cn(
            'mt-14 grid grid-cols-2 border-y border-ink/15 md:mt-[72px]',
            isBatch1
              ? 'lg:grid-cols-[0.95fr_0.85fr_1fr_1.25fr_1.7fr_1.45fr]'
              : 'lg:grid-cols-[1fr_1.05fr_0.7fr_1.1fr_1.6fr]',
          )}
        >
          {c.meta.map(([label, value], i) => (
            <div
              key={label}
              className={cn(
                'min-w-0 border-ink/15 px-[18px] py-5',
                i > 0 && 'border-s',
                i === 0 && 'ps-0',
                !isBatch1 && i === 4 && 'col-span-2 border-t lg:col-span-1 lg:border-t-0',
                !isBatch1 && i === 2 && 'border-s-0 ps-0 lg:border-s lg:ps-[18px]',
                isBatch1 && i >= 2 && 'border-t lg:border-t-0',
                isBatch1 && (i === 2 || i === 4) && 'border-s-0 ps-0 lg:border-s lg:ps-[18px]',
              )}
            >
              <dt className="mono-label font-medium text-ink/55">{label}</dt>
              <dd className="mt-3 text-[clamp(1rem,1.25vw,1.125rem)] font-medium leading-[1.35] [overflow-wrap:anywhere]">{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      {/* 01 Overview — restored 2026-12-31 («overview missing»)
          after batch 1 had merged it into Problem. Positioning and
          responsibilities in brief, with the hero mockup here so
          the image is not repeated. */}
      <section id="kz-overview" className="mx-auto max-w-[1440px] scroll-mt-36 px-6 pb-[clamp(72px,9vw,120px)] pt-[clamp(36px,4.5vw,56px)] md:px-14 lg:px-20">
        <SectionHead eyebrow={eb[0]} title={c.overviewTitle} intro={ov.intro} />
        <CaseReveal className="mt-10">{overviewAxes}</CaseReveal>
        <div className="mt-12 md:mt-14">{heroVisual}</div>
      </section>

      {/* Project nav appears only after Overview + hero visual. */}
      <DelayedSectionNav label="Karzoun sections" items={navItems} />

      {/* 02 Problem — statement + story cards in the IDSC colour
          style (electric / lime / black) at Ashrqat's direction
          (2026-12-31), this section only. */}
      <section id="kz-problem" className="scroll-mt-32 border-t border-ink/10 bg-white">
        <div className="mx-auto max-w-[1440px] px-6 py-[clamp(72px,9vw,120px)] md:px-14 lg:px-20">
          <SectionHead eyebrow={eb[1]} title={c.challengeTitle} intro={c.challengeIntro} />
          <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {c.story.map((card, i) => (
              <CaseReveal
                key={card.num}
                delay={i * 0.08}
                className={cn('flex min-h-[320px] min-w-0 flex-col rounded-[24px] p-7 sm:min-h-[360px] lg:min-h-[420px]', card.cls)}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="flex min-w-0 items-center gap-2.5 text-[15px] font-medium">
                    <span aria-hidden="true" className={cn('size-3 shrink-0 rounded-full', i === 1 ? 'bg-electric' : 'bg-lime')} />
                    <span dir="ltr" className={cn('mono-label font-medium', card.numCls)}>
                      {card.num}
                    </span>
                  </p>
                  <span className={cn('mono-label max-w-full rounded-full px-3 py-1.5 text-center font-medium leading-snug', card.badgeCls)}>
                    {card.badge}
                  </span>
                </div>
                <div className="mt-auto pt-14 lg:pt-20">
                  <span dir="ltr" className="block text-start text-[clamp(2.6rem,4vw,3.8rem)] font-[700] leading-none tracking-[-0.03em]">
                    {card.metric}
                  </span>
                  <h4 className="mt-4 text-[clamp(1.35rem,1.8vw,1.65rem)] font-medium leading-[1.35] tracking-[-0.01em] [overflow-wrap:anywhere] rtl:leading-[1.7] rtl:tracking-normal">
                    {card.title}
                  </h4>
                  <p className={cn('mt-3 text-[15px] font-medium leading-[1.55] rtl:leading-[1.85]', card.textCls)}>{card.text}</p>
                </div>
              </CaseReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 03 Thinking — core structure; responsibilities already sit
          in Problem (merged overview), so not repeated here. */}
      <section id="kz-thinking" className="mx-auto max-w-[1440px] scroll-mt-36 px-6 py-[clamp(72px,9vw,120px)] md:px-14 lg:px-20">
        <SectionHead eyebrow={eb[2]} title={c.strategyTitle} intro={c.strategyIntro} />
        {!isBatch1 && (
          <>
            <p className="mono-label mt-14 font-medium text-electric">{c.respLabel}</p>
            <RespList items={c.responsibilities} />
          </>
        )}
        <p className="mono-label mt-14 font-medium text-electric">{c.iaLabel}</p>
        <div className="mt-5 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
          {c.ia.map(([title, text], i) => (
            <CaseReveal key={title} delay={i * 0.08} y={24} className="flex min-h-[148px] min-w-0 flex-col rounded-[20px] bg-[#fffdf7] p-4 sm:min-h-[160px] sm:p-5">
              <span className="flex items-center justify-between">
                <span dir="ltr" className="text-[13px] font-[700] tracking-[0.08em] text-electric">{pad(i + 1)}</span>
                <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: CARD_ICON_COLORS[i] }} />
              </span>
              <h4 className="mt-5 text-[1.02rem] font-medium leading-snug tracking-[-0.015em] [overflow-wrap:anywhere]">{title}</h4>
              <p className="mt-2 text-[13.5px] font-medium leading-[1.5] text-ink/65 rtl:leading-[1.8]">{text}</p>
            </CaseReveal>
          ))}
        </div>
      </section>

      {/* 04 Challenge & Decision merged. */}
      <section id="kz-challenge" className="mx-auto max-w-[1440px] scroll-mt-36 px-6 pb-[clamp(72px,9vw,120px)] md:px-14 lg:px-20">
        <SectionHead eyebrow={eb[3]} title={c.decisionsLabel} />
        <div className="mt-8 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {c.challengePoints.map(([title, text], i) => (
            <CaseReveal key={title} delay={i * 0.08} y={24} className="flex min-h-[176px] min-w-0 flex-col rounded-[20px] bg-[#fdfbf3] p-4 sm:p-5 lg:min-h-[188px]">
              <p className="flex items-center gap-2.5 text-[13px] font-medium text-ink">
                <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white" style={{ color: CARD_ICON_COLORS[i] }}>
                  {CARD_ICONS[i]}
                </span>
                <span dir="ltr" className="mono-label font-medium text-ink/70">
                  {pad(i + 1)}
                </span>
              </p>
              <h4 className="mt-4 text-[clamp(1.02rem,1.25vw,1.15rem)] font-medium leading-[1.35] tracking-[-0.02em] [overflow-wrap:anywhere] rtl:leading-[1.7]">
                {title}
              </h4>
              <p className="mt-2 text-[13px] font-medium leading-[1.5] text-ink/65 rtl:leading-[1.8]">{text}</p>
            </CaseReveal>
          ))}
        </div>
      </section>

      {/* 05 Solution — real-screen accordion, design-system
          foundation under it. */}
      <section id="kz-solution" className="scroll-mt-36 border-t border-ink/10">
        <div className="mx-auto max-w-[1440px] px-6 pb-[clamp(72px,9vw,120px)] pt-[clamp(44px,6vw,72px)] md:px-14 lg:px-20">
          {/* Compact Solution header (Ashrqat, 2026-12-31: «اعمل
              الهيدر كومبكت اكتر»): same eyebrow/title/intro system
              as the other sections, smaller and tighter. */}
          <CaseReveal y={26}>
            <div className="grid items-end gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(240px,0.5fr)] lg:gap-10">
              <div className="min-w-0">
                <Eyebrow>{eb[4]}</Eyebrow>
                <h3 className="mt-3 text-[clamp(1.65rem,3vw,2.6rem)] font-[850] uppercase leading-[0.98] tracking-[-0.02em] [overflow-wrap:anywhere] rtl:leading-[1.3] rtl:tracking-normal">
                  {c.productTitle.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h3>
              </div>
              <p className="max-w-[42ch] self-end text-[13.5px] font-medium leading-[1.55] text-ink/60 rtl:leading-[1.8] lg:pb-[0.3em]">
                {c.productIntro}
              </p>
            </div>
          </CaseReveal>
          <KarzounSolutionTabs
            items={c.screens.map((screen, i) => ({
              name: screen.name,
              image: SOLUTION_IMAGES[i % SOLUTION_IMAGES.length],
              alt: c.screenAlts[i % c.screenAlts.length],
              stats: SOLUTION_STATS[lang][i % SOLUTION_STATS[lang].length],
              rows: [
                [c.purposeLabel, screen.purpose],
                [c.problemLabel, screen.problem],
                [c.decisionLabel, screen.decision],
              ] as const,
            }))}
          />
          <CaseReveal y={24} className="mt-16">
            <h4 className="text-[clamp(1.4rem,2.2vw,1.9rem)] font-[650] leading-[1.15] tracking-[-0.02em] rtl:leading-[1.5] rtl:tracking-normal">
              {c.systemTitle.join(' ')}
            </h4>
            <p className="mt-3 max-w-[72ch] text-[15px] font-medium leading-[1.6] text-ink/65 rtl:leading-[1.85]">{c.systemIntro}</p>
          </CaseReveal>
          <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {c.systemItems.map(([title, text], i) => (
              <CaseReveal key={title} delay={(i % 3) * 0.08} y={24} className="flex min-h-[132px] min-w-0 flex-col rounded-[20px] bg-[#fdfbf3] p-4 sm:p-5">
                <span dir="ltr" className="mono-label font-medium text-electric">
                  {pad(i + 1)}
                </span>
                <h4 className="mt-2.5 text-[1.05rem] font-medium leading-snug tracking-[-0.015em] [overflow-wrap:anywhere]">{title}</h4>
                <p className="mt-1.5 text-[13.5px] font-medium leading-[1.5] text-ink/65 rtl:leading-[1.8]">{text}</p>
              </CaseReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 06 Insights — dedicated spotlight on the hardest point the
          team worked on (Ashrqat, 2026-12-31), between Solution and
          Process; Process and Closing renumber to 07 and 08. */}
      <section id="kz-insights" className="scroll-mt-36 border-t border-ink/10 bg-[#faf7ef]">
        <div className="mx-auto max-w-[1440px] px-6 py-[clamp(72px,9vw,120px)] md:px-14 lg:px-20">
          <SectionHead eyebrow={ins.eyebrow} title={ins.title} intro={ins.intro} />
          <CaseReveal y={36} className="mt-12">
            <ScreenImage src={insightsDashboard} alt={ins.alt} />
            <figcaption className="mono-label mt-4 font-medium leading-relaxed text-ink/45">{ins.caption}</figcaption>
          </CaseReveal>
          {/* Insights cards in MEDAR's Problem-card style (Ashrqat,
              2026-12-31, correcting the colour version: «قصدي دول»):
              cream rounded cards, coloured dot + label on top, the
              card text large at the bottom as a quote with key
              phrases dark and the rest muted, then a footer with a
              coloured circular mark, the card title, and Insights. */}
          <div className="mt-10 grid gap-3 md:grid-cols-3">
            {ins.cards.map(([title, quote], i) => (
              <CaseReveal
                key={title}
                delay={i * 0.08}
                y={24}
                className="flex min-h-[320px] min-w-0 flex-col rounded-[24px] bg-[#f4edda] p-7 sm:min-h-[360px] lg:min-h-[400px]"
              >
                <p className="flex items-center gap-2.5 text-[15px] font-medium text-ink">
                  <span
                    aria-hidden="true"
                    className="size-3 shrink-0 rounded-full"
                    style={{ backgroundColor: ['#12805c', '#0e7cc4', '#6d28d9'][i] }}
                  />
                  Insights
                  <span dir="ltr" className="mono-label ms-auto font-medium text-ink/45">
                    {pad(i + 1)}
                  </span>
                </p>
                <blockquote className="mt-auto pt-12 text-[clamp(1.3rem,1.8vw,1.6rem)] font-medium leading-[1.45] tracking-[-0.01em] [overflow-wrap:anywhere] rtl:leading-[1.85] rtl:tracking-normal lg:pt-16">
                  <span aria-hidden="true" className="text-ink/40">“</span>
                  {quote.map(([text, strong], j) => (
                    <span key={j} className={strong ? 'text-ink' : 'text-ink/45'}>
                      {text}
                    </span>
                  ))}
                  <span aria-hidden="true" className="text-ink/40">”</span>
                </blockquote>
                <div className="mt-10 flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    dir="ltr"
                    className="mono-label flex size-11 shrink-0 items-center justify-center rounded-full font-semibold text-white"
                    style={{ backgroundColor: ['#12805c', '#0e7cc4', '#6d28d9'][i] }}
                  >
                    {pad(i + 1)}
                  </span>
                  <div className="min-w-0">
                    <h4 className="truncate text-[15px] font-semibold leading-[1.3] text-ink">{title}</h4>
                    <p className="truncate text-[13px] font-medium leading-[1.4] text-ink/50">Karzoun Insights</p>
                  </div>
                </div>
              </CaseReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 07 Process — AI-assisted workflow steps on white. */}
      <section id="kz-process" className="scroll-mt-32 border-t border-ink/10 bg-white">
        <div className="mx-auto max-w-[1440px] px-6 py-[clamp(72px,9vw,120px)] md:px-14 lg:px-20">
          <SectionHead eyebrow={`07${eb[5].slice(2)}`} title={c.aiTitle} intro={c.aiIntro} />
          <ol className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
            {c.aiTools.map(([tool, text], i) => (
              <CaseReveal as="li" key={tool} delay={(i % 4) * 0.08} y={24} className="min-w-0 border-t border-ink/15 py-7">
                <span dir="ltr" className="mono-label font-medium text-electric">
                  {pad(i + 1)}
                </span>
                <h4 dir="ltr" className="mt-4 text-start text-[1.35rem] font-bold leading-snug">
                  {tool}
                </h4>
                <p className="mt-2 text-[15px] font-medium leading-[1.55] text-ink/65 rtl:leading-[1.85]">{text}</p>
              </CaseReveal>
            ))}
          </ol>
          <p className="mt-10 max-w-[72ch] text-[16px] font-medium leading-[1.6] text-ink/70 rtl:leading-[1.9]">{c.aiNote}</p>
        </div>
      </section>

      {/* Closing — current status, outcomes, more work thumbnails. */}
      <section id="kz-closing" className="scroll-mt-32 bg-ink py-[clamp(72px,9vw,120px)] text-white">
        <CaseReveal y={30} className="mx-auto max-w-[1440px] px-6 md:px-14 lg:px-20">
          <Eyebrow dark>{`08${eb[6].slice(2)}`}</Eyebrow>
          <h3 className="mt-5 text-[clamp(2.2rem,5.4vw,5rem)] font-[850] uppercase leading-[0.94] tracking-[-0.03em] [overflow-wrap:anywhere] rtl:leading-[1.3] rtl:tracking-normal">
            {c.outcomeTitle.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </h3>
          <p className="mt-8 max-w-[60ch] text-[17px] font-medium leading-[1.6] text-white/75 rtl:leading-[1.9]">{c.outcomeIntro}</p>
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {c.outcomes.map(([title, text], i) => (
              <CaseReveal key={title} delay={i * 0.08} y={24} className="flex min-h-[200px] min-w-0 flex-col rounded-[24px] bg-white/5 p-6 ring-1 ring-white/15">
                <h4 className="text-[clamp(1.25rem,1.8vw,1.6rem)] font-medium leading-snug tracking-[-0.02em] text-lime [overflow-wrap:anywhere]">
                  {title}
                </h4>
                <p className="mt-4 text-[15px] font-medium leading-[1.55] text-white/70 rtl:leading-[1.85]">{text}</p>
              </CaseReveal>
            ))}
          </div>
          <p className="mt-12 max-w-[60ch] text-[clamp(1.25rem,2vw,1.7rem)] font-medium leading-[1.35] tracking-[-0.015em] text-white/90 rtl:leading-[1.7]">
            {c.closing}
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
          <ClosingThumbs currentId="karzoun" onNavigate={onNavigate} />
        </CaseReveal>
      </section>
    </div>
  )
}
