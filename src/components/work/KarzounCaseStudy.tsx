import { useLang } from '@/i18n/useLang'
import type { ProjectId } from '@/content/types'
import { cn, pad } from '@/lib/cn'
import Arrow from '@/components/ui/Arrow'
import ArrowSwap from '@/components/ui/ArrowSwap'
import Reveal from '@/components/ui/Reveal'

/* Karzoun case study — rebuilt 2026-12-26 from Ashrqat's own detailed
   prompt (9 sections: Hero, Overview, Challenge, Strategy & UX
   Architecture, Designing the Product, Design System, AI-Assisted
   Workflow, Outcome, Final Showcase), dressed in the exact MEDAR /
   portfolio rhythm: paper About header, hairline meta strip, numbered
   sections alternating paper/white, dark story panel, ink closing.
   Facts are hers: Senior UI/UX Designer, Nov 2025 – Mar 2026, UAE,
   SaaS web application, MVP design system from scratch, delivery
   roadmap accelerated from an estimated 12+ months to under 6 months
   as a broader product-delivery achievement (not design alone).
   No real Karzoun screens in the repo yet — every screen slot is a
   clearly labelled placeholder, never invented UI presented as real.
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
    screenPlaceholder: 'Actual product screens to be added',
    screenNote: 'Placeholder — real Karzoun interface, coming',
    heroCaption: 'Karzoun product interface — actual screens to be added',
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
        cls: 'bg-gradient-to-br from-[#5d3fd3] to-[#3b5bff] text-white shadow-[0_24px_50px_rgba(79,16,253,0.28)]',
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
        cls: 'bg-gradient-to-br from-lime to-[#e6ffb0] text-ink shadow-[0_24px_50px_rgba(179,244,1,0.35)]',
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
        cls: 'bg-[#17171c] text-white shadow-[0_24px_50px_rgba(23,23,28,0.28)]',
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
    flowLabel: 'From requirements to interface',
    flow: ['Requirements', 'User needs', 'User flows', 'Information architecture', 'Navigation logic', 'Product interface'],
    iaLabel: 'Core product structure',
    ia: [
      ['Dashboards', 'Complex data, structured for scanning and decisions.'],
      ['Administrative interfaces', 'Dense controls organised into clear, repeatable patterns.'],
      ['Core workflows', 'Multi-step tasks simplified into guided, consistent flows.'],
      ['Landing pages', 'Conversion-focused entry points in the same visual language.'],
    ],
    decisionsLabel: 'Key UX decisions',
    decisions: [
      ['Architecture before UI', 'Mapping structure and flows first, so complexity was absorbed by the system — not pushed onto the user.'],
      ['Navigation as a system', 'One predictable navigation logic across the product, instead of a new pattern per area.'],
      ['Patterns over one-offs', 'Every recurring problem solved once, as a reusable pattern, then applied everywhere.'],
    ],
    productEyebrow: '04 · Designing the product',
    productTitle: ['The interface', 'is the evidence.'],
    productIntro:
      'Dashboards, workflows, and administrative interfaces — designed as one product, not a set of separate screens. Actual Karzoun screens will sit in these frames.',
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
    systemCaption: 'Figma component library — actual screenshots to be added',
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
    screenPlaceholder: 'شاشات المنتج الحقيقية هتتضاف هنا',
    screenNote: 'مكان مخصص — واجهة Karzoun الحقيقية جاية',
    heroCaption: 'واجهة منتج Karzoun — الشاشات الحقيقية هتتضاف',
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
        cls: 'bg-gradient-to-br from-[#5d3fd3] to-[#3b5bff] text-white shadow-[0_24px_50px_rgba(79,16,253,0.28)]',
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
        cls: 'bg-gradient-to-br from-lime to-[#e6ffb0] text-ink shadow-[0_24px_50px_rgba(179,244,1,0.35)]',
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
        cls: 'bg-[#17171c] text-white shadow-[0_24px_50px_rgba(23,23,28,0.28)]',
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
    flowLabel: 'من المتطلبات للواجهة',
    flow: ['المتطلبات', 'احتياجات المستخدم', 'تدفقات الاستخدام', 'معمارية المعلومات', 'منطق التنقل', 'واجهة المنتج'],
    iaLabel: 'هيكل المنتج الأساسي',
    ia: [
      ['اللوحات', 'بيانات معقدة منظمة للمسح السريع واتخاذ القرار.'],
      ['واجهات الإدارة', 'تحكمات كثيفة منظمة في أنماط واضحة وقابلة للتكرار.'],
      ['سير العمل الأساسي', 'مهام متعددة الخطوات مبسطة لتدفقات موجهة ومتسقة.'],
      ['صفحات الهبوط', 'نقاط دخول موجهة للتحويل بنفس اللغة البصرية.'],
    ],
    decisionsLabel: 'قرارات UX أساسية',
    decisions: [
      ['المعمارية قبل الواجهة', 'رسم الهيكل والتدفقات الأول، فالتعقيد امتصه النظام — مش اتدفع على المستخدم.'],
      ['التنقل كنظام', 'منطق تنقل واحد متوقع عبر المنتج، بدل نمط جديد لكل منطقة.'],
      ['أنماط بدل حلول استثنائية', 'كل مشكلة متكررة اتحلت مرة واحدة كنمط قابل لإعادة الاستخدام، وبعدين اتطبقت في كل مكان.'],
    ],
    productEyebrow: '04 · تصميم المنتج',
    productTitle: ['الواجهة', 'هي الدليل.'],
    productIntro:
      'لوحات وسير عمل وواجهات إدارية — اتصممت كمنتج واحد، مش مجموعة شاشات منفصلة. شاشات Karzoun الحقيقية هتقعد في الإطارات دي.',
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
    systemCaption: 'مكتبة مكونات Figma — لقطات حقيقية هتتضاف',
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

function Eyebrow({ children, dark }: { children: string; dark?: boolean }) {
  return (
    <p className={cn('mono-label inline-flex w-fit items-center gap-2.5 rounded-full px-4 py-2 font-medium ring-1', dark ? 'bg-white/10 text-white/70 ring-white/15' : 'bg-white text-ink/60 ring-ink/10 shadow-[0_8px_24px_rgba(59,91,255,0.08)]')}>
      <span aria-hidden="true" className="size-[7px] shrink-0 rounded-full bg-lime ring-1 ring-ink/20" />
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
        <h3 className="mt-5 text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.025em] [overflow-wrap:anywhere] rtl:leading-[1.35]">
          {lines.map((l, i) => (
            <span key={l} className={cn('block', i === lines.length - 1 && lines.length > 1 && 'text-electric')}>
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

/* Honest placeholder frame for real Karzoun screens — labelled, never
   invented UI presented as the product. */
function ScreenPlaceholder({
  label,
  note,
  dark,
  className,
}: {
  label: string
  note: string
  dark?: boolean
  className?: string
}) {
  return (
    <figure className={cn('min-w-0 overflow-hidden rounded-[32px] shadow-[0_24px_60px_rgba(59,91,255,0.12)] ring-1', dark ? 'bg-white/5 ring-white/15' : 'bg-white ring-ink/10', className)}>
      <div aria-hidden="true" className={cn('flex items-center gap-2 border-b px-5 py-3.5', dark ? 'border-white/10' : 'border-ink/10')}>
        <span className="size-2.5 rounded-full bg-electric" />
        <span className={cn('size-2.5 rounded-full', dark ? 'bg-white/25' : 'bg-ink/15')} />
        <span className={cn('size-2.5 rounded-full', dark ? 'bg-white/25' : 'bg-ink/15')} />
        <span dir="ltr" className={cn('mono-label ms-3 truncate font-medium', dark ? 'text-white/40' : 'text-ink/40')}>
          karzoun — product interface
        </span>
      </div>
      <div
        className={cn(
          'flex aspect-[16/10] flex-col items-center justify-center gap-3 border border-dashed bg-gradient-to-br from-[#e8f1ff] via-white to-[#f2ffd9] p-6 text-center',
          dark ? 'border-white/20' : 'border-[#b9ccff]',
        )}
      >
        <span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-lime text-[18px] text-ink shadow-[0_10px_24px_rgba(179,244,1,0.45)]">
          ✦
        </span>
        <span className={cn('max-w-[34ch] text-[16px] font-medium leading-snug', dark ? 'text-white/85' : 'text-ink/75')}>{label}</span>
        <span className={cn('mono-label font-medium leading-relaxed', dark ? 'text-white/40' : 'text-ink/45')}>{note}</span>
      </div>
    </figure>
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

  const jump = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="overflow-x-clip bg-[#f3f7ff] font-medium text-ink">
      {/* 01 — Hero / project introduction, same opening rhythm as MEDAR */}
      <header className="mx-2 mt-2 rounded-[clamp(28px,4vw,48px)] bg-gradient-to-br from-[#cfe4ff] via-[#eaf3ff] to-[#f7ffe8] px-5 pb-10 pt-12 shadow-[0_30px_80px_rgba(59,91,255,0.14)] md:mx-6 md:px-10 md:pt-16 lg:px-16"><div className="mx-auto max-w-[1440px]">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(300px,0.75fr)] lg:gap-24">
          <div className="min-w-0">
            <Eyebrow>{c.heroEyebrow}</Eyebrow>
            <h2
              id="case-title"
              dir="ltr"
              className="mt-6 text-start text-[clamp(2.8rem,6.8vw,6rem)] font-semibold uppercase leading-[0.95] tracking-[-0.045em]"
            >
              KARZOUN<span className="text-electric">.</span>
            </h2>
            <p className="mt-6 max-w-[24ch] text-[clamp(1.6rem,3vw,2.6rem)] font-medium leading-[1.12] tracking-[-0.02em] rtl:leading-[1.45]">
              {c.heroHeadline}
            </p>
          </div>
          <div className="min-w-0">
            <p className="text-[clamp(1.2rem,1.9vw,1.7rem)] font-medium leading-[1.25] tracking-[-0.015em] rtl:leading-[1.6]">{c.heroLead}</p>
            <p className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-lime px-4 py-2 text-[13.5px] font-medium leading-snug text-ink shadow-[0_10px_24px_rgba(179,244,1,0.4)]">
              <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-[#58b51f]" />
              <span className="min-w-0">{c.heroStatus}</span>
            </p>
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-2 gap-3 md:mt-16 lg:grid-cols-[1fr_1.05fr_0.7fr_1.1fr_1.6fr]">
          {c.meta.map(([label, value], i) => (
            <div
              key={label}
              className={cn(
                'min-w-0 rounded-[24px] bg-white/85 px-5 py-5 shadow-[0_16px_40px_rgba(59,91,255,0.10)] ring-1 ring-white backdrop-blur',
                i === 4 && 'col-span-2 lg:col-span-1',
              )}
            >
              <dt className="mono-label font-medium text-ink/55">{label}</dt>
              <dd className="mt-3 text-[clamp(1rem,1.25vw,1.125rem)] font-medium leading-[1.35] [overflow-wrap:anywhere]">{value}</dd>
            </div>
          ))}
        </dl>

        <Reveal className="mt-12 md:mt-14">
          <ScreenPlaceholder label={c.screenPlaceholder} note={c.screenNote} />
          <figcaption className="mono-label mt-4 font-medium leading-relaxed text-ink/45">{c.heroCaption}</figcaption>
        </Reveal>
        </div>
      </header>

      {/* Sticky section navigation */}
      <nav
        aria-label="Karzoun sections"
        className="sticky top-[68px] z-20 mx-2 mt-6 rounded-full bg-white/85 shadow-[0_18px_44px_rgba(59,91,255,0.14)] ring-1 ring-ink/5 backdrop-blur-md md:top-[76px] md:mx-6"
      >
        <div className="scrollbar-none mx-auto flex max-w-[1440px] gap-1 overflow-x-auto px-5 py-2.5 md:px-10 lg:px-16">
          {c.nav.map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => jump(id)}
              className="mono-label min-h-10 shrink-0 rounded-full px-4 font-medium text-ink/60 transition-colors hover:bg-lime hover:text-ink"
            >
              {label}
            </button>
          ))}
        </div>
      </nav>

      {/* 01 — Project overview */}
      <section id="kz-overview" className="mx-auto max-w-[1440px] scroll-mt-36 px-5 py-[clamp(72px,9vw,120px)] md:px-10 lg:px-16">
        <SectionHead eyebrow={c.overviewEyebrow} title={c.overviewTitle} intro={c.overviewIntro} />
        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-24">
          <div className="min-w-0 space-y-6">
            <p className="text-[clamp(1.05rem,1.35vw,1.2rem)] font-medium leading-[1.55] rtl:leading-[1.9]">{c.overviewBody1}</p>
            <p className="text-[clamp(1.05rem,1.35vw,1.2rem)] font-medium leading-[1.55] text-ink/60 rtl:leading-[1.9]">{c.overviewBody2}</p>
          </div>
          <div className="min-w-0">
            <p className="mono-label font-medium text-electric">{c.respLabel}</p>
            <ul className="mt-5 space-y-2.5">
              {c.responsibilities.map((r, i) => (
                <li key={r} className="flex min-w-0 items-baseline gap-4 rounded-[20px] bg-white px-5 py-4 shadow-[0_12px_32px_rgba(59,91,255,0.08)] ring-1 ring-ink/5">
                  <span dir="ltr" className="mono-label shrink-0 font-medium text-electric">
                    {pad(i + 1)}
                  </span>
                  <span className="min-w-0 text-[15.5px] font-medium leading-snug rtl:leading-[1.8]">{r}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 02 — The challenge */}
      <section id="kz-challenge" className="mx-2 scroll-mt-32 rounded-[clamp(28px,4vw,48px)] bg-white py-[clamp(72px,9vw,120px)] shadow-[0_30px_80px_rgba(59,91,255,0.10)] md:mx-6">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
          <SectionHead eyebrow={c.challengeEyebrow} title={c.challengeTitle} intro={c.challengeIntro} />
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
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.challengePoints.map(([title, text], i) => (
              <div key={title} className="min-w-0 rounded-[28px] bg-[#f3f7ff] p-7 ring-1 ring-ink/5">
                <span dir="ltr" className="mono-label inline-grid size-9 place-items-center rounded-full bg-lime font-medium text-ink">
                  {pad(i + 1)}
                </span>
                <h4 className="mt-4 text-[1.35rem] font-medium leading-snug tracking-[-0.015em] [overflow-wrap:anywhere]">{title}</h4>
                <p className="mt-2 text-[15px] font-medium leading-[1.55] text-ink/65 rtl:leading-[1.85]">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 — Product strategy & UX architecture */}
      <section id="kz-strategy" className="mx-auto max-w-[1440px] scroll-mt-36 px-5 py-[clamp(72px,9vw,120px)] md:px-10 lg:px-16">
        <SectionHead eyebrow={c.strategyEyebrow} title={c.strategyTitle} intro={c.strategyIntro} />
        <p className="mono-label mt-14 font-medium text-electric">{c.flowLabel}</p>
        <ol className="mt-5 flex flex-wrap items-stretch gap-2.5">
          {c.flow.map((step, i) => (
            <li key={step} className="flex min-w-0 items-stretch gap-2.5">
              <span
                className={cn(
                  'flex min-h-[64px] items-center rounded-full px-6 py-3 text-[15px] font-medium leading-snug shadow-[0_14px_34px_rgba(59,91,255,0.10)] ring-1',
                  i === c.flow.length - 1 ? 'bg-lime text-ink ring-lime' : 'bg-white text-ink ring-ink/5',
                )}
              >
                {step}
              </span>
              {i < c.flow.length - 1 && (
                <span aria-hidden="true" className="flex items-center text-ink/35 rtl:rotate-180">
                  →
                </span>
              )}
            </li>
          ))}
        </ol>
        <p className="mono-label mt-14 font-medium text-electric">{c.iaLabel}</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {c.ia.map(([title, text]) => (
            <div key={title} className="min-w-0 rounded-[28px] bg-white p-6 shadow-[0_18px_44px_rgba(59,91,255,0.09)] ring-1 ring-ink/5 sm:p-8">
              <h4 className="text-[1.2rem] font-medium leading-snug tracking-[-0.015em] [overflow-wrap:anywhere]">{title}</h4>
              <p className="mt-3 text-[15px] font-medium leading-[1.55] text-ink/65 rtl:leading-[1.85]">{text}</p>
            </div>
          ))}
        </div>
        <p className="mono-label mt-14 font-medium text-electric">{c.decisionsLabel}</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.decisions.map(([title, text], i) => (
            <div key={title} className="min-w-0 rounded-[28px] bg-white p-7 shadow-[0_18px_44px_rgba(59,91,255,0.09)] ring-1 ring-ink/5">
              <span dir="ltr" className="mono-label font-medium text-electric">
                {pad(i + 1)}
              </span>
              <h4 className="mt-4 text-[1.35rem] font-medium leading-snug tracking-[-0.015em] [overflow-wrap:anywhere]">{title}</h4>
              <p className="mt-2 text-[15px] font-medium leading-[1.55] text-ink/65 rtl:leading-[1.85]">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 04 — Designing the product */}
      <section id="kz-product" className="mx-2 scroll-mt-32 rounded-[clamp(28px,4vw,48px)] bg-gradient-to-br from-[#eaf3ff] via-white to-[#f7ffe8] py-[clamp(72px,9vw,120px)] shadow-[0_30px_80px_rgba(59,91,255,0.10)] md:mx-6">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
          <SectionHead eyebrow={c.productEyebrow} title={c.productTitle} intro={c.productIntro} />
          <div className="mt-16 space-y-20 md:space-y-24">
            {c.screens.map((screen, i) => (
              <div key={screen.name} className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(300px,0.8fr)] lg:gap-16">
                <Reveal className={cn('min-w-0', i % 2 === 1 && 'lg:order-2')}>
                  <ScreenPlaceholder label={c.screenPlaceholder} note={c.screenNote} className="bg-white" />
                </Reveal>
                <div className={cn('min-w-0', i % 2 === 1 && 'lg:order-1')}>
                  <span dir="ltr" className="mono-label font-medium text-electric">
                    {pad(i + 1)}
                  </span>
                  <h4 className="mt-4 text-[clamp(1.6rem,2.6vw,2.4rem)] font-medium leading-[1.12] tracking-[-0.02em] [overflow-wrap:anywhere] rtl:leading-[1.4]">
                    {screen.name}
                  </h4>
                  <dl className="mt-7 space-y-3">
                    {[
                      [c.purposeLabel, screen.purpose],
                      [c.problemLabel, screen.problem],
                      [c.decisionLabel, screen.decision],
                    ].map(([label, text]) => (
                      <div key={label} className="min-w-0 rounded-[24px] bg-white/85 p-5 shadow-[0_14px_36px_rgba(59,91,255,0.08)] ring-1 ring-white">
                        <dt className="mono-label font-medium text-ink/50">{label}</dt>
                        <dd className="mt-2 text-[15.5px] font-medium leading-[1.55] text-ink/75 rtl:leading-[1.85]">{text}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05 — Building the design system */}
      <section id="kz-system" className="mx-auto max-w-[1440px] scroll-mt-36 px-5 py-[clamp(72px,9vw,120px)] md:px-10 lg:px-16">
        <SectionHead eyebrow={c.systemEyebrow} title={c.systemTitle} intro={c.systemIntro} />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.systemItems.map(([title, text], i) => (
            <div key={title} className="min-w-0 rounded-[28px] bg-white p-6 shadow-[0_18px_44px_rgba(59,91,255,0.09)] ring-1 ring-ink/5 sm:p-8">
              <span dir="ltr" className="mono-label font-medium text-electric">
                {pad(i + 1)}
              </span>
              <h4 className="mt-4 text-[1.25rem] font-medium leading-snug tracking-[-0.015em] [overflow-wrap:anywhere]">{title}</h4>
              <p className="mt-2.5 text-[15px] font-medium leading-[1.55] text-ink/65 rtl:leading-[1.85]">{text}</p>
            </div>
          ))}
        </div>
        <Reveal className="mt-4">
          <ScreenPlaceholder label={c.screenPlaceholder} note={c.systemCaption} />
        </Reveal>
      </section>

      {/* 06 — AI-assisted product workflow */}
      <section id="kz-ai" className="mx-2 scroll-mt-32 rounded-[clamp(28px,4vw,48px)] bg-gradient-to-br from-[#eaf3ff] via-white to-[#f7ffe8] py-[clamp(72px,9vw,120px)] shadow-[0_30px_80px_rgba(59,91,255,0.10)] md:mx-6">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
          <SectionHead eyebrow={c.aiEyebrow} title={c.aiTitle} intro={c.aiIntro} />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {c.aiTools.map(([tool, text], i) => (
              <Reveal
                key={tool}
                delay={i * 0.07}
                className={cn(
                  'flex min-h-[260px] min-w-0 flex-col rounded-[32px] p-6 sm:p-7',
                  i === 0 && 'bg-gradient-to-br from-[#5d3fd3] to-[#3b5bff] text-white shadow-[0_24px_50px_rgba(79,16,253,0.25)]',
                  i === 1 && 'bg-gradient-to-br from-lime to-[#e6ffb0] text-ink shadow-[0_24px_50px_rgba(179,244,1,0.35)]',
                  i === 2 && 'bg-[#17171c] text-white shadow-[0_24px_50px_rgba(23,23,28,0.25)]',
                  i === 3 && 'bg-white text-ink shadow-[0_18px_44px_rgba(59,91,255,0.10)] ring-1 ring-ink/5',
                )}
              >
                <span dir="ltr" className={cn('mono-label font-medium', i === 1 || i === 3 ? 'text-electric' : 'text-lime')}>
                  {pad(i + 1)}
                </span>
                <h4 dir="ltr" className="mt-auto pt-14 text-start text-[1.5rem] font-medium leading-tight tracking-[-0.02em]">
                  {tool}
                </h4>
                <p className={cn('mt-2.5 text-[15px] font-medium leading-[1.55] rtl:leading-[1.85]', i === 0 || i === 2 ? 'text-white/80' : 'text-ink/70')}>
                  {text}
                </p>
              </Reveal>
            ))}
          </div>
          <p className="mt-10 max-w-[72ch] text-[16px] font-medium leading-[1.6] text-ink/70 rtl:leading-[1.9]">{c.aiNote}</p>
        </div>
      </section>

      {/* 07 — Outcome & impact */}
      <section id="kz-outcome" className="mx-auto max-w-[1440px] scroll-mt-36 px-5 py-[clamp(72px,9vw,120px)] md:px-10 lg:px-16">
        <SectionHead eyebrow={c.outcomeEyebrow} title={c.outcomeTitle} intro={c.outcomeIntro} />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {c.outcomes.map(([title, text], i) => (
            <div key={title} className={cn('min-w-0 rounded-[32px] p-6 shadow-[0_20px_48px_rgba(59,91,255,0.12)] ring-1 ring-ink/5 sm:p-8', i === 0 && 'bg-white', i === 1 && 'bg-gradient-to-br from-lime to-[#e6ffb0]', i === 2 && 'bg-gradient-to-br from-[#5d3fd3] to-[#3b5bff] text-white', i === 3 && 'bg-white')}>
              <h4 className={cn('text-[clamp(1.25rem,1.8vw,1.6rem)] font-medium leading-snug tracking-[-0.02em] [overflow-wrap:anywhere]', i === 2 ? 'text-lime' : 'text-electric')}>
                {title}
              </h4>
              <p className={cn('mt-4 text-[15px] font-medium leading-[1.55] rtl:leading-[1.85]', i === 2 ? 'text-white/85' : 'text-ink/70')}>{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 08 — Final showcase + closing, same ink ending as MEDAR */}
      <section className="mx-2 mb-2 rounded-[clamp(28px,4vw,48px)] bg-gradient-to-br from-[#d9eaff] via-[#eef6ff] to-[#f2ffd9] py-[clamp(72px,9vw,120px)] shadow-[0_30px_80px_rgba(59,91,255,0.14)] md:mx-6">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">
          <SectionHead eyebrow={c.showcaseEyebrow} title={c.showcaseTitle} intro={c.closing} />
          <div className="mt-14 grid gap-4 lg:grid-cols-2">
            <Reveal className="min-w-0">
              <ScreenPlaceholder label={c.screenPlaceholder} note={c.screenNote} />
            </Reveal>
            <Reveal delay={0.08} className="min-w-0">
              <ScreenPlaceholder label={c.screenPlaceholder} note={c.screenNote} />
            </Reveal>
          </div>
          <p className="mt-12 max-w-[60ch] text-[clamp(1.25rem,2vw,1.7rem)] font-medium leading-[1.35] tracking-[-0.015em] text-ink/85 rtl:leading-[1.7]">
            {c.closing}
          </p>
          <div>
            <a
              href="mailto:ashrqat.m19@gmail.com?subject=Karzoun%20walkthrough"
              className="mt-10 inline-flex max-w-full items-center justify-center gap-3 rounded-full bg-lime px-6 py-3.5 shadow-[0_16px_36px_rgba(179,244,1,0.45)] text-center text-[15px] font-medium leading-snug text-ink transition-transform hover:-translate-y-0.5 sm:px-7"
            >
              {c.walkthrough}
              <Arrow direction="up-right" />
            </a>
          </div>

          <nav aria-label="Case study navigation" className="mt-20 grid gap-4 pt-2 sm:grid-cols-3">
            <button
              type="button"
              onClick={() => onNavigate('medar')}
              className="group flex min-w-0 flex-col items-start rounded-[28px] bg-white p-6 text-start shadow-[0_18px_44px_rgba(59,91,255,0.10)] ring-1 ring-ink/5 transition-transform hover:-translate-y-0.5"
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
              className="flex min-w-0 flex-col items-center justify-center rounded-[28px] bg-lime p-6 text-center text-ink shadow-[0_18px_44px_rgba(179,244,1,0.4)] transition-transform hover:-translate-y-0.5"
            >
              <span className="mono-label font-medium">{c.backLabel}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('noto')}
              className="group flex min-w-0 flex-col items-end rounded-[28px] bg-white p-6 text-end shadow-[0_18px_44px_rgba(59,91,255,0.10)] ring-1 ring-ink/5 transition-transform hover:-translate-y-0.5"
            >
              <span className="mono-label font-medium text-ink/50">{c.nextLabel}</span>
              <span className="mt-3 inline-flex items-center gap-3 text-2xl font-bold tracking-[-0.02em] group-hover:text-electric">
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
