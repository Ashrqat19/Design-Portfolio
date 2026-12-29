import type { ProjectCaseCopy } from './ProjectCaseStudy'

/* Per-project content for the shared MEDAR/Karzoun case-study template.
   Facts only: CV v3 (Inventor — Framer Developer, Mar–Dec 2026, Saudi,
   part-time contract; 3 bilingual Framer websites concept to live:
   Noto UK market, Samee, Easy Prep 12 pages), her existing site copy,
   and the approved bilingual case-study drafts. No invented metrics;
   VLT sector/year/touchpoints stay unstated until she confirms them. */

type PartialCopy = Omit<
  ProjectCaseCopy,
  | 'nav'
  | 'screenPlaceholder'
  | 'screenNote'
  | 'respLabel'
  | 'flowLabel'
  | 'iaLabel'
  | 'decisionsLabel'
  | 'purposeLabel'
  | 'problemLabel'
  | 'decisionLabel'
  | 'outcomeIntro'
  | 'walkthrough'
  | 'prevLabel'
  | 'backLabel'
  | 'nextLabel'
>

function en(c: PartialCopy): ProjectCaseCopy {
  return {
    nav: [
      ['overview', 'Overview'],
      ['challenge', 'Challenge'],
      ['strategy', 'Strategy'],
      ['product', 'Product'],
      ['system', 'System'],
      ['workflow', 'Workflow'],
      ['outcome', 'Outcome'],
    ],
    screenPlaceholder: 'Actual screens to be added',
    screenNote: 'Placeholder — real interface, coming',
    respLabel: 'My responsibilities',
    flowLabel: 'From brief to interface',
    iaLabel: 'Core structure',
    decisionsLabel: 'Key decisions',
    purposeLabel: 'Purpose',
    problemLabel: 'Problem',
    decisionLabel: 'Design decision',
    outcomeIntro: 'Confirmed outcomes from the engagement — no invented metrics, just what was built and what it changed.',
    walkthrough: 'Request a full walkthrough',
    prevLabel: 'Previous case',
    backLabel: 'Back to work',
    nextLabel: 'Next case',
    ...c,
  }
}

function ar(c: PartialCopy): ProjectCaseCopy {
  return {
    nav: [
      ['overview', 'نظرة عامة'],
      ['challenge', 'التحدي'],
      ['strategy', 'الاستراتيجية'],
      ['product', 'المنتج'],
      ['system', 'النظام'],
      ['workflow', 'سير العمل'],
      ['outcome', 'النتيجة'],
    ],
    screenPlaceholder: 'الشاشات الحقيقية هتتضاف هنا',
    screenNote: 'مكان مخصص — الواجهة الحقيقية جاية',
    respLabel: 'مسؤولياتي',
    flowLabel: 'من البريف للواجهة',
    iaLabel: 'الهيكل الأساسي',
    decisionsLabel: 'قرارات أساسية',
    purposeLabel: 'الهدف',
    problemLabel: 'المشكلة',
    decisionLabel: 'قرار التصميم',
    outcomeIntro: 'نتائج مؤكدة من الشغل — من غير مقاييس مخترعة، بس اللي اتبنى وإيه اللي غيّره.',
    walkthrough: 'طلب استعراض كامل',
    prevLabel: 'الحالة السابقة',
    backLabel: 'العودة للأعمال',
    nextLabel: 'الحالة التالية',
    ...c,
  }
}

export const NOTO_CONTENT = {
  en: en({
    heroEyebrow: 'Case study · Bilingual Framer website · UK market',
    heroName: 'NOTO',
    heroHeadline: 'One brand. Two languages. Zero compromises.',
    heroLead:
      'A premium bilingual digital experience for a modern food-technology brand, built in Framer — Arabic RTL and English LTR designed as equals from the first frame, not as original and translation.',
    heroStatus: 'Framer Developer · Inventor · Mar 2026 — Dec 2026',
    meta: [
      ['Role', 'Framer Developer'],
      ['Timeline', 'Mar 2026 — Dec 2026'],
      ['Market', 'UK'],
      ['Product', 'Bilingual Framer website'],
      ['Tools', 'Framer · Arabic RTL / English LTR'],
    ],
    heroCaption: 'Noto — from voice to insight, hero experience',
    overviewEyebrow: '01 · Project overview',
    overviewTitle: ['Direction as', 'architecture.'],
    overviewIntro:
      'Noto turns voice messages into actionable insights with AI-powered emotion, sentiment, and intent analysis. The site had to sell that clarity in two languages at once.',
    overviewBody1:
      'As Framer Developer at Inventor I built the site end to end — website architecture, responsive layouts, and custom interactions — one of three bilingual Framer websites delivered from concept to live production.',
    overviewBody2:
      'Arabic RTL and English LTR were planned at the layout-system level: grids, alignment, iconography, and motion direction, so both languages inherit the same structure instead of fighting it.',
    responsibilities: [
      'Website architecture in Framer',
      'Responsive bilingual layouts — Arabic RTL / English LTR',
      'Custom interactions and motion',
      'Typography pairing across Arabic and Latin scripts',
      'Reusable components for a maintainable site',
      'Performance and cross-device consistency',
    ],
    challengeEyebrow: '02 · The challenge',
    challengeTitle: 'Bilingual, without a second class.',
    challengeIntro:
      'Bilingual websites usually fail quietly: one language is designed, the other is mirrored. Noto needed the opposite — switching language changes the reading direction, never the quality.',
    story: [
      {
        metric: '2',
        badge: 'Languages, equal',
        num: '01 — The starting point',
        title: 'Arabic and English, side by side.',
        text: 'A UK-market brand that also speaks Arabic — neither audience gets the translated afterthought.',
      },
      {
        metric: 'RTL',
        badge: 'And LTR',
        num: '02 — The challenge',
        title: 'Direction without breakage.',
        text: 'Typography, spacing, and interactions have to flip direction without collapsing the rhythm of the page.',
      },
      {
        metric: '1',
        badge: 'Framer system',
        num: '03 — The foundation',
        title: 'One structure, both scripts.',
        text: 'A clean Framer structure with reusable components, so the brand team can update content in either language.',
      },
    ],
    challengePoints: [
      ['Mirrored layouts', 'The usual failure: Arabic as a flipped copy of English, with broken spacing and backwards motion.'],
      ['Typography in two scripts', 'Arabic and Latin type paired and scaled together, so headlines carry the same presence.'],
      ['Motion direction', 'Hover and scroll interactions that follow the reading direction in both languages.'],
      ['Brand confidence', 'A premium feel that survives the language switch — same polish, same rhythm.'],
      ['Maintainability', 'A structure the team can actually update without breaking the design.'],
    ],
    strategyEyebrow: '03 · Strategy & structure',
    strategyTitle: ['Structure first.', 'Languages equal.'],
    strategyIntro: 'Before pages, the site needed a skeleton that works in both directions — then every section inherits it.',
    flow: ['Brand story', 'Content architecture', 'RTL / LTR grid', 'Components', 'Interactions', 'Live site'],
    ia: [
      ['Hero', 'From voice to insight — the product promise in one screen.'],
      ['Product', 'How voice becomes emotion, sentiment, and intent analysis.'],
      ['Solutions', 'Who it serves, told without drowning the visitor.'],
      ['Pricing & trial', 'A clear path to start, in either language.'],
    ],
    decisions: [
      ['Direction as architecture', 'RTL/LTR decided at the grid level, not patched page by page.'],
      ['Type paired, not matched', 'Arabic and Latin scales tuned together for equal headline weight.'],
      ['Motion follows reading', 'Interactions animate with the direction the eye is already moving.'],
    ],
    productEyebrow: '04 · Designing the experience',
    productTitle: ['The interface', 'is the evidence.'],
    productIntro: 'The hero carries the whole pitch: a voice note becoming insight, shown — not just claimed.',
    screens: [
      {
        name: 'Hero — from voice to insight',
        purpose: 'Land the product promise in seconds, in either language.',
        problem: 'AI analysis is abstract; visitors need to see it happen.',
        decision: 'Show the transformation itself — waveform, extraction, insight — beside the headline.',
      },
      {
        name: 'Arabic RTL experience',
        purpose: 'The full site, native in Arabic.',
        problem: 'Mirrored layouts make Arabic feel like a translation.',
        decision: 'Same components, direction-aware — rhythm and hierarchy preserved.',
      },
      {
        name: 'Responsive, every device',
        purpose: 'The premium feel, intact on mobile.',
        problem: 'Bilingual layouts break first on small screens.',
        decision: 'Responsive patterns tested in both directions, not just scaled down.',
      },
    ],
    systemEyebrow: '05 · Building the system',
    systemTitle: ['Built once.', 'Used in both languages.'],
    systemIntro: 'Reusable Framer components and structured layouts — the scalable landing-page system behind the Inventor sites.',
    systemItems: [
      ['Reusable components', 'Sections built once, reused across pages and languages.'],
      ['Structured layouts', 'A grid that holds in RTL and LTR without special cases.'],
      ['Micro-interactions', 'Motion that guides the eye and respects direction.'],
      ['Responsive patterns', 'Consistent behaviour from desktop to phone.'],
      ['Performance', 'Optimised build, fast on real devices.'],
      ['Maintainable structure', 'Content updates without breaking the design.'],
    ],
    workflowEyebrow: '06 · Workflow',
    workflowTitle: ['Framer craft,', 'end to end.'],
    workflowIntro: 'Concept to live production inside Framer — design and build in one continuous pass.',
    workflowItems: [
      ['Framer', 'Architecture, layouts, and interactions built directly in Framer.'],
      ['RTL / LTR', 'Both directions designed and checked as equals.'],
      ['Motion', 'Micro-interactions and scroll behaviour, direction-aware.'],
      ['Launch', 'Delivered live — one of three bilingual sites for Inventor.'],
    ],
    workflowNote:
      'Noto was delivered as part of my Framer Developer role at Inventor (Mar–Dec 2026), alongside Samee and Easy Prep — three responsive bilingual websites from concept to live production.',
    outcomeEyebrow: '07 · Outcome & impact',
    outcomeTitle: ['Two languages.', 'One standard.'],
    outcomes: [
      ['Live bilingual site', 'Arabic and English, both first-class.'],
      ['UK market presence', 'A premium site for an international audience.'],
      ['Maintainable system', 'Reusable components the team can extend.'],
      ['Framer, end to end', 'Architecture to launch in one workflow.'],
    ],
    showcaseEyebrow: '08 · Final showcase',
    showcaseTitle: ['More than', 'a website.'],
    closing:
      'Noto is the bilingual side of my practice in one project: a brand that needed to speak two languages beautifully, and a site that lets it — without doubling the work.',
  }),
  ar: ar({
    heroEyebrow: 'دراسة حالة · موقع Framer ثنائي اللغة · السوق البريطاني',
    heroName: 'NOTO',
    heroHeadline: 'براند واحد. لغتين. صفر تنازلات.',
    heroLead:
      'تجربة رقمية فاخرة ثنائية اللغة لبراند حديث في تكنولوجيا الأغذية، مبنية بـ Framer — العربي RTL والإنجليزي LTR متصممين كمتساويين من أول إطار، مش كأصل وترجمة.',
    heroStatus: 'مطوّرة Framer · Inventor · Mar 2026 — Dec 2026',
    meta: [
      ['الدور', 'مطوّرة Framer'],
      ['المدة', 'Mar 2026 — Dec 2026'],
      ['السوق', 'بريطانيا'],
      ['المنتج', 'موقع Framer ثنائي اللغة'],
      ['الأدوات', 'Framer · عربي RTL / إنجليزي LTR'],
    ],
    heroCaption: 'Noto — من الصوت للرؤية، تجربة الـ hero',
    overviewEyebrow: '01 · نظرة عامة على المشروع',
    overviewTitle: ['الاتجاه', 'كمعمارية.'],
    overviewIntro:
      'Noto بيحوّل الرسائل الصوتية لرؤى قابلة للتنفيذ بتحليل ذكاء اصطناعي للمشاعر والنية. والموقع كان لازم يبيع الوضوح ده بلغتين في نفس الوقت.',
    overviewBody1:
      'كمطوّرة Framer في Inventor بنيت الموقع من البداية للنهاية — معمارية الموقع، التخطيطات المتجاوبة، والتفاعلات المخصصة — واحد من ثلاثة مواقع Framer ثنائية اللغة اتسلمت من الفكرة للإطلاق الفعلي.',
    overviewBody2:
      'العربي RTL والإنجليزي LTR اتخططوا على مستوى نظام التخطيط: الشبكات والمحاذاة والأيقونات واتجاه الحركة، عشان اللغتين يرثوا نفس الهيكل بدل ما يحاربوه.',
    responsibilities: [
      'معمارية الموقع في Framer',
      'تخطيطات ثنائية اللغة متجاوبة — عربي RTL / إنجليزي LTR',
      'تفاعلات وحركة مخصصة',
      'تزاوج التايبوجرافي بين الخطين العربي واللاتيني',
      'مكونات قابلة لإعادة الاستخدام لموقع قابل للصيانة',
      'الأداء والاتساق عبر الأجهزة',
    ],
    challengeEyebrow: '02 · التحدي',
    challengeTitle: 'ثنائي اللغة، من غير درجة تانية.',
    challengeIntro:
      'المواقع ثنائية اللغة بتفشل بهدوء عادة: لغة بتتصمم، والتانية بتتعكس. Noto كان محتاج العكس — تبديل اللغة يغيّر اتجاه القراءة، مش الجودة أبدًا.',
    story: [
      {
        metric: '2',
        badge: 'لغتين، متساويتين',
        num: '01 — نقطة البداية',
        title: 'العربي والإنجليزي، جنب بعض.',
        text: 'براند للسوق البريطاني بيتكلم عربي كمان — ولا جمهور بياخد نسخة مترجمة على الهامش.',
      },
      {
        metric: 'RTL',
        badge: 'و LTR',
        num: '02 — التحدي',
        title: 'اتجاه من غير كسر.',
        text: 'التايبوجرافي والمسافات والتفاعلات لازم تقلب اتجاهها من غير ما إيقاع الصفحة ينهار.',
      },
      {
        metric: '1',
        badge: 'نظام Framer',
        num: '03 — الأساس',
        title: 'هيكل واحد، للخطين.',
        text: 'هيكل Framer نضيف بمكونات قابلة لإعادة الاستخدام، ففريق البراند يقدر يحدّث المحتوى بأي لغة.',
      },
    ],
    challengePoints: [
      ['التخطيطات المعكوسة', 'الفشل المعتاد: العربي نسخة مقلوبة من الإنجليزي، بمسافات مكسورة وحركة بالعكس.'],
      ['تايبوجرافي بخطين', 'الخط العربي واللاتيني متزاوجين ومتدرجين مع بعض، فالعناوين تحمل نفس الحضور.'],
      ['اتجاه الحركة', 'تفاعلات تمرير وسكرول بتتبع اتجاه القراءة في اللغتين.'],
      ['ثقة البراند', 'إحساس فاخر بيصمد قدام تبديل اللغة — نفس اللمعة، نفس الإيقاع.'],
      ['قابلية الصيانة', 'هيكل الفريق يقدر يحدّثه فعلًا من غير ما يكسر التصميم.'],
    ],
    strategyEyebrow: '03 · الاستراتيجية والهيكل',
    strategyTitle: ['الهيكل الأول.', 'اللغتين متساويتين.'],
    strategyIntro: 'قبل الصفحات، الموقع كان محتاج هيكل بيشتغل في الاتجاهين — وبعدين كل قسم يرثه.',
    flow: ['قصة البراند', 'معمارية المحتوى', 'شبكة RTL / LTR', 'المكونات', 'التفاعلات', 'الموقع الحي'],
    ia: [
      ['الـ Hero', 'من الصوت للرؤية — وعد المنتج في شاشة واحدة.'],
      ['المنتج', 'إزاي الصوت بيبقى تحليل مشاعر ونية.'],
      ['الحلول', 'بيخدم مين، من غير ما يغرق الزائر.'],
      ['الأسعار والتجربة', 'طريق واضح للبدء، بأي لغة.'],
    ],
    decisions: [
      ['الاتجاه كمعمارية', 'الـ RTL/LTR اتقرر على مستوى الشبكة، مش ترقيع صفحة صفحة.'],
      ['خطوط متزاوجة', 'مقاييس العربي واللاتيني مضبوطة مع بعض لوزن عناوين متساوي.'],
      ['الحركة بتتبع القراءة', 'التفاعلات بتتحرك مع الاتجاه اللي العين ماشية فيه أصلًا.'],
    ],
    productEyebrow: '04 · تصميم التجربة',
    productTitle: ['الواجهة', 'هي الدليل.'],
    productIntro: 'الـ hero شايل العرض كله: رسالة صوتية بتبقى رؤية، معروضة — مش بس متقالة.',
    screens: [
      {
        name: 'الـ Hero — من الصوت للرؤية',
        purpose: 'وعد المنتج يوصل في ثواني، بأي لغة.',
        problem: 'تحليل الذكاء الاصطناعي مجرد؛ الزائر محتاج يشوفه بيحصل.',
        decision: 'عرض التحول نفسه — موجة صوتية، استخراج، رؤية — جنب العنوان.',
      },
      {
        name: 'تجربة العربي RTL',
        purpose: 'الموقع كله، أصيل بالعربي.',
        problem: 'التخطيطات المعكوسة بتخلي العربي يحس إنه ترجمة.',
        decision: 'نفس المكونات، واعية بالاتجاه — الإيقاع والتسلسل محفوظين.',
      },
      {
        name: 'متجاوب، كل جهاز',
        purpose: 'الإحساس الفاخر، سليم على الموبايل.',
        problem: 'التخطيطات ثنائية اللغة بتتكسر الأول على الشاشات الصغيرة.',
        decision: 'أنماط متجاوبة متجربة في الاتجاهين، مش مجرد تصغير.',
      },
    ],
    systemEyebrow: '05 · بناء النظام',
    systemTitle: ['اتبنى مرة.', 'واستُخدم باللغتين.'],
    systemIntro: 'مكونات Framer قابلة لإعادة الاستخدام وتخطيطات منظمة — نظام صفحات الهبوط القابل للتوسع ورا مواقع Inventor.',
    systemItems: [
      ['مكونات قابلة لإعادة الاستخدام', 'أقسام اتبنت مرة، واتعاد استخدامها عبر الصفحات واللغات.'],
      ['تخطيطات منظمة', 'شبكة بتصمد في RTL وLTR من غير حالات خاصة.'],
      ['تفاعلات دقيقة', 'حركة بتوجه العين وبتحترم الاتجاه.'],
      ['أنماط متجاوبة', 'سلوك متسق من الديسكتوب للموبايل.'],
      ['الأداء', 'بناء محسّن، سريع على أجهزة حقيقية.'],
      ['هيكل قابل للصيانة', 'تحديثات محتوى من غير كسر التصميم.'],
    ],
    workflowEyebrow: '06 · سير العمل',
    workflowTitle: ['حرفة Framer،', 'من البداية للنهاية.'],
    workflowIntro: 'من الفكرة للإطلاق الفعلي جوه Framer — تصميم وبناء في مرور واحد متصل.',
    workflowItems: [
      ['Framer', 'المعمارية والتخطيطات والتفاعلات مبنية مباشرة في Framer.'],
      ['RTL / LTR', 'الاتجاهين متصممين ومتشيكين كمتساويين.'],
      ['الحركة', 'تفاعلات دقيقة وسلوك سكرول، واعي بالاتجاه.'],
      ['الإطلاق', 'اتسلم حي — واحد من ثلاثة مواقع ثنائية اللغة لـ Inventor.'],
    ],
    workflowNote:
      'Noto اتسلم ضمن دوري كمطوّرة Framer في Inventor (Mar–Dec 2026)، جنب Samee وEasy Prep — ثلاثة مواقع ثنائية اللغة متجاوبة من الفكرة للإطلاق الفعلي.',
    outcomeEyebrow: '07 · النتيجة والأثر',
    outcomeTitle: ['لغتين.', 'معيار واحد.'],
    outcomes: [
      ['موقع ثنائي اللغة حي', 'العربي والإنجليزي، الاتنين درجة أولى.'],
      ['حضور في السوق البريطاني', 'موقع فاخر لجمهور دولي.'],
      ['نظام قابل للصيانة', 'مكونات قابلة لإعادة الاستخدام الفريق يقدر يوسعها.'],
      ['Framer، من البداية للنهاية', 'من المعمارية للإطلاق في سير عمل واحد.'],
    ],
    showcaseEyebrow: '08 · العرض الأخير',
    showcaseTitle: ['أكثر من', 'موقع.'],
    closing:
      'Noto هو جانب ثنائية اللغة في شغلي في مشروع واحد: براند محتاج يتكلم لغتين بجمال، وموقع يخليه يعمل كده — من غير مضاعفة الشغل.',
  }),
}

export const EASYPREP_CONTENT = {
  en: en({
    heroEyebrow: 'Case study · Bilingual Framer website · Inventor',
    heroName: 'EASYPREP',
    heroHeadline: 'Replace paper logs with one-click labeling.',
    heroLead:
      "A 12-page bilingual Framer website for Inventor's EasyPrep — kitchen labelling that moves operations from paper logs to a digital workflow, delivered from concept to live production.",
    heroStatus: 'Framer Developer · Inventor · Mar 2026 — Dec 2026',
    meta: [
      ['Role', 'Framer Developer'],
      ['Timeline', 'Mar 2026 — Dec 2026'],
      ['Scope', '12 pages'],
      ['Product', 'Bilingual Framer website'],
      ['Tools', 'Framer · Arabic RTL / English LTR'],
    ],
    heroCaption: 'EasyPrep — one-click labeling, hero experience',
    overviewEyebrow: '01 · Project overview',
    overviewTitle: ['From paper logs', 'to one click.'],
    overviewIntro:
      'EasyPrep moves kitchen labelling from paper to digital: whether one fridge or many branches, every label is clear, complete, and traceable. The site had to make that operational promise feel simple.',
    overviewBody1:
      'As Framer Developer at Inventor I built the 12-page bilingual website end to end — architecture, responsive layouts, and interactions — one of three Framer websites delivered from concept to live production.',
    overviewBody2:
      'Arabic RTL and English LTR share one structure and one component system, so both audiences get the same clarity the product itself promises.',
    responsibilities: [
      'Website architecture in Framer — 12 pages',
      'Responsive bilingual layouts — Arabic RTL / English LTR',
      'Custom interactions and motion',
      'Reusable components and structured layouts',
      'Performance and cross-device consistency',
      'Concept to live production delivery',
    ],
    challengeEyebrow: '02 · The challenge',
    challengeTitle: 'Operations, made obvious.',
    challengeIntro:
      'Kitchen labelling is unglamorous and critical. The challenge was presenting traceability and compliance as something effortless — in two languages, across twelve pages.',
    story: [
      {
        metric: '12',
        badge: 'Pages',
        num: '01 — The scope',
        title: 'A full product site, not a landing page.',
        text: 'Product, supplies, partners, pricing, about, news — a complete marketing site with real depth.',
      },
      {
        metric: '2',
        badge: 'Languages, equal',
        num: '02 — The challenge',
        title: 'Arabic and English, one standard.',
        text: 'RTL and LTR designed as equals, so neither market gets the mirrored afterthought.',
      },
      {
        metric: '1',
        badge: 'Click labeling',
        num: '03 — The promise',
        title: 'Paper logs, retired.',
        text: 'The whole pitch in one line: replace paper logs with one-click labeling.',
      },
    ],
    challengePoints: [
      ['Operational clarity', 'Traceability explained without jargon or clutter.'],
      ['Twelve-page depth', 'A real site structure, consistent from hero to pricing.'],
      ['Bilingual rhythm', 'Same hierarchy and confidence in Arabic and English.'],
      ['Conversion paths', 'Book a demo and pricing, always one tap away.'],
      ['Maintainability', 'Components the team can update without breaking pages.'],
    ],
    strategyEyebrow: '03 · Strategy & structure',
    strategyTitle: ['Structure first.', 'Pages second.'],
    strategyIntro: 'Twelve pages need a skeleton before they need screens — one architecture, both directions.',
    flow: ['Product story', 'Site architecture', 'RTL / LTR grid', 'Components', 'Interactions', 'Live site'],
    ia: [
      ['Product', 'EasyPrep itself — labelling, workflow, traceability.'],
      ['Supplies & partners', 'The ecosystem around the product.'],
      ['Pricing', 'Clear plans with a direct demo path.'],
      ['About & news', 'The company behind the product.'],
    ],
    decisions: [
      ['Promise in the hero', 'One-click labeling stated plainly, above the fold.'],
      ['Direction as architecture', 'RTL/LTR decided at the grid level across all 12 pages.'],
      ['Demo always reachable', 'Conversion actions persistent, never buried.'],
    ],
    productEyebrow: '04 · Designing the experience',
    productTitle: ['The interface', 'is the evidence.'],
    productIntro: 'The hero pairs the operational promise with the people who live it — kitchen teams, not stock abstraction.',
    screens: [
      {
        name: 'Hero — one-click labeling',
        purpose: 'State the transformation in one line.',
        problem: 'Labelling software sounds like paperwork.',
        decision: 'Lead with the before/after: paper logs out, one click in.',
      },
      {
        name: 'Product pages',
        purpose: 'Explain labelling, supplies, and partners clearly.',
        problem: 'Operational detail easily becomes a wall of text.',
        decision: 'Structured sections and reusable components keep depth scannable.',
      },
      {
        name: 'Arabic RTL experience',
        purpose: 'The full 12 pages, native in Arabic.',
        problem: 'Deep sites are where RTL usually breaks.',
        decision: 'Direction-aware components, checked page by page.',
      },
    ],
    systemEyebrow: '05 · Building the system',
    systemTitle: ['Built once.', 'Used on 12 pages.'],
    systemIntro: 'A scalable landing-page system with reusable components and structured layouts — shared across the Inventor sites.',
    systemItems: [
      ['Reusable components', 'Sections built once, reused across twelve pages.'],
      ['Structured layouts', 'One grid holding in RTL and LTR.'],
      ['Micro-interactions', 'Motion that guides without distracting.'],
      ['Responsive patterns', 'Consistent from desktop to phone.'],
      ['Performance', 'Optimised build for real devices.'],
      ['Maintainable structure', 'Updates without breaking the design.'],
    ],
    workflowEyebrow: '06 · Workflow',
    workflowTitle: ['Framer craft,', 'end to end.'],
    workflowIntro: 'Concept to live production inside Framer — design and build in one continuous pass.',
    workflowItems: [
      ['Framer', 'Architecture, layouts, and interactions in Framer.'],
      ['RTL / LTR', 'Both directions designed as equals.'],
      ['Motion', 'Micro-interactions, direction-aware.'],
      ['Launch', 'Delivered live among three Inventor sites.'],
    ],
    workflowNote:
      'EasyPrep was delivered as part of my Framer Developer role at Inventor (Mar–Dec 2026), alongside Noto and Samee — three responsive bilingual websites from concept to live production.',
    outcomeEyebrow: '07 · Outcome & impact',
    outcomeTitle: ['Paper out.', 'Clarity in.'],
    outcomes: [
      ['12-page live site', 'A complete product presence, not a placeholder.'],
      ['Bilingual, equal', 'Arabic and English at one standard.'],
      ['Clear conversion', 'Demo and pricing paths throughout.'],
      ['Maintainable system', 'Components ready to grow with the product.'],
    ],
    showcaseEyebrow: '08 · Final showcase',
    showcaseTitle: ['More than', 'a website.'],
    closing:
      'EasyPrep shows the operational side of my Framer work: a deep, bilingual product site that makes a critical kitchen workflow feel like one click.',
  }),
  ar: ar({
    heroEyebrow: 'دراسة حالة · موقع Framer ثنائي اللغة · Inventor',
    heroName: 'EASYPREP',
    heroHeadline: 'استبدل السجلات الورقية بملصق بنقرة واحدة.',
    heroLead:
      'موقع Framer ثنائي اللغة من 12 صفحة لمنتج EasyPrep من Inventor — ملصقات مطبخ بتنقل العمليات من السجلات الورقية لسير عمل رقمي، اتسلم من الفكرة للإطلاق الفعلي.',
    heroStatus: 'مطوّرة Framer · Inventor · Mar 2026 — Dec 2026',
    meta: [
      ['الدور', 'مطوّرة Framer'],
      ['المدة', 'Mar 2026 — Dec 2026'],
      ['النطاق', '12 صفحة'],
      ['المنتج', 'موقع Framer ثنائي اللغة'],
      ['الأدوات', 'Framer · عربي RTL / إنجليزي LTR'],
    ],
    heroCaption: 'EasyPrep — ملصق بنقرة واحدة، تجربة الـ hero',
    overviewEyebrow: '01 · نظرة عامة على المشروع',
    overviewTitle: ['من السجلات الورقية', 'لنقرة واحدة.'],
    overviewIntro:
      'EasyPrep بينقل ملصقات المطبخ من الورق للرقمي: سواء تلاجة واحدة أو فروع كتير، كل ملصق واضح وكامل وقابل للتتبع. والموقع كان لازم يخلي الوعد التشغيلي ده يحس إنه بسيط.',
    overviewBody1:
      'كمطوّرة Framer في Inventor بنيت الموقع ثنائي اللغة من 12 صفحة من البداية للنهاية — المعمارية، التخطيطات المتجاوبة، والتفاعلات — واحد من ثلاثة مواقع Framer اتسلمت من الفكرة للإطلاق الفعلي.',
    overviewBody2:
      'العربي RTL والإنجليزي LTR بيشاركوا هيكل واحد ونظام مكونات واحد، فالجمهورين بياخدوا نفس الوضوح اللي المنتج نفسه بيوعد بيه.',
    responsibilities: [
      'معمارية الموقع في Framer — 12 صفحة',
      'تخطيطات ثنائية اللغة متجاوبة — عربي RTL / إنجليزي LTR',
      'تفاعلات وحركة مخصصة',
      'مكونات قابلة لإعادة الاستخدام وتخطيطات منظمة',
      'الأداء والاتساق عبر الأجهزة',
      'التسليم من الفكرة للإطلاق الفعلي',
    ],
    challengeEyebrow: '02 · التحدي',
    challengeTitle: 'عمليات، بقت واضحة.',
    challengeIntro:
      'ملصقات المطبخ شغل مش براق بس حرج. التحدي كان تقديم التتبع والامتثال كحاجة من غير مجهود — بلغتين، عبر اتناشر صفحة.',
    story: [
      {
        metric: '12',
        badge: 'صفحة',
        num: '01 — النطاق',
        title: 'موقع منتج كامل، مش صفحة هبوط.',
        text: 'المنتج، المستلزمات، الشركاء، الأسعار، عن الشركة، الأخبار — موقع تسويقي كامل بعمق حقيقي.',
      },
      {
        metric: '2',
        badge: 'لغتين، متساويتين',
        num: '02 — التحدي',
        title: 'العربي والإنجليزي، معيار واحد.',
        text: 'الـ RTL والـ LTR متصممين كمتساويين، فولا سوق بياخد النسخة المعكوسة.',
      },
      {
        metric: '1',
        badge: 'نقرة للملصق',
        num: '03 — الوعد',
        title: 'السجلات الورقية، اتقاعدت.',
        text: 'العرض كله في سطر: استبدل السجلات الورقية بملصق بنقرة واحدة.',
      },
    ],
    challengePoints: [
      ['وضوح تشغيلي', 'التتبع متشرح من غير مصطلحات معقدة أو زحمة.'],
      ['عمق اتناشر صفحة', 'هيكل موقع حقيقي، متسق من الـ hero للأسعار.'],
      ['إيقاع ثنائي اللغة', 'نفس التسلسل والثقة بالعربي والإنجليزي.'],
      ['مسارات تحويل', 'حجز عرض والأسعار، دايمًا على بعد نقرة.'],
      ['قابلية الصيانة', 'مكونات الفريق يقدر يحدّثها من غير كسر الصفحات.'],
    ],
    strategyEyebrow: '03 · الاستراتيجية والهيكل',
    strategyTitle: ['الهيكل الأول.', 'الصفحات بعدين.'],
    strategyIntro: 'اتناشر صفحة محتاجين هيكل قبل ما يحتاجوا شاشات — معمارية واحدة، للاتجاهين.',
    flow: ['قصة المنتج', 'معمارية الموقع', 'شبكة RTL / LTR', 'المكونات', 'التفاعلات', 'الموقع الحي'],
    ia: [
      ['المنتج', 'EasyPrep نفسه — الملصقات، سير العمل، التتبع.'],
      ['المستلزمات والشركاء', 'المنظومة حوالين المنتج.'],
      ['الأسعار', 'خطط واضحة بمسار عرض مباشر.'],
      ['عن الشركة والأخبار', 'الشركة ورا المنتج.'],
    ],
    decisions: [
      ['الوعد في الـ hero', 'ملصق بنقرة واحدة متقال بوضوح، فوق الطية.'],
      ['الاتجاه كمعمارية', 'الـ RTL/LTR اتقرر على مستوى الشبكة عبر الـ 12 صفحة.'],
      ['العرض دايمًا في المتناول', 'إجراءات التحويل ثابتة، مش مدفونة أبدًا.'],
    ],
    productEyebrow: '04 · تصميم التجربة',
    productTitle: ['الواجهة', 'هي الدليل.'],
    productIntro: 'الـ hero بيقرن الوعد التشغيلي بالناس اللي عايشينه — فرق المطبخ، مش تجريد جاهز.',
    screens: [
      {
        name: 'الـ Hero — ملصق بنقرة واحدة',
        purpose: 'التحول متقال في سطر واحد.',
        problem: 'برمجيات الملصقات بتحس إنها ورقيات.',
        decision: 'البدء بالقبل/بعد: السجلات الورقية بره، نقرة واحدة جوه.',
      },
      {
        name: 'صفحات المنتج',
        purpose: 'شرح الملصقات والمستلزمات والشركاء بوضوح.',
        problem: 'التفاصيل التشغيلية بسهولة تبقى حائط نص.',
        decision: 'أقسام منظمة ومكونات قابلة لإعادة الاستخدام بتخلي العمق قابل للمسح.',
      },
      {
        name: 'تجربة العربي RTL',
        purpose: 'الـ 12 صفحة كلهم، أصيلين بالعربي.',
        problem: 'المواقع العميقة هي اللي الـ RTL بيبوظ فيها عادة.',
        decision: 'مكونات واعية بالاتجاه، متشيكة صفحة صفحة.',
      },
    ],
    systemEyebrow: '05 · بناء النظام',
    systemTitle: ['اتبنى مرة.', 'واستُخدم في 12 صفحة.'],
    systemIntro: 'نظام صفحات هبوط قابل للتوسع بمكونات قابلة لإعادة الاستخدام وتخطيطات منظمة — مشترك عبر مواقع Inventor.',
    systemItems: [
      ['مكونات قابلة لإعادة الاستخدام', 'أقسام اتبنت مرة، واتعاد استخدامها عبر اتناشر صفحة.'],
      ['تخطيطات منظمة', 'شبكة واحدة بتصمد في RTL وLTR.'],
      ['تفاعلات دقيقة', 'حركة بتوجه من غير ما تشتت.'],
      ['أنماط متجاوبة', 'متسقة من الديسكتوب للموبايل.'],
      ['الأداء', 'بناء محسّن لأجهزة حقيقية.'],
      ['هيكل قابل للصيانة', 'تحديثات من غير كسر التصميم.'],
    ],
    workflowEyebrow: '06 · سير العمل',
    workflowTitle: ['حرفة Framer،', 'من البداية للنهاية.'],
    workflowIntro: 'من الفكرة للإطلاق الفعلي جوه Framer — تصميم وبناء في مرور واحد متصل.',
    workflowItems: [
      ['Framer', 'المعمارية والتخطيطات والتفاعلات في Framer.'],
      ['RTL / LTR', 'الاتجاهين متصممين كمتساويين.'],
      ['الحركة', 'تفاعلات دقيقة، واعية بالاتجاه.'],
      ['الإطلاق', 'اتسلم حي ضمن ثلاثة مواقع Inventor.'],
    ],
    workflowNote:
      'EasyPrep اتسلم ضمن دوري كمطوّرة Framer في Inventor (Mar–Dec 2026)، جنب Noto وSamee — ثلاثة مواقع ثنائية اللغة متجاوبة من الفكرة للإطلاق الفعلي.',
    outcomeEyebrow: '07 · النتيجة والأثر',
    outcomeTitle: ['الورق بره.', 'الوضوح جوه.'],
    outcomes: [
      ['موقع حي 12 صفحة', 'حضور منتج كامل، مش مكان مؤقت.'],
      ['ثنائي اللغة، متساوي', 'العربي والإنجليزي بمعيار واحد.'],
      ['تحويل واضح', 'مسارات عرض وأسعار في كل مكان.'],
      ['نظام قابل للصيانة', 'مكونات جاهزة تكبر مع المنتج.'],
    ],
    showcaseEyebrow: '08 · العرض الأخير',
    showcaseTitle: ['أكثر من', 'موقع.'],
    closing:
      'EasyPrep بيوري الجانب التشغيلي من شغلي في Framer: موقع منتج عميق ثنائي اللغة بيخلي سير عمل مطبخ حرج يحس إنه نقرة واحدة.',
  }),
}

export const VLT_CONTENT = {
  en: en({
    heroEyebrow: 'Case study · Visual identity · Brand design',
    heroName: 'VLT',
    heroHeadline: 'A brand system, not a logo.',
    heroLead:
      'A visual identity project led as Senior Graphic Designer — creative direction, identity design, and visual communication built as a system that stays recognizable everywhere the brand shows up.',
    heroStatus: 'Senior Graphic Designer · Creative direction & identity',
    meta: [
      ['Role', 'Senior Graphic Designer'],
      ['Scope', 'Visual identity'],
      ['Focus', 'Creative direction'],
      ['Product', 'Brand system'],
      ['Craft', 'Identity · Typography · Visual communication'],
    ],
    heroCaption: 'VLT — identity system, visual language',
    overviewEyebrow: '01 · Project overview',
    overviewTitle: ['Direction before', 'decoration.'],
    overviewIntro:
      'The goal was not a mark that looks good once — it was a system that holds at any size, in any context, without improvisation.',
    overviewBody1:
      'As Senior Graphic Designer I led creative direction, identity design, and visual communication for VLT — starting from positioning: who the brand is for, what it should feel like, and what it must never look like.',
    overviewBody2:
      'Logo, color, typography, and graphic elements were designed as a kit: each piece strong alone, unmistakable together, and combinable without breaking.',
    responsibilities: [
      'Creative direction',
      'Identity design',
      'Visual communication',
      'Typography and color system',
      'Graphic elements and applications',
      'Brand consistency across touchpoints',
    ],
    challengeEyebrow: '02 · The challenge',
    challengeTitle: 'Identities die in application.',
    challengeIntro:
      'A logo that works in a presentation falls apart in the real world — each touchpoint improvising its own version until recognition dissolves.',
    story: [
      {
        metric: 'ID',
        badge: 'Identity first',
        num: '01 — The starting point',
        title: 'Positioning before pixels.',
        text: 'Who VLT is for and what it must never look like — decided before any visual exploration.',
      },
      {
        metric: 'Aa',
        badge: 'Type as voice',
        num: '02 — The challenge',
        title: 'A voice you can recognize.',
        text: 'Typography and color carrying the brand even when the logo is not in the room.',
      },
      {
        metric: '®',
        badge: 'One system',
        num: '03 — The foundation',
        title: 'Flexible, never improvised.',
        text: 'A kit of parts strict enough that every application still looks like VLT.',
      },
    ],
    challengePoints: [
      ['Recognition', 'Staying unmistakable at any size, in any context.'],
      ['Consistency', 'No touchpoint inventing its own version of the brand.'],
      ['Flexibility', 'Room to adapt without dissolving the identity.'],
      ['Typography', 'Type treated as a brand asset, not a default.'],
      ['System thinking', 'The same discipline as product design, applied to brand.'],
    ],
    strategyEyebrow: '03 · Strategy & structure',
    strategyTitle: ['Positioning first.', 'Marks second.'],
    strategyIntro: 'Every visual decision traces back to direction — who it serves, how it should feel, what it must never become.',
    flow: ['Positioning', 'Creative direction', 'Identity kit', 'Typography & color', 'Applications', 'Brand system'],
    ia: [
      ['Logo', 'The primary mark and its construction.'],
      ['Color', 'A palette with intent, not decoration.'],
      ['Typography', 'Type as a recognizable brand voice.'],
      ['Graphic elements', 'The supporting kit that makes applications cohere.'],
    ],
    decisions: [
      ['Direction before decoration', 'Positioning locked before visual exploration began.'],
      ['A kit, not a mark', 'Parts designed to combine without breaking.'],
      ['Tested where it lives', 'Identity judged in application, not only in presentation.'],
    ],
    productEyebrow: '04 · Designing the identity',
    productTitle: ['The system', 'is the evidence.'],
    productIntro: 'Identity work is proven in application — the same mark, voice, and rhythm everywhere.',
    screens: [
      {
        name: 'Identity system',
        purpose: 'One recognizable language across every touchpoint.',
        problem: 'Single-logo identities dissolve in real use.',
        decision: 'Design the kit — logo, color, type, elements — as one system.',
      },
      {
        name: 'Typography & color',
        purpose: 'Recognition even without the logo present.',
        problem: 'Generic type and color make brands interchangeable.',
        decision: 'Treat type and palette as signature assets.',
      },
      {
        name: 'Applications',
        purpose: 'The identity at work in the real world.',
        problem: 'Guideline mockups hide application failures.',
        decision: 'Judge the system where it actually appears.',
      },
    ],
    systemEyebrow: '05 · Building the system',
    systemTitle: ['Built once.', 'Recognized everywhere.'],
    systemIntro: 'The identity as a working kit — strict enough to stay VLT, flexible enough to live anywhere.',
    systemItems: [
      ['Logo & construction', 'The mark and the logic behind it.'],
      ['Color system', 'Palette with roles, not just swatches.'],
      ['Typography', 'Hierarchy and voice in type.'],
      ['Graphic elements', 'Supporting shapes and patterns.'],
      ['Application rules', 'How the kit combines in practice.'],
      ['Consistency', 'Every touchpoint, unmistakably VLT.'],
    ],
    workflowEyebrow: '06 · Workflow',
    workflowTitle: ['Taste,', 'with a system.'],
    workflowIntro: 'Creative direction leading, system thinking underneath — the foundation my product work later inherited.',
    workflowItems: [
      ['Direction', 'Positioning and creative territory first.'],
      ['Identity', 'Mark, color, and type as one kit.'],
      ['Applications', 'The system tested in real contexts.'],
      ['Handover', 'A brand the team can apply consistently.'],
    ],
    workflowNote:
      'VLT is the reminder in my portfolio that before the dashboards and design systems, there is taste — and that systems work better when someone with taste builds them.',
    outcomeEyebrow: '07 · Outcome & impact',
    outcomeTitle: ['A brand,', 'not a logo.'],
    outcomes: [
      ['Identity system', 'A kit, not a single mark.'],
      ['Creative direction', 'Leading a brand voice, not executing assets.'],
      ['Recognition', 'Consistent across touchpoints.'],
      ['Range', 'Brand craft behind the product work.'],
    ],
    showcaseEyebrow: '08 · Final showcase',
    showcaseTitle: ['More than', 'a mark.'],
    closing:
      'VLT is where the systems thinking started: an identity designed to stay itself everywhere — the same discipline I now bring to products and design systems.',
  }),
  ar: ar({
    heroEyebrow: 'دراسة حالة · هوية بصرية · تصميم براند',
    heroName: 'VLT',
    heroHeadline: 'نظام براند، مش لوجو.',
    heroLead:
      'مشروع هوية بصرية بقيادتي كمصممة جرافيك أولى — إدارة إبداعية وتصميم هوية وتواصل بصري مبنيين كنظام بيضل معروف في كل مكان البراند بيظهر فيه.',
    heroStatus: 'مصممة جرافيك أولى · إدارة إبداعية وهوية',
    meta: [
      ['الدور', 'مصممة جرافيك أولى'],
      ['النطاق', 'هوية بصرية'],
      ['التركيز', 'إدارة إبداعية'],
      ['المنتج', 'نظام براند'],
      ['الحرفة', 'هوية · تايبوجرافي · تواصل بصري'],
    ],
    heroCaption: 'VLT — نظام الهوية، اللغة البصرية',
    overviewEyebrow: '01 · نظرة عامة على المشروع',
    overviewTitle: ['الاتجاه قبل', 'الزخرفة.'],
    overviewIntro:
      'الهدف ماكانش علامة شكلها حلو مرة واحدة — كان نظام بيصمد في أي حجم، في أي سياق، من غير ارتجال.',
    overviewBody1:
      'كمصممة جرافيك أولى قدت الإدارة الإبداعية وتصميم الهوية والتواصل البصري لـ VLT — بدءًا من التموضع: البراند لمين، المفروض يحس بإيه، وإيه اللي مستحيل يبقى شكله.',
    overviewBody2:
      'اللوجو واللون والتايبوجرافي والعناصر الجرافيكية اتصمموا كطقم: كل قطعة قوية لوحدها، لا تُخطأ مع بعض، وقابلة للتركيب من غير كسر.',
    responsibilities: [
      'الإدارة الإبداعية',
      'تصميم الهوية',
      'التواصل البصري',
      'نظام التايبوجرافي واللون',
      'العناصر الجرافيكية والتطبيقات',
      'اتساق البراند عبر نقاط التواصل',
    ],
    challengeEyebrow: '02 · التحدي',
    challengeTitle: 'الهويات بتموت في التطبيق.',
    challengeIntro:
      'لوجو بيشتغل في عرض تقديمي بيقع في العالم الحقيقي — كل نقطة تواصل بترتجل نسختها لحد ما التعرف يدوب.',
    story: [
      {
        metric: 'ID',
        badge: 'الهوية الأول',
        num: '01 — نقطة البداية',
        title: 'التموضع قبل البكسل.',
        text: 'VLT لمين وإيه اللي مستحيل يبقى شكله — اتقرر قبل أي استكشاف بصري.',
      },
      {
        metric: 'Aa',
        badge: 'الخط كصوت',
        num: '02 — التحدي',
        title: 'صوت تقدر تعرفه.',
        text: 'التايبوجرافي واللون شايلين البراند حتى لما اللوجو مش في الأوضة.',
      },
      {
        metric: '®',
        badge: 'نظام واحد',
        num: '03 — الأساس',
        title: 'مرن، مش مرتجل أبدًا.',
        text: 'طقم قطع صارم كفاية إن كل تطبيق يضل شكله VLT.',
      },
    ],
    challengePoints: [
      ['التعرف', 'يضل لا يُخطأ في أي حجم، في أي سياق.'],
      ['الاتساق', 'ولا نقطة تواصل بتخترع نسختها من البراند.'],
      ['المرونة', 'مساحة للتكيف من غير ما الهوية تدوب.'],
      ['التايبوجرافي', 'الخط معامل كأصل براند، مش افتراضي.'],
      ['تفكير النظم', 'نفس انضباط تصميم المنتج، مطبق على البراند.'],
    ],
    strategyEyebrow: '03 · الاستراتيجية والهيكل',
    strategyTitle: ['التموضع الأول.', 'العلامات بعدين.'],
    strategyIntro: 'كل قرار بصري بيرجع للاتجاه — بيخدم مين، المفروض يحس بإيه، وإيه اللي مستحيل يبقاه.',
    flow: ['التموضع', 'الإدارة الإبداعية', 'طقم الهوية', 'التايبوجرافي واللون', 'التطبيقات', 'نظام البراند'],
    ia: [
      ['اللوجو', 'العلامة الأساسية وبناؤها.'],
      ['اللون', 'لوحة بقصد، مش زخرفة.'],
      ['التايبوجرافي', 'الخط كصوت براند معروف.'],
      ['العناصر الجرافيكية', 'الطقم المساند اللي بيخلي التطبيقات متماسكة.'],
    ],
    decisions: [
      ['الاتجاه قبل الزخرفة', 'التموضع اتقفل قبل ما الاستكشاف البصري يبدأ.'],
      ['طقم، مش علامة', 'قطع متصممة تتركب من غير كسر.'],
      ['متجرب فين ما يعيش', 'الهوية اتحكم عليها في التطبيق، مش في العرض بس.'],
    ],
    productEyebrow: '04 · تصميم الهوية',
    productTitle: ['النظام', 'هو الدليل.'],
    productIntro: 'شغل الهوية بيتثبت في التطبيق — نفس العلامة والصوت والإيقاع في كل مكان.',
    screens: [
      {
        name: 'نظام الهوية',
        purpose: 'لغة واحدة معروفة عبر كل نقطة تواصل.',
        problem: 'هويات اللوجو الواحد بتدوب في الاستخدام الحقيقي.',
        decision: 'تصميم الطقم — لوجو ولون وخط وعناصر — كنظام واحد.',
      },
      {
        name: 'التايبوجرافي واللون',
        purpose: 'تعرف حتى من غير اللوجو حاضر.',
        problem: 'الخط واللون العامين بيخلوا البراندات قابلة للتبديل.',
        decision: 'معاملة الخط واللوحة كأصول توقيع.',
      },
      {
        name: 'التطبيقات',
        purpose: 'الهوية شغالة في العالم الحقيقي.',
        problem: 'موكبات الإرشادات بتخبي فشل التطبيق.',
        decision: 'الحكم على النظام فين ما بيظهر فعلًا.',
      },
    ],
    systemEyebrow: '05 · بناء النظام',
    systemTitle: ['اتبنى مرة.', 'واتعرف في كل مكان.'],
    systemIntro: 'الهوية كطقم شغال — صارم كفاية يضل VLT، ومرن كفاية يعيش في أي مكان.',
    systemItems: [
      ['اللوجو والبناء', 'العلامة والمنطق وراها.'],
      ['نظام اللون', 'لوحة بأدوار، مش مجرد عينات.'],
      ['التايبوجرافي', 'تسلسل وصوت في الخط.'],
      ['العناصر الجرافيكية', 'أشكال وأنماط مساندة.'],
      ['قواعد التطبيق', 'إزاي الطقم بيتركب عمليًا.'],
      ['الاتساق', 'كل نقطة تواصل، VLT بلا خطأ.'],
    ],
    workflowEyebrow: '06 · سير العمل',
    workflowTitle: ['ذوق،', 'بنظام.'],
    workflowIntro: 'الإدارة الإبداعية بتقود، وتفكير النظم تحتها — الأساس اللي شغل المنتج ورثه بعدين.',
    workflowItems: [
      ['الاتجاه', 'التموضع والمنطقة الإبداعية الأول.'],
      ['الهوية', 'علامة ولون وخط كطقم واحد.'],
      ['التطبيقات', 'النظام متجرب في سياقات حقيقية.'],
      ['التسليم', 'براند الفريق يقدر يطبقه باتساق.'],
    ],
    workflowNote:
      'VLT هو التذكير في معرض أعمالي إن قبل الداشبوردات وأنظمة التصميم، فيه ذوق — وإن النظم بتشتغل أحسن لما حد عنده ذوق يبنيها.',
    outcomeEyebrow: '07 · النتيجة والأثر',
    outcomeTitle: ['براند،', 'مش لوجو.'],
    outcomes: [
      ['نظام هوية', 'طقم، مش علامة واحدة.'],
      ['إدارة إبداعية', 'قيادة صوت براند، مش تنفيذ أصول.'],
      ['التعرف', 'متسق عبر نقاط التواصل.'],
      ['المدى', 'حرفة براند ورا شغل المنتج.'],
    ],
    showcaseEyebrow: '08 · العرض الأخير',
    showcaseTitle: ['أكثر من', 'علامة.'],
    closing:
      'VLT هو فين تفكير النظم بدأ: هوية متصممة تضل نفسها في كل مكان — نفس الانضباط اللي بجيبه دلوقتي للمنتجات وأنظمة التصميم.',
  }),
}

/* Climate Transformation Partners — content from Ashrqat's own Framer
   case-study page (Branding, 2024, Sustainability / Carbon Markets,
   Figma · Illustrator · Photoshop). Nothing beyond that page. */
export const CTP_CONTENT = {
  en: en({
    heroEyebrow: 'Case study · Branding · Sustainability',
    heroName: 'CLIMATE TRANSFORMATION PARTNERS',
    heroHeadline: 'Corporate authority, environmental soul.',
    heroLead:
      'A distinctive and credible visual identity for a sustainability organization in carbon management and climate solutions — leading the GCC toward a low-carbon future.',
    heroStatus: 'Branding — Visual Identity · 2024',
    meta: [
      ['Role', 'Branding — Visual Identity'],
      ['Year', '2024'],
      ['Industry', 'Sustainability, Carbon Markets'],
      ['Region', 'GCC'],
      ['Tools', 'Figma · Illustrator · Photoshop'],
    ],
    heroCaption: 'Climate Transformation Partners — the identity, in the landscape it serves',
    overviewEyebrow: '01 · Project overview',
    overviewTitle: ['A greener future,', 'made credible.'],
    overviewIntro:
      'CTP is a sustainability-driven organization operating in the carbon management and climate solutions industry, on a mission to lead the GCC region toward a low-carbon future.',
    overviewBody1:
      'Through innovation, consulting, and project development in the carbon credit and decarbonization sectors, CTP speaks to audiences who do not agree easily — GCC governments, corporations, and climate-conscious investors.',
    overviewBody2:
      'The identity had to reflect leadership in sustainability and technology at once: serious enough for a boardroom, alive enough for a movement.',
    responsibilities: [
      'Visual identity design',
      'Logo concept directions',
      'Color system — green-led, blue-accented',
      'Identity flexibility across touchpoints',
      'Digital and print application thinking',
      'Room for future expansion',
    ],
    challengeEyebrow: '02 · The challenge',
    challengeTitle: 'Trust, innovation, impact — simply.',
    challengeIntro:
      'CTP services span technical and environmental domains — carbon trading, decarbonization consulting, carbon capture projects. The brand system had to communicate all three without becoming complicated.',
    story: [
      {
        metric: '2024',
        badge: 'Branding',
        num: '01 — The starting point',
        title: 'A new voice in carbon markets.',
        text: 'A distinctive identity for a rapidly emerging green economy, where credibility is the entry ticket.',
      },
      {
        metric: 'GCC',
        badge: 'Governments to investors',
        num: '02 — The challenge',
        title: 'One identity, diverse audiences.',
        text: 'Corporate authority for governments and corporations, environmental conviction for climate-conscious investors.',
      },
      {
        metric: '1',
        badge: 'Identity system',
        num: '03 — The foundation',
        title: 'Green leads, blue reassures.',
        text: 'Green dominant for sustainability, blue added for the modern, technological, trustworthy feel.',
      },
    ],
    challengePoints: [
      ['Corporate authority', 'Serious enough for GCC governments and corporations.'],
      ['Environmental aesthetic', 'Forward-thinking and alive, not institutional green-wash.'],
      ['Technical + environmental', 'Carbon trading and capture explained by one visual language.'],
      ['Accessibility & simplicity', 'Trust and innovation that stay easy to read everywhere.'],
      ['Future expansion', 'Adaptable for carbon investment products and sustainability reports.'],
    ],
    strategyEyebrow: '03 · Strategy & structure',
    strategyTitle: ['Different angles,', 'one vision.'],
    strategyIntro:
      'The concepts explore different perspectives and creative directions to best align with the vision of leading the GCC region towards a greener future.',
    flow: ['Mission', 'Audiences', 'Concept directions', 'Color system', 'Identity', 'Touchpoints'],
    ia: [
      ['The mark', 'Leaf, tree, and globe — nature and planet in one gesture.'],
      ['Color', 'Green dominant; blue for trust and technology.'],
      ['Flexibility', 'Adaptable across digital and physical environments.'],
      ['Recognition', 'Unique shapes built for instant recall.'],
    ],
    decisions: [
      ['Focus on green', 'The dominant color in all concepts, reinforcing the sustainability commitment.'],
      ['Blue as reassurance', 'Added in some directions for a modern, trustworthy, technological feel.'],
      ['Distinctive and memorable', 'Unique shapes and symbols so CTP stands out among competitors.'],
    ],
    productEyebrow: '04 · Designing the identity',
    productTitle: ['The concepts', 'are the evidence.'],
    productIntro: 'Multiple directions, one brief: a mark that carries carbon credibility and climate hope in the same shape.',
    screens: [
      {
        name: 'Concept directions',
        purpose: 'Explore distinct creative angles before committing.',
        problem: 'One direction risks missing the audience that matters most.',
        decision: 'Leaf, drop, tree, and globe constructions — each tested against the same brief.',
      },
      {
        name: 'Identity in context',
        purpose: 'The chosen mark at work across backgrounds and tones.',
        problem: 'Identities fail when they only work on white.',
        decision: 'The mark holds on photography, green, sand, and white alike.',
      },
      {
        name: 'Built to expand',
        purpose: 'Room for carbon investment products and sustainability reports.',
        problem: 'A narrow identity breaks at the first new service.',
        decision: 'A flexible system, designed for growth from day one.',
      },
    ],
    systemEyebrow: '05 · Building the system',
    systemTitle: ['Flexible,', 'never diluted.'],
    systemIntro: 'Visual flexibility as a system property: the identity maintains itself across digital and physical touchpoints.',
    systemItems: [
      ['The mark', 'Instant recognition through a unique leaf-tree construction.'],
      ['Color system', 'Green-led palette with blue for trust and technology.'],
      ['Adaptability', 'Digital and print, photography and flat color.'],
      ['Distinctiveness', 'Set apart from sustainability and carbon-market competitors.'],
      ['Simplicity', 'Accessible and clear at any size.'],
      ['Expansion room', 'Ready for new products and reports.'],
    ],
    workflowEyebrow: '06 · Workflow',
    workflowTitle: ['Concepts first,', 'commitment second.'],
    workflowIntro: 'Exploration across directions, then refinement of the identity that best carried the mission.',
    workflowItems: [
      ['Figma', 'Concept boards and identity presentation.'],
      ['Illustrator', 'Mark construction and vector refinement.'],
      ['Photoshop', 'Identity in photographic context.'],
      ['Directions', 'Multiple angles, judged against one vision.'],
    ],
    workflowNote:
      'Tools on the project: Figma, Illustrator, and Photoshop — concept exploration through to the final identity system, 2024.',
    outcomeEyebrow: '07 · Outcome & impact',
    outcomeTitle: ['Credible,', 'and unmistakably green.'],
    outcomes: [
      ['Distinctive identity', 'A mark built for instant recognition and recall.'],
      ['Balanced tone', 'Corporate authority with an environmental aesthetic.'],
      ['Flexible system', 'One identity across digital and physical touchpoints.'],
      ['Ready to grow', 'Adaptable for future products and reports.'],
    ],
    showcaseEyebrow: '08 · Final showcase',
    showcaseTitle: ['Building a greener world,', 'one solution at a time.'],
    closing:
      'CTP is branding where the stakes are literal: an identity that had to make carbon markets feel trustworthy and a low-carbon future feel possible — in one mark.',
  }),
  ar: ar({
    heroEyebrow: 'دراسة حالة · هوية تجارية · استدامة',
    heroName: 'CLIMATE TRANSFORMATION PARTNERS',
    heroHeadline: 'هيبة شركات، بروح بيئية.',
    heroLead:
      'هوية بصرية مميزة وموثوقة لمنظمة استدامة شغالة في إدارة الكربون وحلول المناخ — بتقود الخليج نحو مستقبل منخفض الكربون.',
    heroStatus: 'هوية تجارية — هوية بصرية · 2024',
    meta: [
      ['الدور', 'هوية تجارية — هوية بصرية'],
      ['السنة', '2024'],
      ['القطاع', 'الاستدامة، أسواق الكربون'],
      ['المنطقة', 'الخليج'],
      ['الأدوات', 'Figma · Illustrator · Photoshop'],
    ],
    heroCaption: 'Climate Transformation Partners — الهوية، في الطبيعة اللي بتخدمها',
    overviewEyebrow: '01 · نظرة عامة على المشروع',
    overviewTitle: ['مستقبل أخضر،', 'بمصداقية.'],
    overviewIntro:
      'CTP منظمة مدفوعة بالاستدامة شغالة في قطاع إدارة الكربون وحلول المناخ، في مهمة لقيادة منطقة الخليج نحو مستقبل منخفض الكربون.',
    overviewBody1:
      'من خلال الابتكار والاستشارات وتطوير المشاريع في قطاعات أرصدة الكربون وإزالة الكربون، CTP بتخاطب جمهور مش بيقتنع بسهولة — حكومات وشركات الخليج ومستثمرين واعين بالمناخ.',
    overviewBody2:
      'الهوية كان لازم تعكس الريادة في الاستدامة والتكنولوجيا في نفس الوقت: جادة كفاية لقاعة اجتماعات، وحية كفاية لحركة.',
    responsibilities: [
      'تصميم الهوية البصرية',
      'اتجاهات مفاهيم الشعار',
      'نظام الألوان — أخضر قائد، أزرق مساند',
      'مرونة الهوية عبر نقاط التواصل',
      'تفكير التطبيق رقميًا ومطبوعًا',
      'مساحة للتوسع المستقبلي',
    ],
    challengeEyebrow: '02 · التحدي',
    challengeTitle: 'ثقة وابتكار وأثر — ببساطة.',
    challengeIntro:
      'خدمات CTP بتمتد عبر مجالات تقنية وبيئية — تداول الكربون، استشارات إزالة الكربون، مشاريع احتجاز الكربون. نظام البراند كان لازم يوصل التلاتة من غير ما يتعقد.',
    story: [
      {
        metric: '2024',
        badge: 'هوية تجارية',
        num: '01 — نقطة البداية',
        title: 'صوت جديد في أسواق الكربون.',
        text: 'هوية مميزة لاقتصاد أخضر ناشئ بسرعة، المصداقية فيه هي تذكرة الدخول.',
      },
      {
        metric: 'GCC',
        badge: 'من الحكومات للمستثمرين',
        num: '02 — التحدي',
        title: 'هوية واحدة، جمهور متنوع.',
        text: 'هيبة شركات للحكومات والشركات، وقناعة بيئية للمستثمرين الواعين بالمناخ.',
      },
      {
        metric: '1',
        badge: 'نظام هوية',
        num: '03 — الأساس',
        title: 'الأخضر يقود، والأزرق يطمن.',
        text: 'الأخضر مهيمن للاستدامة، والأزرق مضاف للإحساس العصري التكنولوجي الموثوق.',
      },
    ],
    challengePoints: [
      ['هيبة الشركات', 'جادة كفاية لحكومات وشركات الخليج.'],
      ['جمالية بيئية', 'متطلعة للمستقبل وحية، مش غسيل أخضر مؤسسي.'],
      ['تقني + بيئي', 'تداول واحتجاز الكربون متشرحين بلغة بصرية واحدة.'],
      ['وضوح وبساطة', 'ثقة وابتكار بيضلوا سهلين القراءة في كل مكان.'],
      ['توسع مستقبلي', 'قابلة للتكيف مع منتجات استثمار الكربون وتقارير الاستدامة.'],
    ],
    strategyEyebrow: '03 · الاستراتيجية والهيكل',
    strategyTitle: ['زوايا مختلفة،', 'رؤية واحدة.'],
    strategyIntro:
      'المفاهيم بتستكشف منظورات واتجاهات إبداعية مختلفة عشان تتوافق بأفضل شكل مع رؤية قيادة الخليج نحو مستقبل أخضر.',
    flow: ['المهمة', 'الجمهور', 'اتجاهات المفاهيم', 'نظام الألوان', 'الهوية', 'نقاط التواصل'],
    ia: [
      ['العلامة', 'ورقة وشجرة وكوكب — الطبيعة والأرض في إيماءة واحدة.'],
      ['اللون', 'الأخضر مهيمن؛ والأزرق للثقة والتكنولوجيا.'],
      ['المرونة', 'قابلة للتكيف عبر البيئات الرقمية والمادية.'],
      ['التعرف', 'أشكال فريدة مبنية للتذكر الفوري.'],
    ],
    decisions: [
      ['التركيز على الأخضر', 'اللون المهيمن في كل المفاهيم، بيعزز التزام الاستدامة.'],
      ['الأزرق كطمأنينة', 'مضاف في بعض الاتجاهات لإحساس عصري موثوق تكنولوجي.'],
      ['مميزة وسهلة التذكر', 'أشكال ورموز فريدة عشان CTP تبرز بين المنافسين.'],
    ],
    productEyebrow: '04 · تصميم الهوية',
    productTitle: ['المفاهيم', 'هي الدليل.'],
    productIntro: 'اتجاهات متعددة، بريف واحد: علامة شايلة مصداقية الكربون وأمل المناخ في نفس الشكل.',
    screens: [
      {
        name: 'اتجاهات المفاهيم',
        purpose: 'استكشاف زوايا إبداعية مميزة قبل الالتزام.',
        problem: 'اتجاه واحد بيخاطر بفقدان الجمهور الأهم.',
        decision: 'بناءات ورقة وقطرة وشجرة وكوكب — كل واحدة متجربة قدام نفس البريف.',
      },
      {
        name: 'الهوية في سياقها',
        purpose: 'العلامة المختارة شغالة عبر خلفيات ودرجات مختلفة.',
        problem: 'الهويات بتفشل لما تشتغل على الأبيض بس.',
        decision: 'العلامة بتصمد على التصوير والأخضر والرمل والأبيض على حد سواء.',
      },
      {
        name: 'مبنية للتوسع',
        purpose: 'مساحة لمنتجات استثمار الكربون وتقارير الاستدامة.',
        problem: 'هوية ضيقة بتتكسر عند أول خدمة جديدة.',
        decision: 'نظام مرن، متصمم للنمو من اليوم الأول.',
      },
    ],
    systemEyebrow: '05 · بناء النظام',
    systemTitle: ['مرنة،', 'مش مخففة أبدًا.'],
    systemIntro: 'المرونة البصرية كخاصية نظام: الهوية بتحافظ على نفسها عبر نقاط التواصل الرقمية والمادية.',
    systemItems: [
      ['العلامة', 'تعرف فوري من خلال بناء ورقة-شجرة فريد.'],
      ['نظام الألوان', 'لوحة بقيادة الأخضر مع أزرق للثقة والتكنولوجيا.'],
      ['قابلية التكيف', 'رقمي ومطبوع، تصوير ولون مسطح.'],
      ['التميز', 'منفصلة عن منافسي الاستدامة وأسواق الكربون.'],
      ['البساطة', 'واضحة ومفهومة في أي حجم.'],
      ['مساحة توسع', 'جاهزة لمنتجات وتقارير جديدة.'],
    ],
    workflowEyebrow: '06 · سير العمل',
    workflowTitle: ['المفاهيم الأول،', 'الالتزام بعدين.'],
    workflowIntro: 'استكشاف عبر الاتجاهات، وبعدين صقل الهوية اللي حملت المهمة بأفضل شكل.',
    workflowItems: [
      ['Figma', 'لوحات المفاهيم وعرض الهوية.'],
      ['Illustrator', 'بناء العلامة وصقل الفيكتور.'],
      ['Photoshop', 'الهوية في سياق تصويري.'],
      ['الاتجاهات', 'زوايا متعددة، اتحكم عليها قدام رؤية واحدة.'],
    ],
    workflowNote:
      'أدوات المشروع: Figma وIllustrator وPhotoshop — من استكشاف المفاهيم لنظام الهوية النهائي، 2024.',
    outcomeEyebrow: '07 · النتيجة والأثر',
    outcomeTitle: ['موثوقة،', 'وخضرا لا تُخطأ.'],
    outcomes: [
      ['هوية مميزة', 'علامة مبنية للتعرف والتذكر الفوري.'],
      ['نبرة متوازنة', 'هيبة شركات بجمالية بيئية.'],
      ['نظام مرن', 'هوية واحدة عبر نقاط التواصل الرقمية والمادية.'],
      ['جاهزة للنمو', 'قابلة للتكيف مع منتجات وتقارير مستقبلية.'],
    ],
    showcaseEyebrow: '08 · العرض الأخير',
    showcaseTitle: ['بناء عالم أخضر،', 'حل واحد في كل مرة.'],
    closing:
      'CTP هوية تجارية المخاطر فيها حرفية: هوية كان لازم تخلي أسواق الكربون تحس بالثقة ومستقبل منخفض الكربون يحس إنه ممكن — في علامة واحدة.',
  }),
}

/* IDSC App — content from Ashrqat's own Behance project page
   (published June 2026; Government, app design, RTL, Arabic,
   economy, UI/UX, visual identity, mobile app; tool: Figma)
   and the eight real app screens she supplied (home, sectors,
   capital markets, commodities, prices, indicators, state
   budget, settings).
   Nothing beyond that: no launch or outcome claims. */
export const IDSC_CONTENT = {
  en: en({
    heroEyebrow: 'Case study · Government mobile app · Arabic RTL',
    heroName: 'IDSC APP',
    heroHeadline: 'Economic data, made readable.',
    heroLead:
      "A mobile application designed for Egypt's Information and Decision Support Center (IDSC), transforming complex economic data, reports, indicators, and multimedia content into an accessible and intuitive mobile experience.",
    heroStatus: 'Sole UI/UX Designer — Mobile App · 2026',
    meta: [
      ['Role', 'Sole UI/UX Designer — Mobile App'],
      ['Year', '2026'],
      ['Sector', 'Government · Economy'],
      ['Audience', 'Policymakers · Researchers · Decision-makers'],
      ['Tools', 'Figma'],
    ],
    heroCaption: 'IDSC App — home, sectors, markets, commodities, prices, indicators, and budget in one Arabic RTL experience',
    overviewEyebrow: '01 · Project overview',
    overviewTitle: ['Complex data,', 'clear decisions.'],
    overviewIntro:
      "IDSC is Egypt's Information and Decision Support Center. Its economic data, reports, indicators, and multimedia content serve the people who shape policy — policymakers, researchers, consultants, and decision-makers.",
    overviewBody1:
      'The app brings that material into one mobile experience: economic indicators with their movement over time, sector entry points, news, and reports and publications.',
    overviewBody2:
      'Arabic RTL throughout, designed so dense economic content stays scannable on a phone — charts, percentages, and headlines each readable at a glance. A real project, designed end to end: as the sole UI/UX designer, I turned dense economic data — sectors, capital markets, commodities, prices, indicators, and the state budget — into a clear Arabic RTL mobile experience for decision-makers and researchers.',
    responsibilities: [
      'End-to-end UI/UX design — sole designer',
      'Arabic RTL interface design',
      'Economic indicators presentation',
      'News and reports experience',
      'Sector-based navigation',
      'Visual identity application',
    ],
    challengeEyebrow: '02 · The challenge',
    challengeTitle: 'Density without confusion.',
    challengeIntro:
      'Economic data is inherently dense — indicators, percentages, charts, reports. The challenge was making it accessible and intuitive on mobile without flattening what decision-makers actually need.',
    story: [
      {
        metric: 'IDSC',
        badge: 'Egypt · Government',
        num: '01 — The starting point',
        title: 'Data that informs decisions.',
        text: 'Reports, indicators, and multimedia content produced for policymakers and researchers.',
      },
      {
        metric: 'RTL',
        badge: 'Arabic first',
        num: '02 — The challenge',
        title: 'Complex content, small screen.',
        text: 'Charts, percentages, and long Arabic headlines had to stay clear and scannable on mobile.',
      },
      {
        metric: '1',
        badge: 'Mobile experience',
        num: '03 — The foundation',
        title: 'Everything in one place.',
        text: 'Indicators, sectors, news, and reports unified in a single intuitive app.',
      },
    ],
    challengePoints: [
      ['Complex economic data', 'Indicators and percentages that must read instantly.'],
      ['Reports & publications', 'Long-form content that still belongs on a phone.'],
      ['Multimedia content', 'News and media alongside the numbers.'],
      ['Expert audience', 'Policymakers and researchers who need precision, not simplification.'],
      ['Arabic RTL', 'A fully right-to-left experience, charts included.'],
    ],
    strategyEyebrow: '03 · Strategy & structure',
    strategyTitle: ['Sectors first,', 'depth on tap.'],
    strategyIntro:
      'The home screen opens with the sectors that matter to the user, then news, then reports and publications — the app organized the way its audience thinks.',
    flow: ['Home', 'Sectors', 'Indicators', 'News', 'Reports', 'Article'],
    ia: [
      ['Home', 'Sectors that matter to you, news, reports and publications.'],
      ['Indicators', 'Economic indicators with change percentage and trend chart.'],
      ['News', 'Headlines with imagery, dates, and save/share actions.'],
      ['Reports', 'Publications reachable from the same home flow.'],
    ],
    decisions: [
      ['Sector entry points', 'Economy, agriculture, and more as direct doors from home.'],
      ['Trend at a glance', 'Change percentage and a six-month chart on the markets screen.'],
      ['Calm purple system', 'A government-credible palette that keeps data the hero.'],
    ],
    productEyebrow: '04 · Designing the product',
    productTitle: ['The screens', 'are the evidence.'],
    productIntro:
      'Home, sectors, capital markets, commodities, prices, indicators, state budget, and settings — the surfaces where economic content becomes a daily mobile habit.',
    screens: [
      {
        name: 'Home — sectors, news, reports',
        purpose: 'One entry point for everything IDSC publishes.',
        problem: 'Data, news, and reports competing for the same first screen.',
        decision: 'Sectors first, then news, then reports and publications — clear hierarchy, Arabic RTL.',
      },
      {
        name: 'Sectors — pick what matters',
        purpose: 'Personal entry points across twelve sectors.',
        problem: 'A government center covering everything from economy to environment to transport.',
        decision: 'Visual sector tiles with a clear selected state, so users follow only their sectors.',
      },
      {
        name: 'Capital markets',
        purpose: 'Market movement readable in seconds.',
        problem: 'Indices, percentages, and charts that overwhelm on mobile.',
        decision: 'Change percentage up front, six-month trend chart below, market and range filters within reach.',
      },
      {
        name: 'Commodities',
        purpose: 'Local and global commodity prices at a glance.',
        problem: 'Dense price data with daily and annual movement to compare.',
        decision: 'Price cards with daily and annual change side by side, filtered by commodity type.',
      },
      {
        name: 'Prices',
        purpose: 'The latest prices with their trend.',
        problem: 'A single price means little without its movement over time.',
        decision: 'Latest price cards paired with change percentage and a six-month chart.',
      },
      {
        name: 'Indicators — local and international',
        purpose: 'Key economic indicators in one scannable list.',
        problem: 'Budget, deficit, and support figures buried in long reports.',
        decision: 'Indicator cards with the headline value, annual change, and period — split into local and international tabs.',
      },
      {
        name: 'State general budget',
        purpose: 'Public revenue development, chart and table together.',
        problem: 'Fiscal series that need both a trend view and exact yearly values.',
        decision: 'A revenue chart with its source named, above a table of tax revenues by fiscal year.',
      },
      {
        name: 'Settings',
        purpose: 'Account and app preferences in one calm place.',
        problem: 'Notifications, language, and appearance scattered across the app.',
        decision: 'Grouped account and app sections — notifications, Arabic language, night mode, sources, privacy, and support.',
      },
    ],
    systemEyebrow: '05 · Building the system',
    systemTitle: ['One system,', 'every sector.'],
    systemIntro: 'A consistent Arabic RTL interface system across indicators, news, and reports — same cards, same navigation, same calm.',
    systemItems: [
      ['Arabic RTL', 'Right-to-left layout across every screen.'],
      ['Data cards', 'Percentages and charts in consistent, scannable cards.'],
      ['Sector tiles', 'Visual entry points per sector.'],
      ['News cards', 'Imagery, headline, date — one repeatable pattern.'],
      ['Bottom navigation', 'Home, favorites, search, settings.'],
      ['Visual identity', 'Purple-led identity applied across the app.'],
    ],
    workflowEyebrow: '06 · Workflow',
    workflowTitle: ['Designed in Figma,', 'for Arabic first.'],
    workflowIntro: 'Structuring the information architecture around how economic data is scanned — from sectors down to individual indicators — then designing each screen in Arabic RTL with consistent patterns for charts, lists, and detail views. Interface design in Figma, with the Arabic RTL experience as the primary canvas — not a translation of an English layout.',
    workflowItems: [
      ['Figma', 'Interface design and presentation.'],
      ['Arabic RTL', 'Layout, typography, and charts designed right-to-left.'],
      ['Data design', 'Indicators and trends shaped for mobile reading.'],
      ['Visual identity', 'Identity applied consistently across screens.'],
    ],
    workflowNote: 'Tool on the project: Figma. Published on Behance in June 2026.',
    outcomeEyebrow: '07 · Outcome & impact',
    outcomeTitle: ['Accessible,', 'and decision-ready.'],
    outcomes: [
      ['Unified experience', 'Data, reports, indicators, and multimedia in one app.'],
      ['Readable density', 'Complex economic content made scannable on mobile.'],
      ['Arabic RTL first', 'Designed for its audience in their language and direction.'],
      ['Expert-friendly', 'Built for policymakers, researchers, and decision-makers.'],
    ],
    showcaseEyebrow: '08 · Final showcase',
    showcaseTitle: ['Information,', 'in support of decisions.'],
    closing:
      'IDSC App is government data design at its most literal: economic complexity turned into a calm, Arabic, mobile experience for the people who decide.',
  }),
  ar: ar({
    heroEyebrow: 'دراسة حالة · تطبيق موبايل حكومي · عربي RTL',
    heroName: 'IDSC APP',
    heroHeadline: 'بيانات اقتصادية، سهلة القراءة.',
    heroLead:
      'تطبيق موبايل مصمم لمركز المعلومات ودعم اتخاذ القرار (IDSC) في مصر، بيحوّل البيانات والتقارير والمؤشرات الاقتصادية المعقدة والمحتوى متعدد الوسائط لتجربة موبايل سهلة وبديهية.',
    heroStatus: 'UI/UX designer وحيدة — تطبيق موبايل · 2026',
    meta: [
      ['الدور', 'UI/UX designer وحيدة — تطبيق موبايل'],
      ['السنة', '2026'],
      ['القطاع', 'حكومي · اقتصاد'],
      ['الجمهور', 'صناع سياسات · باحثون · صناع قرار'],
      ['الأدوات', 'Figma'],
    ],
    heroCaption: 'IDSC App — الرئيسية والقطاعات وأسواق المال والسلع والأسعار والمؤشرات والموازنة في تجربة عربية RTL واحدة',
    overviewEyebrow: '01 · نظرة عامة على المشروع',
    overviewTitle: ['بيانات معقدة،', 'قرارات واضحة.'],
    overviewIntro:
      'IDSC هو مركز المعلومات ودعم اتخاذ القرار في مصر. بياناته وتقاريره ومؤشراته الاقتصادية ومحتواه متعدد الوسائط بيخدموا اللي بيشكّلوا السياسات — صناع السياسات والباحثين والمستشارين وصناع القرار.',
    overviewBody1:
      'التطبيق بيجمع المادة دي في تجربة موبايل واحدة: مؤشرات اقتصادية بحركتها عبر الزمن، ومداخل للقطاعات، وأخبار، وتقارير وإصدارات.',
    overviewBody2:
      'عربي RTL بالكامل، مصمم بحيث المحتوى الاقتصادي الكثيف يفضل سهل المسح على الموبايل — الرسوم والنسب والعناوين كلها تتقري من نظرة واحدة. مشروع حقيقي، صممته من البداية للنهاية كـ UI/UX designer وحيدة، وحولت بيانات اقتصادية كثيفة — قطاعات وأسواق مال وسلع وأسعار ومؤشرات وموازنة الدولة — لتجربة موبايل عربية RTL واضحة لصناع القرار والباحثين.',
    responsibilities: [
      'تصميم UI/UX من البداية للنهاية — المصممة الوحيدة',
      'تصميم واجهة عربية RTL',
      'عرض المؤشرات الاقتصادية',
      'تجربة الأخبار والتقارير',
      'تنقل حسب القطاعات',
      'تطبيق الهوية البصرية',
    ],
    challengeEyebrow: '02 · التحدي',
    challengeTitle: 'كثافة من غير ارتباك.',
    challengeIntro:
      'البيانات الاقتصادية كثيفة بطبيعتها — مؤشرات ونسب ورسوم وتقارير. التحدي كان جعلها سهلة وبديهية على الموبايل من غير تسطيح اللي صناع القرار محتاجينه فعلًا.',
    story: [
      {
        metric: 'IDSC',
        badge: 'مصر · حكومي',
        num: '01 — نقطة البداية',
        title: 'بيانات بتغذي القرارات.',
        text: 'تقارير ومؤشرات ومحتوى متعدد الوسائط منتج لصناع السياسات والباحثين.',
      },
      {
        metric: 'RTL',
        badge: 'العربية أولًا',
        num: '02 — التحدي',
        title: 'محتوى معقد، شاشة صغيرة.',
        text: 'الرسوم والنسب والعناوين العربية الطويلة كان لازم تفضل واضحة وسهلة المسح على الموبايل.',
      },
      {
        metric: '1',
        badge: 'تجربة موبايل',
        num: '03 — الأساس',
        title: 'كل حاجة في مكان واحد.',
        text: 'مؤشرات وقطاعات وأخبار وتقارير متحدة في تطبيق واحد بديهي.',
      },
    ],
    challengePoints: [
      ['بيانات اقتصادية معقدة', 'مؤشرات ونسب لازم تتقري فورًا.'],
      ['تقارير وإصدارات', 'محتوى طويل لسه مكانه على الموبايل.'],
      ['محتوى متعدد الوسائط', 'أخبار ووسائط جنب الأرقام.'],
      ['جمهور خبير', 'صناع سياسات وباحثون محتاجين دقة، مش تبسيط.'],
      ['عربي RTL', 'تجربة من اليمين لليسار بالكامل، الرسوم كمان.'],
    ],
    strategyEyebrow: '03 · الاستراتيجية والهيكل',
    strategyTitle: ['القطاعات الأول،', 'والعمق بلمسة.'],
    strategyIntro:
      'الشاشة الرئيسية بتفتح بالقطاعات اللي تهم المستخدم، وبعدين الأخبار، وبعدين التقارير والإصدارات — التطبيق منظم زي ما جمهوره بيفكر.',
    flow: ['الرئيسية', 'القطاعات', 'المؤشرات', 'الأخبار', 'التقارير', 'المقال'],
    ia: [
      ['الرئيسية', 'القطاعات اللي تهمك، أخبار، تقارير وإصدارات.'],
      ['المؤشرات', 'مؤشرات اقتصادية بنسبة التغير ورسم الاتجاه.'],
      ['الأخبار', 'عناوين بصور وتواريخ وإجراءات حفظ ومشاركة.'],
      ['التقارير', 'إصدارات توصلها من نفس تدفق الرئيسية.'],
    ],
    decisions: [
      ['مداخل القطاعات', 'الاقتصاد والزراعة وغيرها كأبواب مباشرة من الرئيسية.'],
      ['الاتجاه من نظرة', 'نسبة التغير ورسم ستة أشهر في شاشة أسواق المال.'],
      ['نظام بنفسجي هادي', 'لوحة موثوقة حكوميًا بتخلي البيانات هي البطل.'],
    ],
    productEyebrow: '04 · تصميم المنتج',
    productTitle: ['الشاشات', 'هي الدليل.'],
    productIntro:
      'الرئيسية والقطاعات وأسواق المال والسلع والأسعار والمؤشرات والموازنة العامة والإعدادات — الأسطح اللي المحتوى الاقتصادي بيتحول فيها لعادة موبايل يومية.',
    screens: [
      {
        name: 'الرئيسية — قطاعات وأخبار وتقارير',
        purpose: 'نقطة دخول واحدة لكل اللي IDSC بينشره.',
        problem: 'بيانات وأخبار وتقارير بتتنافس على نفس الشاشة الأولى.',
        decision: 'القطاعات الأول، وبعدين الأخبار، وبعدين التقارير والإصدارات — تسلسل واضح، عربي RTL.',
      },
      {
        name: 'القطاعات — اختر ما يهمك',
        purpose: 'مداخل شخصية عبر اتناشر قطاعًا.',
        problem: 'مركز حكومي بيغطي كل حاجة من الاقتصاد للبيئة للنقل.',
        decision: 'بلاطات قطاعات بصرية بحالة اختيار واضحة، فالمستخدم يتابع قطاعاته بس.',
      },
      {
        name: 'أسواق المال',
        purpose: 'حركة السوق تتقري في ثواني.',
        problem: 'مؤشرات ونسب ورسوم بترهق على الموبايل.',
        decision: 'نسبة التغير في المقدمة، ورسم اتجاه ستة أشهر تحتها، وفلاتر السوق والمدى في المتناول.',
      },
      {
        name: 'السلع',
        purpose: 'أسعار السلع المحلية والعالمية من نظرة واحدة.',
        problem: 'بيانات أسعار كثيفة بحركة يومية وسنوية للمقارنة.',
        decision: 'كروت أسعار بالتغير اليومي والسنوي جنب بعض، مفلترة حسب نوع السلعة.',
      },
      {
        name: 'الأسعار',
        purpose: 'أحدث الأسعار مع اتجاهها.',
        problem: 'سعر واحد لوحده ما يعنيش حاجة من غير حركته عبر الزمن.',
        decision: 'كروت أحدث الأسعار مقترنة بنسبة التغير ورسم ستة أشهر.',
      },
      {
        name: 'المؤشرات — محلية ودولية',
        purpose: 'المؤشرات الاقتصادية الأساسية في قائمة واحدة سهلة المسح.',
        problem: 'أرقام الموازنة والعجز والدعم مدفونة في تقارير طويلة.',
        decision: 'كروت مؤشرات بالقيمة الأساسية والتغير السنوي والفترة — مقسمة لتبويبين محلي ودولي.',
      },
      {
        name: 'الموازنة العامة للدولة',
        purpose: 'تطور الإيرادات العامة، رسم وجدول مع بعض.',
        problem: 'سلاسل مالية محتاجة عرض اتجاه وقيم سنوية دقيقة في نفس الوقت.',
        decision: 'رسم للإيرادات بمصدره مذكور، فوق جدول الإيرادات الضريبية حسب السنة المالية.',
      },
      {
        name: 'الإعدادات',
        purpose: 'تفضيلات الحساب والتطبيق في مكان واحد هادي.',
        problem: 'الإشعارات واللغة والمظهر متفرقة في التطبيق.',
        decision: 'أقسام مجمعة للحساب والتطبيق — إشعارات، لغة عربية، وضع ليلي، مصادر، خصوصية، ودعم.',
      },
    ],
    systemEyebrow: '05 · بناء النظام',
    systemTitle: ['نظام واحد،', 'كل القطاعات.'],
    systemIntro: 'نظام واجهة عربي RTL متسق عبر المؤشرات والأخبار والتقارير — نفس الكروت، نفس التنقل، نفس الهدوء.',
    systemItems: [
      ['عربي RTL', 'تخطيط من اليمين لليسار في كل شاشة.'],
      ['كروت البيانات', 'نسب ورسوم في كروت متسقة سهلة المسح.'],
      ['بلاطات القطاعات', 'مداخل بصرية لكل قطاع.'],
      ['كروت الأخبار', 'صورة وعنوان وتاريخ — نمط واحد قابل للتكرار.'],
      ['تنقل سفلي', 'الرئيسية، المفضلة، بحث، الإعدادات.'],
      ['الهوية البصرية', 'هوية بقيادة البنفسجي مطبقة عبر التطبيق.'],
    ],
    workflowEyebrow: '06 · سير العمل',
    workflowTitle: ['مصمم في Figma،', 'للعربية أولًا.'],
    workflowIntro: 'ترتيب الـ information architecture على طريقة تصفح البيانات الاقتصادية — من القطاعات لحد المؤشر الواحد — وبعدين تصميم كل شاشة بالعربي RTL بأنماط ثابتة للرسوم والقوائم وصفحات التفاصيل. تصميم الواجهة في Figma، والتجربة العربية RTL هي اللوحة الأساسية — مش ترجمة لتخطيط إنجليزي.',
    workflowItems: [
      ['Figma', 'تصميم الواجهة والعرض.'],
      ['عربي RTL', 'تخطيط وطباعة ورسوم مصممة من اليمين لليسار.'],
      ['تصميم البيانات', 'مؤشرات واتجاهات مشكّلة لقراءة الموبايل.'],
      ['الهوية البصرية', 'هوية مطبقة باتساق عبر الشاشات.'],
    ],
    workflowNote: 'أداة المشروع: Figma. منشور على Behance في يونيو 2026.',
    outcomeEyebrow: '07 · النتيجة والأثر',
    outcomeTitle: ['سهل الوصول،', 'وجاهز للقرار.'],
    outcomes: [
      ['تجربة موحدة', 'بيانات وتقارير ومؤشرات ووسائط في تطبيق واحد.'],
      ['كثافة مقروءة', 'محتوى اقتصادي معقد بقى سهل المسح على الموبايل.'],
      ['عربي RTL أولًا', 'مصمم لجمهوره بلغتهم واتجاههم.'],
      ['صديق للخبراء', 'مبني لصناع السياسات والباحثين وصناع القرار.'],
    ],
    showcaseEyebrow: '08 · العرض الأخير',
    showcaseTitle: ['معلومات،', 'في دعم القرار.'],
    closing:
      'IDSC App هو تصميم بيانات حكومية في أصدق صوره: تعقيد اقتصادي اتحول لتجربة موبايل عربية هادية للي بيقرروا.',
  }),
}
