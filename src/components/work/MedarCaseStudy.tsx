import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useLang } from '@/i18n/useLang'
import type { ProjectId } from '@/content/types'
import { cn, pad } from '@/lib/cn'
import Arrow from '@/components/ui/Arrow'
import ArrowSwap from '@/components/ui/ArrowSwap'
import CaseReveal from './CaseReveal'
import ProjectVisual from './ProjectVisual'
import { PROJECT_ORDER, isComingSoon } from '@/content/projects'
import CountUp from '@/components/ui/CountUp'
import useMediaQuery from '@/hooks/useMediaQuery'
import hospitalDashboard from '@/assets/medar/hospital-dashboard.png'
import retailDashboard from '@/assets/medar/retail-pos.png'
import foodDashboard from '@/assets/medar/food portal.png'
import dashboardRetail from '@/assets/medar/dashboard-retail.avif'
import inventoryItems from '@/assets/medar/inventory-items.avif'
import educationDashboard from '@/assets/medar/education-dashboard.webp'
import pharmacyDashboard from '@/assets/medar/pharmacy-dashboard.webp'
import foodIcon from '@/assets/medar/sector-icons/food.webp'
import retailIcon from '@/assets/medar/sector-icons/retail.webp'
import educationIcon from '@/assets/medar/sector-icons/education.webp'
import pharmacyIcon from '@/assets/medar/sector-icons/pharmacy.webp'
import hospitalIcon from '@/assets/medar/sector-icons/hospital.webp'
import hotelIcon from '@/assets/medar/sector-icons/hotel.webp'

const SECTOR_ICONS: Record<string, string> = {
  food: foodIcon,
  retail: retailIcon,
  education: educationIcon,
  pharmacy: pharmacyIcon,
  hospital: hospitalIcon,
  hotel: hotelIcon,
}

/* Approved MEDAR Draft 1 (2026-12-25): About the Project opener, story in
   30 seconds, sector tabs with continuous loader + Challenge/Solution
   overlay, screen-variety accordion, system, process, current status.
   All five designed sectors show their real screens; Hotel is disabled
   (Coming soon), an honest placeholder. */

interface Sector {
  id: string
  name: string
  desc: string
  accent: string
  soft: string
  descriptor: string
  challenge: string
  solutionLead: string
  solution: string
  image?: string
  alt?: string
  disabled?: boolean
}

interface Variety {
  title: string
  text: string
  chips: string[]
  image: string
  alt: string
}


const SECTOR_MS = 6000
const VARIETY_MS = 6000

const CONTENT = {
  en: {
    aboutEyebrow: 'About the project · Multi-sector ERP ecosystem',
    nav: [
      ['medar-overview', 'Overview'],
      ['medar-story', 'Story'],
      ['medar-sectors', 'Sectors'],
      ['medar-decision', 'Decision'],
      ['medar-screens', 'Screens'],
      ['medar-system', 'System'],
      ['medar-process', 'Process'],
      ['medar-status', 'Status'],
    ],
    aboutLead:
      'One ERP ecosystem, six sector directions — five workspaces designed, hotel next.',
    meta: [
      ['Role', 'UI/UX Designer, Product Builder, Design Engineer'],
      ['Timeline', 'Nov 2026 — Present'],
      ['Scope', '6 sector directions · 5 designed · 20+ operational modules'],
      ['Focus', 'Multi-sector ERP · Arabic RTL · AI-assisted design-to-code'],
      ['Status', 'Ongoing'],
    ],
    whatLabel: 'What it is',
    what1:
      'MEDAR is a multi-sector ERP ecosystem for food, retail, education, pharmacy, hospitals and hotels. The sectors share core operations — HR, finance, inventory and more — but their daily work is completely different, so each workspace is shaped around its own workflow on 20+ shared operational modules.',
    what2:
      'As Design Engineer, I own each workspace end to end — shaping it around its real workflow, with Arabic RTL and English LTR designed as equals from day one. My programming foundation, carried into product through AI-assisted design-to-code, keeps every design decision buildable, scalable, and ready to ship — not just beautiful in a mockup. My responsibility: each sector workspace end to end — workflow understanding, information architecture, interface design, Arabic RTL, and design-to-code handoff.',
    respEyebrow: 'Ownership · End to end',
    respLabel: 'My responsibilities.',
    respIntro:
      'I took end-to-end ownership of MEDAR, transforming the initial concept into a live multi-industry ERP product — a live MVP with five sector workspaces designed so far, hotel next, and still building.',
    responsibilities: [
      ['Product Strategy & Architecture', 'Product vision, modules and workflows, six industries.'],
      ['UX Strategy & UI/UX Design', 'Information architecture, journeys, data-heavy dashboards.'],
      ['Shared Patterns & Master Brand', 'Reusable patterns, one master brand, adapted per sector.'],
      ['AI-Assisted Product Building', 'Programming foundation + AI-assisted design-to-code, concept to live MVP.'],
    ],
    storyEyebrow: '01 · The story in 30 seconds',
    storyTitle: 'Start here.',
    storyIntro:
      'The whole case in three moves: why MEDAR exists, what makes it difficult, and the system I am building to solve it.',
    story: [
      {
        metric: '6',
        badge: 'Sectors',
        num: '01 — The idea',
        title: 'Many sectors. One ecosystem.',
        text: 'Food, retail, education, pharmacy, hospitals and hotels share core operations — HR, finance, inventory and more — but their daily work is completely different. MEDAR brings them into one connected ERP ecosystem — five workspaces designed, hotel next.',
        cls: 'bg-[#5d3fd3] text-white',
        badgeCls: 'bg-lime text-ink',
        numCls: 'text-lime',
        textCls: 'text-white/90',
      },
      {
        metric: '20+',
        badge: 'Modules',
        num: '02 — The challenge',
        title: 'Consistency without sameness.',
        text: 'ERP products fragment when every module invents its own patterns. Across six sectors, that risk multiplies — while Arabic RTL and English LTR must both feel native, not translated.',
        cls: 'bg-lime text-ink',
        badgeCls: 'bg-white text-ink',
        numCls: 'text-[#3d0bb8]',
        textCls: 'text-ink/80',
      },
      {
        metric: '1',
        badge: 'System',
        num: '03 — The solution',
        title: 'A system, not screens.',
        text: 'Shared modules keep the sectors connected, while each sector is shaped around its own workflow — carried into product through AI-assisted design-to-code.',
        cls: 'bg-[#17171c] text-white ring-1 ring-white/15',
        badgeCls: 'bg-lime text-ink',
        numCls: 'text-lime',
        textCls: 'text-white/80',
      },
    ],
    sectorsEyebrow: '02 · The work, sector by sector',
    sectorsTitle: ['Same system.', 'Different work.'],
    sectorsIntro: 'Five sector workspaces on one foundation — pick a sector to see how the work changes.',
    challengeLabel: 'The challenge',
    solutionLabel: 'The solution',
    directionLabel: 'The direction',
    nextSector: 'Next sector',
    placeholder: 'Screen coming with the sector upload',
    sectors: [
      {
        id: 'food', name: 'Food', desc: 'Kitchens & inventory', accent: '#147a3a', soft: '#e2f1e3',
        descriptor: 'Kitchens, inventory and orders in one flow.',
        challenge: 'Stock, orders and kitchen work move at different speeds. In disconnected views, teams lose the thread between ordered, available and being prepared.',
        solutionLead: 'One connected workspace for inventory, order flow and suppliers.',
        solution: 'The next action is visible, not hunted for.',
        image: foodDashboard,
        alt: 'MEDAR Food operations dashboard in Arabic RTL with kitchen and operations KPIs and sales performance',
      },
      {
        id: 'retail', name: 'Retail', desc: 'Stores & POS', accent: '#0b6fa8', soft: '#dfeef7',
        descriptor: 'Checkout, stock and sales, connected at the counter.',
        challenge: 'Checkout needs speed; stock and sales need accuracy. Teams should not have to choose between the customer in front of them and the numbers behind them.',
        solutionLead: 'POS, store stock and sales share one data language.',
        solution: 'Fast transactions stay connected to the wider operation.',
        image: retailDashboard,
        alt: 'MEDAR Retail dashboard in Arabic RTL with branch sales, stock value and POS invoice overview',
      },
      {
        id: 'education', name: 'Education', desc: 'Academies', accent: '#6d28d9', soft: '#ece4fb',
        descriptor: 'Students, schedules and fees in one academic view.',
        challenge: 'Records, schedules, attendance and fees usually live as separate lists — repeated work, and a fragmented view of the academic day.',
        solutionLead: 'People, time and payments in one workspace.',
        solution: 'Records stay consistent; scheduling, attendance and fee collection sit together.',
        image: educationDashboard,
        alt: 'MEDAR Education dashboard in Arabic RTL with students, schedules, fees and attendance KPIs',
      },
      {
        id: 'pharmacy', name: 'Pharmacy', desc: 'Batches & dispensing', accent: '#0b7a6e', soft: '#dcf2ed',
        descriptor: 'Batches, expiry and dispensing with no ambiguity.',
        challenge: 'Batches, expiry dates and dispensing steps must be exact. Small interface ambiguities become operational risk.',
        solutionLead: 'Clear inventory states, visible batch and expiry tracking.',
        solution: 'Guided dispensing makes the safe path the obvious path.',
        image: pharmacyDashboard,
        alt: 'MEDAR Pharmacy dashboard in Arabic RTL with batch, expiry and dispensing indicators',
      },
      {
        id: 'hospital', name: 'Hospital', desc: 'Clinics & departments', accent: '#144a73', soft: '#e0ecf5',
        descriptor: 'Departments, patients and appointments in one view.',
        challenge: 'Departments, patients, appointments and clinical work intersect constantly. Siloed views leave coordination to memory and manual follow-up.',
        solutionLead: 'A shared operational view of departments, patients and appointments.',
        solution: 'Clinical work stays structured and readable.',
        image: hospitalDashboard,
        alt: 'MEDAR Hospital executive dashboard with occupancy, available beds, admissions and emergency cases',
      },
      {
        id: 'hotel', name: 'Hotel', desc: 'Coming soon', accent: '#b45309', soft: '#f7ecd9',
        descriptor: 'Reservations, rooms and housekeeping in one rhythm.',
        challenge: 'Reservations, room status, housekeeping and guest operations change all day. Every team needs the same current picture.',
        solutionLead: 'Front-desk and back-of-house on the existing MEDAR system.',
        solution: 'Same foundations, shaped around hospitality’s daily rhythm.',
        disabled: true,
      },
    ] as Sector[],
    decisionEyebrow: '02 · The key decision',
    decisionTitle: ['One system. Six industries.', 'Different business logic.'],
    decisionIntro:
      'One of the most challenging decisions was creating a unified ERP ecosystem without forcing different industries into the same operational experience. Each industry has distinct workflows, terminology and business requirements: six independent products would create unnecessary complexity, while one identical interface would limit flexibility. My decision: a shared product foundation, with each industry keeping its own tailored experience.',
    sharedLabel: 'What stays shared',
    shared: [
      'Shared operational modules — HR, finance, inventory and more',
      'Reusable interface elements and consistent interaction patterns',
      'Navigation shell and Arabic RTL / English LTR rules',
      'Table and form patterns for daily operations',
    ],
    changesLabel: 'What changes per sector',
    changes: [
      'Industry-specific modules and operational workflows',
      'Sector terminology and daily tasks — recipes and production in food, POS in retail, students and fees in education, batches and expiry in pharmacy, patients and appointments in hospital',
      'Visual direction adapted to each sector',
      'Hotel next: reservations, rooms and housekeeping',
    ],
    decisionResult:
      'The result: a scalable product architecture that balances consistency with industry-specific flexibility, so MEDAR can grow sector by sector without compromising each sector’s experience.',
    draftCoreLabel: 'The shared core',
    draftCoreTitle: 'One foundation under every sector.',
    draftModules: ['HR', 'CRM', 'Finance', 'POS', 'Inventory', 'Projects', 'Fleet'],
    draftCoreNotes: ['Consistent interaction patterns', 'Navigation shell', 'Arabic RTL · English LTR', 'Table & form patterns'],
    draftLogicLabel: 'Its own business logic',
    draftNextLabel: 'Next',
    draftSectorLogic: [
      ['Recipes', 'Production', 'Kitchen orders'],
      ['POS checkout', 'Store stock', 'Sales'],
      ['Students', 'Fees', 'Schedules'],
      ['Batches', 'Expiry', 'Dispensing'],
      ['Patients', 'Appointments', 'Departments'],
      ['Reservations', 'Rooms', 'Housekeeping'],
    ],
    varietyEyebrow: '03 · Screen variety',
    varietyTitle: ['Not just', 'dashboards.'],
    varietyIntro:
      'Dashboards are the front door, not the whole house. Five screen types carry the daily work — pick one to see how it is designed.',
    variety: [
      {
        title: 'Main Dashboard',
        text: 'The first screen answers one question: what needs attention now? KPI cards sit above recent activity, so status reads before detail — no hunting through modules to start the day.',
        chips: ['KPI cards', 'Recent activity', 'Status first'],
        image: hospitalDashboard,
        alt: 'MEDAR main dashboard with KPI cards above recent operational activity',
      },
      {
        title: 'Navigation & IA',
        text: 'A persistent shell keeps sectors and modules in the same place everywhere. Spatial memory carries across the ecosystem, so switching context never means relearning the interface.',
        chips: ['Persistent shell', 'Shared IA', 'Sector switcher'],
        image: foodDashboard,
        alt: 'MEDAR workspace showing the persistent navigation shell and module structure',
      },
      {
        title: 'Operational Interfaces',
        text: 'Tables, forms and detail views follow standardized patterns for density, actions and states. The work changes per sector; the way you operate it does not.',
        chips: ['Data tables', 'Forms', 'Detail views'],
        image: inventoryItems,
        alt: 'MEDAR items and inventory table with SKU, stock on hand and item status',
      },
      {
        title: 'Data & Analytics',
        text: 'Reports turn daily operations into performance summaries managers can act on — the same visual language as the operational screens, tuned for comparison over data entry.',
        chips: ['Reports', 'Trends', 'Performance summaries'],
        image: retailDashboard,
        alt: 'MEDAR retail sales performance and reporting screen',
      },
      {
        title: 'Responsive / Mobile',
        text: 'The same system adapts to smaller screens instead of shrinking: priorities reorder, touch targets grow, and the core flows stay intact.',
        chips: ['Adaptive layout', 'Touch targets', 'Core flows'],
        image: dashboardRetail,
        alt: 'MEDAR Retail dashboard adapted to a tablet screen in Arabic RTL',
      },
    ] as Variety[],
    systemEyebrow: '04 · The system underneath',
    systemTitle: ['Built once.', 'Used everywhere.'],
    systemIntro:
      'The sectors look different because their work is different. Underneath, shared modules and patterns keep MEDAR coherent as it grows.',
    stats: [
      ['20+', 'Shared operational modules — HR, CRM, Finance, POS, Inventory, Projects, Fleet and more — reused across sectors, not screens or components.'],
      ['06', 'Sector directions in one ecosystem — five workspaces designed, hotel next.'],
      ['RTL', 'Arabic-first design, with English LTR treated as an equal direction — not a mirror.'],
    ],
    processEyebrow: '05 · Process, compressed',
    processTitle: 'How it moves.',
    processIntro: 'Six steps, repeated sector by sector. Architecture and system decisions come before individual screens.',
    processHint: 'Scroll to turn the dial',
    steps: [
      ['Discover', 'Understand the sector’s real daily workflow.'],
      ['Architect', 'Map modules, entities and shared patterns.'],
      ['System', 'Define shared patterns and RTL rules.'],
      ['Design', 'Shape each workspace around its own work.'],
      ['Prototype', 'Test flows against real operational density.'],
      ['Ship & learn', 'Carry design into build, then refine.'],
    ],
    statusEyebrow: '06 · Current status',
    statusTitle: ['Still building.', 'Five sectors in.'],
    statusBody:
      'So far: a live MVP with five sector workspaces designed on 20+ shared operational modules, Arabic RTL and English LTR as equals, hotel next, and still building. I am happy to walk through the architecture, the shared modules and the sector decisions in detail.',
    walkthrough: 'Request a full walkthrough',
    prevLabel: 'Previous case',
    backLabel: 'Back to work',
    nextLabel: 'Next case',
  },
  ar: {
    aboutEyebrow: 'عن المشروع · منظومة ERP متعددة القطاعات',
    nav: [
      ['medar-overview', 'نظرة عامة'],
      ['medar-story', 'القصة'],
      ['medar-sectors', 'القطاعات'],
      ['medar-decision', 'القرار'],
      ['medar-screens', 'الشاشات'],
      ['medar-system', 'النظام'],
      ['medar-process', 'العملية'],
      ['medar-status', 'الحالة'],
    ],
    aboutLead: 'منظومة ERP واحدة، ستة اتجاهات قطاعية — خمس مساحات مصممة، والفندق تاليًا.',
    meta: [
      ['الدور', 'UI/UX Designer, Product Builder, Design Engineer'],
      ['المدة', 'Nov 2026 — حتى الآن'],
      ['النطاق', '6 اتجاهات قطاعية · 5 مصممة · أكثر من 20 module تشغيلية'],
      ['التركيز', 'ERP متعدد القطاعات · Arabic RTL · AI-assisted design-to-code'],
      ['الحالة', 'قيد التنفيذ'],
    ],
    whatLabel: 'ما هو المشروع',
    what1:
      'MEDAR منظومة ERP متعددة القطاعات: أغذية، تجزئة، تعليم، صيدليات، مستشفيات وفنادق. القطاعات تشترك في عمليات أساسية — HR وFinance وInventory وغيرها — لكن عملها اليومي مختلف تمامًا، لذلك تُشكَّل كل مساحة حول الـ workflow الخاص بها على أكثر من 20 module تشغيلية مشتركة.',
    what2:
      'كـ Design Engineer، بملك كل workspace من أولها لآخرها — بصممها حوالين الـ workflow الحقيقي بتاعها، والعربي RTL والإنجليزي LTR متصممين كاتجاهين متساويين من أول يوم. أساس البرمجة عندي، واصل للمنتج بـ AI-assisted design-to-code، بيخلي كل قرار تصميم قابل للبناء والتوسع وجاهز للإطلاق — مش بس حلو في الـ mockup. مسؤوليتي: كل workspace قطاعية من أولها لآخرها — فهم الـ workflow، معمارية المعلومات، تصميم الواجهات، Arabic RTL، وتسليم design-to-code.',
    respEyebrow: 'الملكية · من أولها لآخرها',
    respLabel: 'مسؤولياتي.',
    respIntro:
      'أخذت ملكية MEDAR من أولها لآخرها، محوّلة الفكرة الأولية إلى منتج ERP متعدد القطاعات حي — live MVP بخمس مساحات قطاعية مصممة حتى الآن، والفندق تاليًا، وما زال يُبنى.',
    responsibilities: [
      ['Product Strategy & Architecture', 'رؤية المنتج، هيكلة الـ modules والـ workflows، ستة قطاعات.'],
      ['UX Strategy & UI/UX Design', 'معمارية معلومات، رحلات، dashboards كثيفة البيانات.'],
      ['Shared Patterns & Master Brand', 'أنماط قابلة لإعادة الاستخدام، master brand واحد، مكيَّف لكل قطاع.'],
      ['AI-Assisted Product Building', 'أساس برمجة + AI-assisted design-to-code، من الفكرة لـ live MVP.'],
    ],
    storyEyebrow: '01 · القصة في 30 ثانية',
    storyTitle: 'ابدأ هنا.',
    storyIntro: 'الحالة كلها في ثلاث خطوات: لماذا يوجد MEDAR، وما الذي يجعله صعبًا، والنظام الذي أبنيه لحل ذلك.',
    story: [
      {
        metric: '6', badge: 'قطاعات', num: '01 — الفكرة', title: 'قطاعات كثيرة. منظومة واحدة.',
        text: 'الأغذية والتجزئة والتعليم والصيدليات والمستشفيات والفنادق تشترك في عمليات أساسية — HR وFinance وInventory وغيرها — لكن عملها اليومي مختلف تمامًا. MEDAR يجمعها في منظومة ERP واحدة متصلة — خمس مساحات مصممة، والفندق تاليًا.',
        cls: 'bg-[#5d3fd3] text-white', badgeCls: 'bg-lime text-ink', numCls: 'text-lime', textCls: 'text-white/90',
      },
      {
        metric: '20+', badge: 'Modules', num: '02 — التحدي', title: 'اتساق دون تشابه.',
        text: 'منتجات ERP تتفتت عندما يخترع كل module أنماطه الخاصة. عبر ستة قطاعات يتضاعف هذا الخطر — بينما يجب أن يشعر Arabic RTL وEnglish LTR كلاهما بالأصالة، لا بالترجمة.',
        cls: 'bg-lime text-ink', badgeCls: 'bg-white text-ink', numCls: 'text-[#3d0bb8]', textCls: 'text-ink/80',
      },
      {
        metric: '1', badge: 'نظام', num: '03 — الحل', title: 'نظام، لا شاشات.',
        text: 'الـ modules المشتركة تبقي القطاعات متصلة، بينما يُشكَّل كل قطاع حول الـ workflow الخاص به — واصل للمنتج عبر AI-assisted design-to-code.',
        cls: 'bg-[#17171c] text-white ring-1 ring-white/15', badgeCls: 'bg-lime text-ink', numCls: 'text-lime', textCls: 'text-white/80',
      },
    ],
    sectorsEyebrow: '02 · العمل، قطاعًا بقطاع',
    sectorsTitle: ['نفس النظام.', 'عمل مختلف.'],
    sectorsIntro: 'خمس مساحات قطاعية على أساس واحد — اختر قطاعًا لترى كيف يتغير العمل.',
    challengeLabel: 'التحدي',
    solutionLabel: 'الحل',
    directionLabel: 'الاتجاه',
    nextSector: 'القطاع التالي',
    placeholder: 'الشاشة تأتي مع رفع صور القطاع',
    sectors: [
      {
        id: 'food', name: 'Food', desc: 'المطابخ والمخزون', accent: '#147a3a', soft: '#e2f1e3',
        descriptor: 'المطابخ والمخزون والطلبات في تدفق واحد.',
        challenge: 'المخزون والطلبات وعمل المطبخ تتحرك بسرعات مختلفة. في عروض منفصلة، تفقد الفرق الخيط بين المطلوب والمتاح وما يُجهَّز.',
        solutionLead: 'مساحة واحدة متصلة للمخزون وتدفق الطلبات والموردين.',
        solution: 'الخطوة التالية ظاهرة، لا يُبحث عنها.',
        image: foodDashboard, alt: 'لوحة عمليات MEDAR للأغذية بالعربية RTL',
      },
      {
        id: 'retail', name: 'Retail', desc: 'المتاجر وPOS', accent: '#0b6fa8', soft: '#dfeef7',
        descriptor: 'الدفع والمخزون والمبيعات، متصلة عند الكاشير.',
        challenge: 'الدفع يحتاج سرعة؛ والمخزون والمبيعات يحتاجان دقة. لا ينبغي أن تختار الفرق بين العميل أمامها والأرقام خلفها.',
        solutionLead: 'POS ومخزون المتجر والمبيعات تتشارك لغة بيانات واحدة.',
        solution: 'المعاملات السريعة تبقى متصلة بالعملية الأوسع.',
        image: retailDashboard, alt: 'لوحة MEDAR للتجزئة بالعربية RTL',
      },
      {
        id: 'education', name: 'Education', desc: 'الأكاديميات', accent: '#6d28d9', soft: '#ece4fb',
        descriptor: 'الطلاب والجداول والرسوم في عرض أكاديمي واحد.',
        challenge: 'السجلات والجداول والحضور والرسوم تعيش عادة كقوائم منفصلة — عمل مكرر، وعرض مجزأ لليوم الأكاديمي.',
        solutionLead: 'الأشخاص والوقت والمدفوعات في مساحة واحدة.',
        solution: 'السجلات تبقى متسقة؛ والجدولة والحضور وتحصيل الرسوم معًا.',
        image: educationDashboard, alt: 'لوحة MEDAR للتعليم بالعربية RTL',
      },
      {
        id: 'pharmacy', name: 'Pharmacy', desc: 'الدفعات والصرف', accent: '#0b7a6e', soft: '#dcf2ed',
        descriptor: 'الدفعات والصلاحية والصرف دون أي غموض.',
        challenge: 'الدفعات وتواريخ الصلاحية وخطوات الصرف يجب أن تكون دقيقة. غموض صغير في الواجهة يصبح خطرًا تشغيليًا.',
        solutionLead: 'حالات مخزون واضحة، وتتبع ظاهر للدفعات والصلاحية.',
        solution: 'الصرف الموجَّه يجعل الطريق الآمن هو الطريق الواضح.',
        image: pharmacyDashboard, alt: 'لوحة MEDAR للصيدلية بالعربية RTL',
      },
      {
        id: 'hospital', name: 'Hospital', desc: 'العيادات والأقسام', accent: '#144a73', soft: '#e0ecf5',
        descriptor: 'الأقسام والمرضى والمواعيد في عرض واحد.',
        challenge: 'الأقسام والمرضى والمواعيد والعمل السريري تتقاطع باستمرار. العروض المنعزلة تترك التنسيق للذاكرة والمتابعة اليدوية.',
        solutionLead: 'عرض تشغيلي مشترك للأقسام والمرضى والمواعيد.',
        solution: 'العمل السريري يبقى منظمًا ومقروءًا.',
        image: hospitalDashboard, alt: 'لوحة MEDAR التنفيذية للمستشفى',
      },
      {
        id: 'hotel', name: 'Hotel', desc: 'قريبًا', accent: '#b45309', soft: '#f7ecd9',
        descriptor: 'الحجوزات والغرف وخدمة الغرف في إيقاع واحد.',
        challenge: 'الحجوزات وحالة الغرف وخدمة الغرف وعمليات الضيوف تتغير طوال اليوم. كل فريق يحتاج الصورة الحالية نفسها.',
        solutionLead: 'الاستقبال والعمليات الخلفية على نظام MEDAR الحالي.',
        solution: 'نفس الأسس، مشكّلة حول إيقاع الضيافة اليومي.',
        disabled: true,
      },
    ] as Sector[],
    decisionEyebrow: '02 · القرار الأساسي',
    decisionTitle: ['نظام واحد. ستة قطاعات.', 'منطق أعمال مختلف.'],
    decisionIntro:
      'من أصعب القرارات كان إنشاء منظومة ERP موحدة دون فرض نفس التجربة التشغيلية على قطاعات مختلفة. لكل قطاع workflows ومصطلحات ومتطلبات أعمال مميزة: ستة منتجات مستقلة تخلق تعقيدًا غير ضروري، وواجهة واحدة متطابقة تحدّ من المرونة. قراري: أساس منتج مشترك، مع احتفاظ كل قطاع بتجربته المصممة له.',
    sharedLabel: 'ما يبقى مشتركًا',
    shared: [
      'Modules تشغيلية مشتركة — HR وFinance وInventory وغيرها',
      'عناصر واجهة قابلة لإعادة الاستخدام وأنماط تفاعل متسقة',
      'هيكل التنقل وقواعد Arabic RTL / English LTR',
      'أنماط الجداول والنماذج للعمليات اليومية',
    ],
    changesLabel: 'ما يتغير بكل قطاع',
    changes: [
      'Modules وworkflows تشغيلية خاصة بكل قطاع',
      'مصطلحات ومهام يومية قطاعية — الوصفات والإنتاج في الأغذية، وPOS في التجزئة، والطلاب والرسوم في التعليم، والدفعات والصلاحية في الصيدلية، والمرضى والمواعيد في المستشفى',
      'اتجاه بصري مكيَّف لكل قطاع',
      'الفندق تاليًا: الحجوزات والغرف وخدمة الغرف',
    ],
    decisionResult:
      'النتيجة: معمارية منتج قابلة للتوسع توازن بين الاتساق ومرونة كل قطاع، فينمو MEDAR قطاعًا بقطاع دون المساس بتجربة أي قطاع.',
    draftCoreLabel: 'القلب المشترك',
    draftCoreTitle: 'أساس واحد تحت كل قطاع.',
    draftModules: ['HR', 'CRM', 'Finance', 'POS', 'Inventory', 'Projects', 'Fleet'],
    draftCoreNotes: ['أنماط تفاعل متسقة', 'هيكل التنقل', 'Arabic RTL · English LTR', 'أنماط الجداول والنماذج'],
    draftLogicLabel: 'منطق أعماله الخاص',
    draftNextLabel: 'التالي',
    draftSectorLogic: [
      ['الوصفات', 'الإنتاج', 'طلبات المطبخ'],
      ['دفع POS', 'مخزون المتجر', 'المبيعات'],
      ['الطلاب', 'الرسوم', 'الجداول'],
      ['الدفعات', 'الصلاحية', 'الصرف'],
      ['المرضى', 'المواعيد', 'الأقسام'],
      ['الحجوزات', 'الغرف', 'خدمة الغرف'],
    ],
    varietyEyebrow: '03 · تنوع الشاشات',
    varietyTitle: ['ليست مجرد', 'dashboards.'],
    varietyIntro: 'الـ dashboards هي الباب الأمامي، لا البيت كله. خمسة أنواع شاشات تحمل العمل اليومي — اختر واحدًا لترى كيف صُمم.',
    variety: [
      {
        title: 'Main Dashboard',
        text: 'الشاشة الأولى تجيب عن سؤال واحد: ما الذي يحتاج انتباهًا الآن؟ بطاقات KPI فوق النشاط الأخير، لتُقرأ الحالة قبل التفاصيل.',
        chips: ['KPI cards', 'النشاط الأخير', 'الحالة أولًا'],
        image: hospitalDashboard, alt: 'لوحة MEDAR الرئيسية',
      },
      {
        title: 'Navigation & IA',
        text: 'هيكل ثابت يبقي القطاعات والـ modules في المكان نفسه في كل مكان. الذاكرة المكانية تنتقل عبر المنظومة، فتبديل السياق لا يعني إعادة تعلم الواجهة.',
        chips: ['هيكل ثابت', 'IA مشتركة', 'مبدّل القطاعات'],
        image: foodDashboard, alt: 'مساحة MEDAR بهيكل التنقل الثابت',
      },
      {
        title: 'Operational Interfaces',
        text: 'الجداول والنماذج وعروض التفاصيل تتبع أنماطًا موحدة للكثافة والإجراءات والحالات. العمل يتغير بكل قطاع؛ وطريقة تشغيله لا تتغير.',
        chips: ['جداول بيانات', 'نماذج', 'عروض تفاصيل'],
        image: inventoryItems, alt: 'جدول أصناف ومخزون MEDAR',
      },
      {
        title: 'Data & Analytics',
        text: 'التقارير تحوّل العمليات اليومية إلى ملخصات أداء يمكن للمديرين التصرف بناءً عليها — نفس اللغة البصرية للشاشات التشغيلية، مضبوطة للمقارنة.',
        chips: ['تقارير', 'اتجاهات', 'ملخصات أداء'],
        image: retailDashboard, alt: 'شاشة أداء مبيعات وتقارير MEDAR للتجزئة',
      },
      {
        title: 'Responsive / Mobile',
        text: 'النظام نفسه يتكيف مع الشاشات الأصغر بدل أن ينكمش: الأولويات تترتب من جديد، وأهداف اللمس تكبر، والتدفقات الأساسية تبقى سليمة.',
        chips: ['تخطيط متكيف', 'أهداف لمس', 'تدفقات أساسية'],
        image: dashboardRetail, alt: 'لوحة MEDAR للتجزئة على شاشة لوحية بالعربية RTL',
      },
    ] as Variety[],
    systemEyebrow: '04 · النظام في الأسفل',
    systemTitle: ['يُبنى مرة.', 'يُستخدم في كل مكان.'],
    systemIntro: 'القطاعات تبدو مختلفة لأن عملها مختلف. في الأسفل، modules وأنماط مشتركة تبقي MEDAR متماسكًا وهو ينمو.',
    stats: [
      ['20+', 'module تشغيلية مشتركة — HR وCRM وFinance وPOS وInventory وProjects وFleet وغيرها — يعاد استخدامها عبر القطاعات، ليست شاشات ولا components.'],
      ['06', 'اتجاهات قطاعية في منظومة واحدة — خمس مساحات مصممة، والفندق تاليًا.'],
      ['RTL', 'تصميم عربي أولًا، مع English LTR كاتجاه مساوٍ — لا مرآة.'],
    ],
    processEyebrow: '05 · العملية، مضغوطة',
    processTitle: 'كيف يتحرك.',
    processIntro: 'ست خطوات، تتكرر قطاعًا بقطاع. قرارات المعمارية والنظام تأتي قبل الشاشات الفردية.',
    processHint: 'مرري لتدوير القرص',
    steps: [
      ['Discover', 'فهم الـ workflow اليومي الحقيقي للقطاع.'],
      ['Architect', 'رسم الـ modules والكيانات والأنماط المشتركة.'],
      ['System', 'تعريف الأنماط المشتركة وقواعد RTL.'],
      ['Design', 'تشكيل كل مساحة حول عملها.'],
      ['Prototype', 'اختبار التدفقات أمام كثافة تشغيلية حقيقية.'],
      ['Ship & learn', 'نقل التصميم إلى البناء، ثم التحسين.'],
    ],
    statusEyebrow: '06 · الحالة الحالية',
    statusTitle: ['ما زال يُبنى.', 'خمسة قطاعات مصممة.'],
    statusBody:
      'حتى الآن: live MVP بخمس مساحات قطاعية مصممة على أكثر من 20 module تشغيلية مشتركة، والعربي RTL والإنجليزي LTR كاتجاهين متساويين، والفندق تاليًا، وما زال يُبنى. يسعدني أن أستعرض المعمارية والـ modules المشتركة وقرارات القطاعات بالتفصيل.',
    walkthrough: 'طلب استعراض كامل',
    prevLabel: 'الحالة السابقة',
    backLabel: 'العودة للأعمال',
    nextLabel: 'الحالة التالية',
  },
} as const

/* Responsibilities minimal columns (Ashrqat 2026-12-30, her reference):
   vertical divider, small number, large title, small list anchored
   bottom — no cards, no icons, paper background, purple hover title. */
function RespColumns({ items, compact }: { items: readonly (readonly [string, string])[]; compact?: boolean }) {
  return (
    <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(([title, text], i) => {
        const displayTitle = title
        const body = text
        const lines = body.replace(/\.$/, '').split(/, |، | \+ /).filter(Boolean)
        return (
          <CaseReveal as="li" key={title} delay={(i % 4) * 0.08} y={26} className={cn('group flex flex-col border-s border-ink/20 ps-6', compact ? 'sm:min-h-[320px] lg:min-h-[360px]' : 'min-h-[320px] lg:min-h-[360px]')}>
            <span dir="ltr" className="mono-label font-medium text-electric">{String(i + 1).padStart(2, '0')}</span>
            <h4 dir="ltr" className="mt-10 text-start text-[clamp(1.5rem,2vw,1.9rem)] font-medium leading-[1.12] tracking-[-0.02em] rtl:tracking-normal transition-colors duration-500 group-hover:text-electric motion-reduce:transition-none">{displayTitle}</h4>
            <div className="mt-auto pt-14 text-[14px] font-medium leading-[1.6] text-ink/55 rtl:leading-[1.9]">
              {lines.map((line, j) => (
                <p key={line}>{line}{j < lines.length - 1 ? ',' : '.'}</p>
              ))}
            </div>
          </CaseReveal>
        )
      })}
    </ul>
  )
}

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
  oneLine,
}: {
  eyebrow: string
  title: string | readonly string[]
  intro: string
  dark?: boolean
  oneLine?: boolean
}) {
  const lines = Array.isArray(title) ? title : [title]
  return (
    <CaseReveal y={26}>
    <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(240px,0.5fr)] lg:gap-10">
      <div>
        <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
        <h3 className={cn('mt-5 text-[clamp(2rem,4.2vw,3.5rem)] font-extrabold uppercase leading-[0.96] tracking-[-0.02em] rtl:tracking-normal rtl:leading-[1.25]', oneLine && 'lg:whitespace-nowrap')}>
          {lines.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </h3>
      </div>
      {intro ? (
        <p className={cn('max-w-[42ch] self-end text-[14px] font-medium leading-[1.55] rtl:leading-[1.8] lg:pb-[0.35em]', dark ? 'text-white/65' : 'text-ink/60')}>
          {intro}
        </p>
      ) : null}
    </div>
    </CaseReveal>
  )
}

/** Auto-advance timer that pauses on hover/focus and when off-screen. */
function useAutoAdvance(active: number, count: number, skip: (i: number) => boolean, advance: (i: number) => void) {
  const [paused, setPaused] = useState(false)
  const [cycle, setCycle] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const running = !paused && visible
  const next = () => {
    let i = active
    do {
      i = (i + 1) % count
    } while (skip(i))
    advance(i)
    setCycle((c) => c + 1)
  }
  const select = (i: number) => {
    advance(i)
    setCycle((c) => c + 1)
  }
  return { ref, running, cycle, next, select, pauseProps: {
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
  } }
}



/** FLAG DRAFT (?draft=key-decision, 2026-12-29): editorial redesign of
 *  02 · The key decision — one shared core, six sector branches with
 *  their own business logic. Normal page keeps the two-card version. */
function KeyDecisionDraft({ c }: { c: (typeof CONTENT)['en'] | (typeof CONTENT)['ar'] }) {
  const [active, setActive] = useState(0)
  const sector = c.sectors[active]
  return (
    <div className="mt-12">
      <CaseReveal y={30}>
        <div className="relative overflow-hidden rounded-[32px] bg-ink p-6 text-white sm:p-10 lg:p-12">
          <span aria-hidden="true" className="absolute -end-24 -top-24 size-72 rounded-full border-[28px] border-electric/40" />
          <span aria-hidden="true" className="absolute -bottom-32 start-1/3 size-64 rounded-full bg-electric/25 blur-2xl" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-16">
            <div className="flex items-center gap-6">
              <span className="grid size-28 shrink-0 place-items-center rounded-full bg-electric text-[3.4rem] font-[850] leading-none sm:size-36 sm:text-[4.4rem]">1</span>
              <div>
                <p className="mono-label font-medium text-lime">{c.draftCoreLabel}</p>
                <p className="mt-3 max-w-[16ch] text-[clamp(1.5rem,2.6vw,2.2rem)] font-extrabold leading-[1.05] rtl:leading-[1.4]">{c.draftCoreTitle}</p>
              </div>
            </div>
            <div>
              <div className="flex flex-wrap gap-2">
                {c.draftModules.map((m) => (
                  <span key={m} className="rounded-full bg-white/10 px-4 py-2 text-[13px] font-semibold tracking-[0.04em] ring-1 ring-white/20">{m}</span>
                ))}
                <span className="rounded-full bg-lime px-4 py-2 text-[13px] font-bold text-ink">20+</span>
              </div>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[14px] font-medium text-white/70">
                {c.draftCoreNotes.map((n) => (
                  <li key={n} className="flex items-center gap-2">
                    <span aria-hidden="true" className="size-[6px] rotate-45 bg-lime" />{n}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </CaseReveal>

      <div className="relative mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {c.sectors.map((sec, i) => {
          const on = i === active
          return (
            <CaseReveal key={sec.id} delay={i * 0.06} y={24}>
              <button
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-pressed={on}
                className={cn(
                  'group relative h-full w-full overflow-hidden rounded-[24px] p-6 text-start transition-all duration-500 motion-reduce:transition-none sm:p-7',
                  on ? '-translate-y-1 shadow-[0_24px_48px_-24px_rgba(23,23,28,0.45)]' : 'hover:-translate-y-0.5',
                )}
                style={{ backgroundColor: sec.soft, boxShadow: on ? `inset 0 0 0 2px ${sec.accent}` : undefined }}
              >
                <span aria-hidden="true" className="absolute -end-8 -top-8 size-24 rounded-full border-[14px] border-white/50 transition-transform duration-500 group-hover:scale-110 motion-reduce:transition-none" />
                <span className="relative flex items-center justify-between gap-3">
                  <span className="text-[1.35rem] font-extrabold uppercase tracking-[-0.01em] rtl:tracking-normal" style={{ color: sec.accent }}>{sec.name}</span>
                  {sec.disabled && <span className="rounded-full bg-ink/70 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur">{c.draftNextLabel}</span>}
                </span>
                <span className="relative mt-2 block text-[14px] font-medium text-ink/60">{sec.desc}</span>
                <span className="mono-label relative mt-8 block font-medium text-ink/45">{c.draftLogicLabel}</span>
                <span className="relative mt-3 flex flex-wrap gap-1.5">
                  {c.draftSectorLogic[i].map((chip) => (
                    <span key={chip} className="rounded-full bg-white/80 px-3 py-1.5 text-[12.5px] font-semibold text-ink/80">{chip}</span>
                  ))}
                </span>
              </button>
            </CaseReveal>
          )
        })}
      </div>

      <CaseReveal y={22}>
        <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-2 rounded-[24px] bg-white p-6 ring-1 ring-ink/10 sm:p-7">
          <span className="text-[1.2rem] font-extrabold uppercase" style={{ color: sector.accent }}>{sector.name}</span>
          <p className="max-w-[72ch] text-[15px] font-medium leading-[1.55] text-ink/70 rtl:leading-[1.85]">{sector.descriptor} {c.decisionResult}</p>
        </div>
      </CaseReveal>
    </div>
  )
}

/** Live (approved 2026-12-29, formerly ?draft=process-dial): Process as a scroll-turned
 *  dial, borrowing only the mechanism from the Fuzz reference — pinned
 *  section, scroll rotates the dial, step labels around the circle, big
 *  number in the centre, counter + title + description beside it. Kept in
 *  the site identity (paper / electric / lime), existing copy unchanged.
 *  Default for all visitors; prefers-reduced-motion keeps the static grid. */
/* Sticky section nav (2026-12-29): identical movement/style to the
   generic ProjectCaseStudy + Karzoun nav Ashrqat praised on IDSC —
   sticks under the case-study top bar, pill labels jump to sections.
   Never wrap in CaseReveal (sticky ancestor rule). */
function SectionNav({ items, delayed }: { items: readonly (readonly [string, string])[]; delayed?: boolean }) {
  const jump = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  /* Delayed (medar-v2, Ashrqat 2026-12-31: «خلي الناف بتاع المشروع
     يظهر بعد الاوفرفيو»): the v2 nav sits in the flow after the
     hero, so it only arrives once Overview + hero are scrolled
     past, sticks from there, and scrolls away again on the way
     back up. It fades/slides in as it enters the viewport. */
  const navRef = useRef<HTMLElement>(null)
  const [shown, setShown] = useState(!delayed)
  useEffect(() => {
    if (!delayed) return
    const el = navRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => setShown(entry.isIntersecting),
      { threshold: 0.1 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [delayed])
  return (
    <nav
      ref={navRef}
      aria-label="MEDAR sections"
      aria-hidden={delayed && !shown}
      className={cn(
        'sticky top-[68px] z-20 border-y border-ink/10 bg-paper/90 backdrop-blur-md md:top-[76px]',
        delayed
          ? 'transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none'
          : 'mt-14',
        delayed && !shown && 'pointer-events-none translate-y-3 opacity-0',
      )}
    >
      <div className="scrollbar-none mx-auto flex max-w-[1440px] gap-1 overflow-x-auto px-6 py-2.5 md:px-14 lg:px-20">
        {items.map(([id, label]) => (
          <button
            key={id}
            type="button"
            tabIndex={delayed && !shown ? -1 : undefined}
            onClick={() => jump(id)}
            className="mono-label min-h-10 shrink-0 rounded-full px-4 font-medium text-ink/60 transition-colors hover:bg-ink hover:text-white"
          >
            {label}
          </button>
        ))}
      </div>
    </nav>
  )
}

function ProcessDial({ c, dir, heading, minimal, stepsOverride }: { c: (typeof CONTENT)['en'] | (typeof CONTENT)['ar']; dir: string; heading?: readonly [string, string, string]; minimal?: boolean; stepsOverride?: readonly (readonly [string, string])[] }) {
  const outerRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  const steps = stepsOverride ?? c.steps
  const stepAngle = 360 / steps.length
  const ticksPerStep = 36 / steps.length
  // Hysteresis around step thresholds (2026-12-29): the eased progress
  // hovering near a boundary must not flicker the step transition.
  const [active, setActive] = useState(0)
  useEffect(() => {
    const raw = progress * (steps.length - 1)
    setActive((prev) => {
      let next = prev
      while (next < steps.length - 1 && raw > next + 0.58) next += 1
      while (next > 0 && raw < next - 0.58) next -= 1
      return next
    })
  }, [progress, steps.length])
  const turn = progress * (steps.length - 1) * stepAngle * (dir === 'rtl' ? 1 : -1)

  useEffect(() => {
    const outer = outerRef.current
    if (!outer) return
    // The case study scrolls inside a fixed overlay (CaseStudy.tsx:
    // absolute inset-0 overflow-y-auto), not the window — listening to
    // window scroll never fires, which froze the dial at step 01.
    // Listen to that inner scroller and measure against its viewport.
    const scroller = outer.closest<HTMLElement>('[data-lenis-prevent]')
    // Smoother movement (2026-12-29): scroll sets a target, the dial
    // eases toward it with a rAF lerp so rotation glides instead of
    // stepping with raw scroll events. Still reversible and responsive;
    // active step derives from the eased progress, so text and dial
    // stay in sync.
    let raf = 0
    let targetProgress = 0
    let currentProgress = 0
    let first = true
    const measure = () => {
      const navOffset = window.innerWidth >= 768 ? 138 : 130
      const viewportTop = scroller ? scroller.getBoundingClientRect().top : 0
      const viewportHeight = scroller ? scroller.clientHeight : window.innerHeight
      const distance = outer.offsetHeight - (viewportHeight - navOffset)
      const rect = outer.getBoundingClientRect()
      const travelled = viewportTop + navOffset - rect.top
      targetProgress = distance > 0 ? Math.min(1, Math.max(0, travelled / distance)) : 0
      if (first) {
        first = false
        currentProgress = targetProgress
        setProgress(currentProgress)
      }
    }
    const tick = () => {
      const delta = targetProgress - currentProgress
      if (Math.abs(delta) < 0.0004) {
        currentProgress = targetProgress
        setProgress(currentProgress)
        raf = 0
        return
      }
      currentProgress += delta * 0.11
      setProgress(currentProgress)
      raf = requestAnimationFrame(tick)
    }
    const onScroll = () => {
      measure()
      if (!raf) raf = requestAnimationFrame(tick)
    }
    measure()
    const target: HTMLElement | Window = scroller ?? window
    target.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      target.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <div ref={outerRef} className={cn('relative', steps.length <= 4 ? 'h-[260svh]' : 'h-[340svh]')}>
      {/* Reference structure, adapted: full-height pinned section, left
          column grouped (eyebrow + title + intro, step block, then plain
          progress indicators right after the text — no border pill, not
          pinned to the bottom, 2026-12-29), dial dominating the right
          half with the scroll hint under it. No CTA. */}
      <div className="sticky top-[130px] h-[calc(100svh-130px)] overflow-hidden md:top-[138px] md:h-[calc(100svh-138px)]">
        <div className="mx-auto flex h-full w-full max-w-[1440px] flex-col px-6 py-5 md:px-14 lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-14 lg:px-20 lg:py-10">
          <div className="flex flex-col lg:h-full lg:justify-center lg:py-2">
            <div>
              <Eyebrow>{heading ? heading[0] : c.processEyebrow}</Eyebrow>
              <h3 className="mt-4 text-[clamp(2.2rem,4.6vw,4rem)] font-extrabold uppercase leading-[0.96] tracking-[-0.03em] rtl:tracking-normal rtl:leading-[1.25] lg:mt-6">
                {heading ? heading[1] : c.processTitle}
              </h3>
              <p className="mt-3 max-w-[46ch] text-[15px] font-medium leading-[1.55] text-ink/60 rtl:leading-[1.85] lg:mt-5 lg:text-[16px]">
                {heading ? heading[2] : c.processIntro}
              </p>
            </div>

            {/* Step transition like the reference (2026-12-29): all steps
                stacked in a fixed-height block, crossfading with a slight
                vertical slide — outgoing up, incoming from below (and
                reversed when scrolling back). No layout jump. */}
            <div className="relative mt-6 min-h-[168px] sm:min-h-[180px] lg:mt-14 lg:min-h-[216px]">
              {steps.map(([title, text], i) => (
                <div
                  key={title}
                  aria-hidden={i !== active}
                  className="absolute inset-x-0 top-0 transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{
                    opacity: i === active ? 1 : 0,
                    transform: `translateY(${i === active ? 0 : i < active ? -22 : 22}px)`,
                    pointerEvents: i === active ? 'auto' : 'none',
                  }}
                >
                  {!minimal && (
                    <p dir="ltr" className="mono-label font-medium text-electric">
                      {pad(i + 1)} / {pad(steps.length)}
                    </p>
                  )}
                  <h4 className="mt-2 text-[clamp(1.5rem,3vw,2.4rem)] font-extrabold uppercase leading-[1.02] tracking-[-0.02em] rtl:tracking-normal rtl:leading-[1.35] lg:mt-3">
                    {title}
                  </h4>
                  <p className="mt-2 max-w-[46ch] text-[15px] font-medium leading-[1.55] text-ink/65 rtl:leading-[1.85] lg:mt-3 lg:text-[17px]">
                    {text}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 lg:mt-9">
              <div className="flex items-center gap-2" aria-hidden="true">
                {steps.map(([title], i) => (
                  <span
                    key={title}
                    className={cn('h-[3px] w-8 rounded-full transition-colors duration-300 lg:w-10', i <= active ? 'bg-electric' : 'bg-ink/15')}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-4 pt-4 lg:h-full lg:pt-0">
            <div className="relative aspect-square w-full max-w-[min(320px,38svh)] sm:max-w-[min(440px,50svh)] lg:max-w-[min(680px,68svh)]" aria-hidden="true">
              <div className="absolute inset-0 rounded-full border border-ink/20" />
              <div className="absolute inset-[13%] rounded-full border border-dashed border-ink/15" />
              {Array.from({ length: 36 }).map((_, i) => {
                // Active step tick: electric purple, longer + thicker
                // than the rest (2026-12-29). It rides to the top marker
                // as its step becomes active.
                const activeTick = dir === 'rtl' ? (36 - active * ticksPerStep) % 36 : active * ticksPerStep
                const isActiveTick = i === activeTick
                return (
                  <span
                    key={i}
                    className="absolute inset-0"
                    style={{ transform: `rotate(${i * 10 + turn}deg)` }}
                  >
                    <span
                      className={cn(
                        'absolute left-1/2 top-0 -translate-x-1/2 rounded-full transition-all duration-300',
                        isActiveTick
                          ? 'h-6 w-[3px] bg-electric lg:h-7'
                          : i % ticksPerStep === 0
                            ? 'h-4 w-px bg-ink/50'
                            : 'h-2 w-px bg-ink/25',
                      )}
                    />
                  </span>
                )
              })}
              <span className="absolute left-1/2 top-0 z-10 size-3 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-electric" />
              {steps.map(([title], i) => {
                const angle = i * stepAngle + turn
                // Tangential labels like the reference: they ride the
                // circle (horizontal at top, vertical at the sides).
                // Flip in the bottom half so none sits upside-down.
                const norm = ((angle % 360) + 360) % 360
                const flip = norm > 90 && norm < 270 ? 180 : 0
                return (
                  <span key={title} className="absolute inset-0" style={{ transform: `rotate(${angle}deg)` }}>
                    <span
                      dir="ltr"
                      className={cn(
                        'absolute left-1/2 top-[6.5%] whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.09em] transition-colors duration-300 sm:text-[11px] lg:text-[12.5px]',
                        i === active ? 'text-electric' : 'text-ink/55',
                      )}
                      style={{ transform: `translateX(-50%) rotate(${flip}deg)` }}
                    >
                      {title}
                    </span>
                  </span>
                )
              })}
              {/* Centre number rolls vertically between steps like the
                  reference 03/04 mid-transition frame. */}
              <div className="absolute inset-[29%] overflow-hidden rounded-full bg-electric text-white">
                {steps.map(([title], i) => (
                  <span
                    key={title}
                    dir="ltr"
                    className="absolute inset-0 flex items-center justify-center text-[clamp(2.4rem,5vw,4.75rem)] font-[800] leading-none tracking-[-0.03em] rtl:tracking-normal transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      opacity: i === active ? 1 : 0,
                      transform: `translateY(${i === active ? 0 : i < active ? -55 : 55}%)`,
                    }}
                  >
                    {pad(i + 1)}
                  </span>
                ))}
                <span aria-hidden="true" className="absolute bottom-[16%] left-1/2 size-2 -translate-x-1/2 rounded-full bg-lime" />
              </div>
            </div>
            <p className="mono-label flex items-center gap-2 font-medium text-ink/50">
              <span aria-hidden="true" className="inline-block size-[7px] rotate-45 bg-lime ring-1 ring-ink/30" />
              {c.processHint}
            </p>
          </div>
          <ol className="sr-only">
            {steps.map(([title, text], i) => (
              <li key={title}>
                {pad(i + 1)} {title} — {text}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}



/** FLAG DRAFT (?draft=medar-v2, 2026-12-29): 11-section upgrade from
 *  Ashrqat's brief, truth-filtered — shared patterns (no DS tokens
 *  claim), master brand included (confirmed by her 2026-12-29),
 *  timeline Nov 2026–present, five workspaces designed, hotel next.
 *  Normal /work/medar unchanged. */
/* Temporarily hidden 2026-12-29 at Ashrqat's request — flip to true
   to restore the Shared patterns & master brand section + System nav. */
const SHOW_V2_SYSTEM = false
const V2 = {
  en: {
    heroEyebrow: 'MEDAR',
    nav: [
      ['medar-v2-overview', 'Overview'],
      ['medar-v2-problem', 'Problem'],
      ['medar-v2-thinking', 'Thinking'],
      ['medar-v2-challenge', 'Challenge'],
      ['medar-v2-solution', 'Solution'],
      ['medar-v2-system', 'System'],
      ['medar-v2-process', 'Process'],
    ],
    heroTitle: ['Building one ERP', 'ecosystem for', 'six industries.'],
    heroSub: 'From business requirements to product architecture, UX strategy, and a live multi-industry ERP experience.',
    meta: [['Role', 'UI/UX Designer, Product Builder, Design Engineer'], ['Timeline', 'Nov 2026 — Present'], ['Product', 'Multi-industry ERP'], ['Scope', 'End-to-end product development'], ['Platform', 'Web application'], ['Status', 'Live MVP · five workspaces designed, hotel next']],
    s: [
      ['Overview', ['One system.', 'Six industries.'], 'Owned end to end — concept to live MVP.'],
      ['The problem', ['Six industries.', 'Different business rules.'], 'Workflows, roles and rules change per sector.'],
      ['Product thinking', ['Designed as a system,', 'not six products.'], 'Shared foundation and IA first — workflows and architecture before any screen.'],
      ['The challenge & decision', ['Where consistency', 'stops.'], 'Shared where it helps teams learn once — roles, permissions and rules stay sector-specific.'],
      ['The solution', ['A unified ERP ecosystem.'], 'Shared modules, navigation and Arabic RTL in one place; each workspace shaped around its workflow, roles and terms — learned once, native to its sector.'],
      ['Shared patterns & master brand', ['Built once.', 'Used everywhere.'], 'Reusable patterns and one master brand, adapted per sector.'],
      ['The process', ['From concept', 'to product.'], 'Four steps, repeated sector by sector. AI accelerated the building; design thinking stayed in charge.'],
      ['07 \u00b7 Current status', ['Still building.', 'Five sectors in.'], 'So far: a live MVP with five sector workspaces designed on 20+ shared operational modules, Arabic RTL and English LTR as equals, hotel next, and still building. I am happy to walk through the architecture, the shared modules and the sector decisions in detail.'],
    ],
    problemStatement: ['Problem statement', 'Each industry operates differently.', 'Different workflows, user roles, operational rules, and data structures make it difficult to create one ERP experience that works naturally across every sector.', "The challenge wasn't simply supporting six industries. It was building one scalable foundation without forcing them into the same experience."],
    problemIntro: 'Workflows, roles, rules and data structures change per sector — so one ERP has to share a foundation without forcing the same experience on everyone.',
    problemShort: ['Recipes, production, kitchen orders.', 'POS, stock, daily sales.', 'Students, fees, schedules.', 'Batches, expiry, dispensing.', 'Patients, appointments, departments.', 'Reservations, rooms, housekeeping — next.'],
    problemQuotes: [
      ['food', 'Food & Kitchens', 'Kitchen operations', [['Recipes, stock and ', 0], ['kitchen orders', 1], [' live apart — ', 0], ['every order means checking twice.', 1]]],
      ['retail', 'Retail', 'Store & branch operations', [['The till says one thing, ', 0], ['branch stock says another', 1], [' — so the shelf is ', 0], ['checked by hand.', 1]]],
      ['education', 'Education', 'Academy administration', [['Students, attendance and fees', 1], [' live in separate lists, so ', 0], ['every term starts with re-checking.', 1]]],
      ['pharmacy', 'Pharmacy', 'Pharmacy dispensing', [['Expiry dates hide in spreadsheets', 1], [' until stock is already ', 0], ['wasted or dispensed late.', 1]]],
      ['hospital', 'Hospital', 'Hospital admissions', [['Patients, appointments and departments', 1], [' each keep their own list, so ', 0], ['no one sees the full day.', 1]]],
      ['hotel', 'Hotel · Soon', 'Front desk operations', [['Reservations, room status and housekeeping', 1], [' change all day, so ', 0], ['the front desk never sees one true picture.', 1]]],
    ],
    solutionStatement: ['Solution statement', 'One foundation. Six experiences.', 'Shared modules, navigation, and Arabic RTL rules stay in one place — each sector workspace is then shaped around its own workflow, roles, and terms.', 'Teams learn the system once; the work still feels native to their sector.'],
    solutionCards: [
      ['food', 'Food & Kitchens', 'Kitchen operations', [['Recipes drive production, ', 1], ['production moves stock, and ', 0], ['POS orders land in the same flow.', 1]]],
      ['retail', 'Retail', 'Store & branch operations', [['One stock picture across branches, ', 1], ['so the till and the shelf ', 0], ['finally agree.', 1]]],
      ['education', 'Education', 'Academy administration', [['Students, attendance and fees ', 1], ['in one record, so ', 0], ['every term starts ready.', 1]]],
      ['pharmacy', 'Pharmacy', 'Pharmacy dispensing', [['Batches and expiry tracked by the system, ', 1], ['so stock is dispensed ', 0], ['before it is wasted.', 1]]],
      ['hospital', 'Hospital', 'Hospital admissions', [['Patients, appointments and departments ', 1], ['connected, so ', 0], ['the full day is visible.', 1]]],
      ['hotel', 'Hotel · Soon', 'Front desk operations', [['Reservations, room status and housekeeping ', 1], ['in one picture for ', 0], ['the front desk.', 1]]],
    ],
    stats: [['06', 'Industry directions'], ['20+', 'Shared operational modules'], ['01', 'Unified product foundation'], ['Live', 'MVP — five workspaces designed, hotel next']],
    arch: [['Industry experiences', 'Food · Retail · Education · Pharmacy · Hospital · Hotel next'], ['Industry-specific workflows', 'Recipes & production · POS · Students & fees · Batches & expiry · Patients & appointments · Reservations & rooms'], ['Shared modules', 'HR · CRM · Finance · POS · Inventory · Projects · Fleet · 20+ in total'], ['Core foundation', 'Navigation shell · Shared patterns · Arabic RTL / English LTR · Roles & permissions']],
    flow: ['Shared foundation', 'Reusable interface patterns', 'Industry-specific experiences'],
    challengeItems: [['Different workflows', 'Recipes and production are not POS; students and fees are not patients and appointments. The steps, order, and urgency change per sector.'], ['Different roles', 'Cashier, pharmacist, teacher, doctor — each role needs its own density, permissions, and safe actions.'], ['Different requirements', 'Batches and expiry, reservations and rooms: business rules, statuses, and approvals change per sector.'], ['Consistency has a limit', 'Shared where it helps teams learn once, different where the work demands it — never identical by force.']],
    exp: [['Main Dashboard', 'Status before detail: what needs attention now reads first.'], ['Operational Interfaces', 'Tables and forms tuned for daily density and safe actions.'], ['Data & Analytics', 'Performance summaries managers can act on.'], ['Management & Administration', 'Navigation and IA that stay in the same place everywhere.']],
    patterns: ['Navigation shell', 'Data tables', 'Forms & inputs', 'Buttons & actions', 'Status & states', 'KPI cards', 'Detail views', 'RTL / LTR rules'],
    rtl: ['RTL layout structure', 'Arabic typography', 'Navigation direction', 'Mirrored patterns where appropriate', 'Bilingual consistency'],
    tools: [['ChatGPT', 'Research synthesis and UX writing'], ['Claude', 'Requirements analysis and reasoning'], ['Figma', 'Interface design and shared patterns'], ['AI development tools', 'Prototyping and implementation']],
    processSteps: [['Discover & Architect', 'Understand the sector\u2019s real daily workflow, then map modules, entities and shared patterns.'], ['System & Design', 'Define shared patterns and RTL rules; shape each workspace around its own work.'], ['Prototype', 'Test flows against real operational density.'], ['Ship & learn', 'Carry design into build, then refine.']],
    brandLabel: 'Master brand',
    brandText: 'One master brand, adapted per sector.',
    nextLabel: 'Next case', backLabel: 'Back to work',
    moreLabel: 'More work',
  },
  ar: {
    heroEyebrow: 'MEDAR',
    nav: [
      ['medar-v2-overview', 'نظرة عامة'],
      ['medar-v2-problem', 'المشكلة'],
      ['medar-v2-thinking', 'التفكير'],
      ['medar-v2-challenge', 'التحدي'],
      ['medar-v2-solution', 'الحل'],
      ['medar-v2-system', 'النظام'],
      ['medar-v2-process', 'العملية'],
    ],
    heroTitle: ['بناء منظومة ERP', 'واحدة لستة', 'قطاعات.'],
    heroSub: 'من متطلبات الأعمال إلى معمارية المنتج واستراتيجية UX وتجربة ERP حية متعددة القطاعات.',
    meta: [['الدور', 'UI/UX Designer, Product Builder, Design Engineer'], ['المدة', 'Nov 2026 — حتى الآن'], ['المنتج', 'ERP متعدد القطاعات'], ['النطاق', 'تطوير منتج من أوله لآخره'], ['المنصة', 'تطبيق ويب'], ['الحالة', 'Live MVP · خمس مساحات مصممة، والفندق تاليًا']],
    s: [
      ['نظرة عامة', ['نظام واحد.', 'ستة قطاعات.'], 'ملكية كاملة — من الفكرة إلى live MVP.'],
      ['المشكلة', ['ستة قطاعات.', 'قواعد أعمال مختلفة.'], 'الـ workflows والأدوار والقواعد تتغير لكل قطاع.'],
      ['التفكير في المنتج', ['مصمم كنظام،', 'لا ستة منتجات.'], 'الأساس المشترك والـ IA أولًا — workflows ومعمارية قبل أي شاشة.'],
      ['التحدي والقرار', ['أين يتوقف', 'الاتساق.'], 'مشترك حيث يساعد الفرق تتعلم مرة واحدة — والأدوار والصلاحيات والقواعد تفضل خاصة بكل قطاع.'],
      ['الحل', ['منظومة ERP موحدة.'], 'الـ modules المشتركة والتنقل وArabic RTL في مكان واحد؛ وكل مساحة تتشكل حول الـ workflow والأدوار والمصطلحات الخاصة بها — تُتعلم مرة وتبقى طبيعية لقطاعها.'],
      ['أنماط مشتركة وmaster brand', ['يُبنى مرة.', 'يُستخدم في كل مكان.'], 'أنماط قابلة لإعادة الاستخدام وmaster brand واحد مكيَّف لكل قطاع.'],
      ['العملية', ['من الفكرة', 'إلى منتج.'], 'أربع خطوات تتكرر قطاعًا بقطاع. الـ AI سرّع البناء؛ والتفكير التصميمي بقى المسؤول.'],
      ['07 \u00b7 الحالة الحالية', ['ما زال يُبنى.', 'خمسة قطاعات مصممة.'], 'حتى الآن: live MVP بخمس مساحات قطاعية مصممة على أكثر من 20 module تشغيلية مشتركة، والعربي RTL والإنجليزي LTR كاتجاهين متساويين، والفندق تاليًا، وما زال يُبنى. يسعدني أن أستعرض المعمارية والـ modules المشتركة وقرارات القطاعات بالتفصيل.'],
    ],
    problemStatement: ['بيان المشكلة', 'كل قطاع يعمل بطريقة مختلفة.', 'تختلف الـ workflows وأدوار المستخدمين وقواعد التشغيل وبنى البيانات، مما يجعل بناء تجربة ERP واحدة تعمل بطبيعية عبر كل القطاعات أمرًا صعبًا.', 'لم يكن التحدي مجرد دعم ستة قطاعات، بل بناء أساس واحد قابل للتوسع دون فرض التجربة نفسها عليها.'],
    problemIntro: 'الـ workflows والأدوار والقواعد وبنى البيانات تتغير لكل قطاع — فالأساس يبقى واحد من غير ما يفرض التجربة نفسها على الكل.',
    problemShort: ['وصفات وإنتاج وطلبات مطبخ.', 'POS ومخزون ومبيعات يومية.', 'طلاب ورسوم وجداول.', 'دفعات وصلاحية وصرف.', 'مرضى ومواعيد وأقسام.', 'حجوزات وغرف وhousekeeping — تاليًا.'],
    problemQuotes: [
      ['food', 'Food & Kitchens', 'تشغيل المطابخ', [['الوصفات والمخزون و', 0], ['طلبات المطبخ', 1], [' في أماكن منفصلة — ', 0], ['كل طلب يعني مراجعة مرتين.', 1]]],
      ['retail', 'Retail', 'تشغيل المتاجر والفروع', [['الكاشير بيقول حاجة، و', 0], ['مخزون الفرع بيقول حاجة تانية', 1], [' — فالرف بيتراجع ', 0], ['باليد.', 1]]],
      ['education', 'Education', 'إدارة الأكاديمية', [['الطلاب والحضور والمصروفات', 1], [' في قوائم منفصلة، فكل ترم يبدأ ', 0], ['بمراجعة من الأول.', 1]]],
      ['pharmacy', 'Pharmacy', 'صرف الصيدلية', [['تواريخ الصلاحية مختفية في جداول', 1], [' لحد ما المخزون يبقى ', 0], ['هالك أو يتصرف متأخر.', 1]]],
      ['hospital', 'Hospital', 'استقبال المستشفى', [['المرضى والمواعيد والأقسام', 1], [' كل واحد بقائمته، فـ', 0], ['محدش شايف اليوم كله.', 1]]],
      ['hotel', 'Hotel · قريبًا', 'عمليات الاستقبال', [['الحجوزات وحالة الغرف وhousekeeping', 1], [' بتتغير طول اليوم، فـ', 0], ['الاستقبال ما بيشوفش صورة واحدة صح.', 1]]],
    ],
    solutionStatement: ['بيان الحل', 'أساس واحد. ست تجارب.', 'الـ modules المشتركة والتنقل وقواعد Arabic RTL في مكان واحد — وكل مساحة قطاع تتشكل حول الـ workflow والأدوار والمصطلحات الخاصة به.', 'الفرق تتعلم النظام مرة واحدة، والعمل يفضل طبيعيًا لقطاعهم.'],
    solutionCards: [
      ['food', 'Food & Kitchens', 'تشغيل المطابخ', [['الوصفات تقود الإنتاج، ', 1], ['والإنتاج يحرّك المخزون، و', 0], ['طلبات POS في نفس التدفق.', 1]]],
      ['retail', 'Retail', 'تشغيل المتاجر والفروع', [['صورة مخزون واحدة عبر الفروع، ', 1], ['فالكاشير والرف ', 0], ['يتفقوا أخيرًا.', 1]]],
      ['education', 'Education', 'إدارة الأكاديمية', [['الطلاب والحضور والمصروفات ', 1], ['في سجل واحد، فكل ترم يبدأ ', 0], ['جاهزًا.', 1]]],
      ['pharmacy', 'Pharmacy', 'صرف الصيدلية', [['الدفعات والصلاحية يتتبعها النظام، ', 1], ['فالمخزون يتصرف ', 0], ['قبل ما يهلك.', 1]]],
      ['hospital', 'Hospital', 'استقبال المستشفى', [['المرضى والمواعيد والأقسام ', 1], ['مترابطة، فـ', 0], ['اليوم كله يبقى باين.', 1]]],
      ['hotel', 'Hotel · قريبًا', 'عمليات الاستقبال', [['الحجوزات وحالة الغرف وhousekeeping ', 1], ['في صورة واحدة لـ', 0], ['الاستقبال.', 1]]],
    ],
    stats: [['06', 'اتجاهات قطاعية'], ['20+', 'module تشغيلية مشتركة'], ['01', 'أساس منتج موحد'], ['Live', 'MVP — خمس مساحات مصممة، والفندق تاليًا']],
    arch: [['تجارب القطاعات', 'Food · Retail · Education · Pharmacy · Hospital · Hotel تاليًا'], ['Workflows خاصة بالقطاع', 'وصفات وإنتاج · POS · طلاب ورسوم · دفعات وصلاحية · مرضى ومواعيد · حجوزات وغرف'], ['Modules مشتركة', 'HR · CRM · Finance · POS · Inventory · Projects · Fleet · أكثر من 20 إجمالًا'], ['الأساس', 'هيكل تنقل · أنماط مشتركة · Arabic RTL / English LTR · أدوار وصلاحيات']],
    flow: ['أساس مشترك', 'أنماط واجهة قابلة لإعادة الاستخدام', 'تجارب خاصة بالقطاع'],
    challengeItems: [['Workflows مختلفة', 'الوصفات والإنتاج ليست POS؛ والطلاب والرسوم ليست مرضى ومواعيد. الخطوات وترتيبها وإلحاحها يتغير لكل قطاع.'], ['أدوار مختلفة', 'كاشير وصيدلي ومدرس وطبيب — كل دور يحتاج كثافته وصلاحياته وإجراءاته الآمنة.'], ['متطلبات مختلفة', 'دفعات وصلاحية، حجوزات وغرف: قواعد الأعمال والحالات والاعتمادات تتغير لكل قطاع.'], ['للاتساق حد', 'مشترك حيث يساعد الفرق تتعلم مرة واحدة، ومختلف حيث يطلب العمل — لا تطابق بالإجبار.']],
    exp: [['Main Dashboard', 'الحالة قبل التفاصيل: ما يحتاج انتباهًا الآن يُقرأ أولًا.'], ['Operational Interfaces', 'جداول ونماذج مضبوطة لكثافة العمل اليومي وإجراءات آمنة.'], ['Data & Analytics', 'ملخصات أداء يمكن للمديرين التصرف بناءً عليها.'], ['Management & Administration', 'تنقل ومعمارية معلومات في المكان نفسه في كل مكان.']],
    patterns: ['هيكل التنقل', 'جداول البيانات', 'نماذج ومدخلات', 'أزرار وإجراءات', 'حالة وحالات', 'بطاقات KPI', 'عروض تفاصيل', 'قواعد RTL / LTR'],
    rtl: ['هيكل تخطيط RTL', 'طباعة عربية', 'اتجاه التنقل', 'أنماط معكوسة حيث يناسب', 'اتساق ثنائي اللغة'],
    tools: [['ChatGPT', 'تجميع البحث وكتابة UX'], ['Claude', 'تحليل المتطلبات والتفكير'], ['Figma', 'تصميم الواجهات والأنماط المشتركة'], ['AI development tools', 'النماذج الأولية والتنفيذ']],
    processSteps: [['Discover & Architect', 'فهم الـ workflow اليومي الحقيقي للقطاع، ثم رسم الـ modules والكيانات والأنماط المشتركة.'], ['System & Design', 'تعريف الأنماط المشتركة وقواعد RTL، وتشكيل كل مساحة حول عملها.'], ['Prototype', 'اختبار التدفقات أمام كثافة تشغيلية حقيقية.'], ['Ship & learn', 'نقل التصميم إلى البناء، ثم التحسين.']],
    brandLabel: 'Master brand',
    brandText: 'Master brand واحد، مكيَّف لكل قطاع.',
    nextLabel: 'الحالة التالية', backLabel: 'العودة للأعمال',
    moreLabel: 'أعمال أخرى',
  },
} as const

function V2Section({ id, head, children, dark, white, oneLine, noDivider, hideHead, compactTop }: { id: string; head: readonly [string, readonly string[], string]; children: ReactNode; dark?: boolean; white?: boolean; oneLine?: boolean; noDivider?: boolean; hideHead?: boolean; compactTop?: boolean }) {
  return (
    <section id={id} className={cn(dark ? 'mx-2 scroll-mt-32 rounded-[clamp(28px,4vw,48px)] bg-ink text-white md:mx-6' : white ? 'scroll-mt-32 border-t border-ink/10 bg-white' : noDivider ? 'scroll-mt-36' : 'scroll-mt-36 border-t border-ink/10')}>
      <div className={cn('mx-auto max-w-[1440px] px-6 md:px-14 lg:px-20', compactTop ? 'pb-[clamp(72px,9vw,120px)] pt-[clamp(36px,4.5vw,56px)]' : 'py-[clamp(72px,9vw,120px)]')}>
        {!hideHead && <SectionHead eyebrow={head[0]} title={head[1]} intro={head[2]} dark={dark} oneLine={oneLine} />}
        {children}
      </div>
    </section>
  )
}

/* Architecture diagram (2026-12-29): sector workspaces branch from one
   shared core — nodes + connectors, not stacked bars. Hover/focus/tap a
   sector to highlight its own workflow against the shared modules. */
/* Decision as alternatives weighed (medar-v2 flag only, 2026-12-29):
   two rejected extremes vs. the chosen middle — distinct from the
   architecture diagram so the two sections do not repeat each other. */
function DecisionAlternatives({ lang }: { lang: 'en' | 'ar' }) {
  const t = lang === 'ar' ? {
    rejected: 'مرفوض', chosen: 'القرار',
    options: [
      ['تجربة واحدة متطابقة للكل', 'نفس الشاشات والتدفقات لكل قطاع.', [['أسرع في البناء', true], ['تفرض workflows غريبة على كل قطاع', false], ['تكسر قواعد أعمال حقيقية', false]]],
      ['ستة منتجات منفصلة', 'كل قطاع يتبني لوحده من الصفر.', [['حرية كاملة لكل قطاع', true], ['تكرار HR والمالية والمخزون ست مرات', false], ['لا اتساق ولا تعلم مشترك', false]]],
      ['أساس واحد، تجارب مختلفة', 'أساس وأنـماط مشتركة، وworkflow وهوية لكل قطاع.', [['اتساق يتعلمه الفريق مرة', true], ['مرونة لقواعد كل قطاع', true], ['ينمو قطاعًا بقطاع', true]]],
    ],
  } : {
    rejected: 'Rejected', chosen: 'The decision',
    options: [
      ['One identical experience for all', 'Same screens and flows for every sector.', [['Fastest to build', true], ['Forces foreign workflows on each sector', false], ['Breaks real business rules', false]]],
      ['Six separate products', 'Each sector built alone, from zero.', [['Total freedom per sector', true], ['HR, finance, inventory rebuilt six times', false], ['No consistency, no shared learning', false]]],
      ['One foundation, different experiences', 'Shared foundation and patterns; workflow and identity per sector.', [['Consistency teams learn once', true], ['Flexibility for each sector\u2019s rules', true], ['Grows sector by sector', true]]],
    ],
  }
  return (
    <div className="mt-10">
      <div className="grid gap-3 lg:grid-cols-3">
        {t.options.map(([title, desc, rows], i) => {
          const chosen = i === 2
          return (
            <CaseReveal key={title as string} delay={i * 0.1} y={28} className={cn('relative flex flex-col rounded-[24px] p-6', chosen ? 'bg-electric text-white shadow-[0_32px_64px_-32px_rgba(79,16,253,0.65)] lg:-translate-y-3' : 'bg-paper text-ink ring-1 ring-ink/15')}>
              <span className={cn('self-start rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em]', chosen ? 'bg-lime text-ink' : 'bg-ink/8 text-ink/65')}>{chosen ? t.chosen : t.rejected}</span>
              <h4 className="mt-5 min-h-[3.4rem] text-[1.45rem] font-extrabold leading-[1.15] tracking-[-0.02em] rtl:tracking-normal rtl:leading-[1.4]">{title as string}</h4>
              <p className={cn('mt-2 text-[14.5px] font-medium leading-[1.55] rtl:leading-[1.85]', chosen ? 'text-white/85' : 'text-ink/65')}>{desc as string}</p>
              <ul className={cn('mt-6 space-y-3 border-t pt-5', chosen ? 'border-white/25' : 'border-ink/10')}>
                {(rows as [string, boolean][]).map(([row, good]) => (
                  <li key={row} className="flex items-start gap-3 text-[14.5px] font-medium leading-[1.5] rtl:leading-[1.8]">
                    <span aria-hidden="true" className={cn('mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-[11px] font-bold', good ? (chosen ? 'bg-lime text-ink' : 'bg-electric/10 text-electric') : 'bg-ink/8 text-ink/60')}>{good ? '✓' : '✕'}</span>
                    <span className={good ? '' : chosen ? '' : 'text-ink/65'}>{row}</span>
                  </li>
                ))}
              </ul>
            </CaseReveal>
          )
        })}
      </div>
    </div>
  )
}

/* Information Architecture diagram (2026-12-30): detailed real IA
   mapped from the live MEDAR demo by Ashrqat — Portal sector selector
   -> five active sector workspaces + Hotel soon, each with its real
   modules (Hospital grouped). Tree, fits container width, no horizontal scroll. */
function IADiagram({ c, lang }: { c: (typeof CONTENT)['en'] | (typeof CONTENT)['ar']; lang: 'en' | 'ar' }) {
  const ar = lang === 'ar'
  const t = ar ? {
    label: 'Information Architecture',
    intro: 'الـ IA الحقيقي من الـ demo — العلامة البنفسجية هي الـ shared foundation.',
    root: 'Portal — اختيار القطاع', next: 'قريبًا',
    note: 'نفس البوابة ونفس الأنماط، لكن كل قطاع له modulesه ومصطلحاته.',
  } : {
    label: 'Information Architecture',
    intro: 'The real IA from the demo — purple marks the shared foundation.',
    root: 'Portal — Sector selector', next: 'Soon',
    note: 'Same portal, same patterns — each sector with its own modules and terms.',
  }
  type Node = string | { group: string; items: string[] }
  const tree: Record<string, Node[]> = ar ? {
    food: ['لوحة القيادة', 'المبيعات والطلبات', 'الأصناف', 'الإنتاج', 'المستودع — خام / مجمد', 'المشتريات', 'المصروفات', 'التقارير', 'المستخدمون', 'الإعدادات'],
    retail: ['لوحة القيادة', 'كاشير POS', 'الأصناف والفروع', 'المشتريات', 'التقارير', 'المستخدمون', 'الإعدادات'],
    education: ['لوحة القيادة', 'الطلاب', 'الفصول', 'الحضور', 'الرسوم', 'التقارير', 'المستخدمون', 'الإعدادات'],
    pharmacy: ['لوحة القيادة', 'POS', 'الأدوية والصلاحية', 'الوصفات', 'المشتريات', 'التقارير', 'المستخدمون', 'الإعدادات'],
    hospital: ['لوحة القيادة',
      { group: 'إكلينيكي', items: ['المرضى', 'الأطباء', 'التمريض', 'المواعيد', 'التنويم', 'الطوارئ', 'الملف الطبي EMR'] },
      { group: 'التشخيص', items: ['المختبر', 'الأشعة'] },
      { group: 'التشغيل', items: ['الصيدلية', 'المخزون', 'غرف العمليات', 'المعدات'] },
      { group: 'الإدارة', items: ['الفوترة', 'التأمين', 'الموارد البشرية', 'الأقسام', 'المرافق'] },
      'التقارير والتحليلات', 'النظام · الإعدادات'],
    hotel: [],
  } : {
    food: ['Dashboard', 'Sales & Orders', 'Items', 'Production', 'Warehouse — Raw / Frozen', 'Purchases', 'Expenses', 'Reports', 'Users', 'Settings'],
    retail: ['Dashboard', 'POS Cashier', 'Items & Branches', 'Purchases', 'Reports', 'Users', 'Settings'],
    education: ['Dashboard', 'Students', 'Classes', 'Attendance', 'Fees', 'Reports', 'Users', 'Settings'],
    pharmacy: ['Dashboard', 'POS', 'Drugs & Expiry', 'Prescriptions', 'Purchases', 'Reports', 'Users', 'Settings'],
    hospital: ['Dashboard',
      { group: 'Clinical', items: ['Patients', 'Doctors', 'Nursing', 'Appointments', 'Inpatient', 'Emergency', 'EMR'] },
      { group: 'Diagnostics', items: ['Lab', 'Radiology'] },
      { group: 'Operations', items: ['Pharmacy', 'Inventory', 'OR', 'Equipment'] },
      { group: 'Admin', items: ['Billing', 'Insurance', 'HR', 'Departments', 'Facilities'] },
      'Reports & Analytics', 'System · Settings'],
    hotel: [],
  }
  /* Shared foundation, from the real IA names only: Dashboard, Reports,
     Users and Settings repeat across Food, Retail, Education and
     Pharmacy; Purchases repeats in Food, Retail and Pharmacy; POS in
     Retail and Pharmacy; Items in Food and Retail. Hospital flow
     aligned to the foundation at Ashrqat's direction (2026-12-31):
     Overview shown as Dashboard, Analytics as Reports & Analytics,
     System as System · Settings; Inventory and HR inside its groups
     are foundation modules. Clinical/Diagnostics stay specific. */
  const shared = new Set([
    'Dashboard', 'Reports', 'Users', 'Settings', 'Purchases',
    'POS', 'POS Cashier', 'Items', 'Items & Branches',
    'Reports & Analytics', 'System · Settings', 'Inventory', 'HR',
    'لوحة القيادة', 'التقارير', 'المستخدمون', 'الإعدادات', 'المشتريات',
    'كاشير POS', 'الأصناف', 'الأصناف والفروع',
    'التقارير والتحليلات', 'النظام · الإعدادات', 'المخزون', 'الموارد البشرية',
  ])
  const legend = ar
    ? { shared: 'الأساس المشترك', specific: 'خاص بالقطاع' }
    : { shared: 'Shared foundation', specific: 'Sector-specific' }
  return (
    <CaseReveal y={30} className="mt-16">
      <h4 dir="ltr" className="text-start text-[clamp(1.6rem,3vw,2.4rem)] font-[700] tracking-[-0.02em] rtl:tracking-normal text-ink">{t.label}</h4>
      <p className="mt-3 max-w-[72ch] text-[14.5px] font-medium leading-[1.6] text-ink/65 rtl:leading-[1.85]">{t.intro}</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] font-semibold text-ink/65">
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="size-3.5 rounded-[4px] bg-electric" />
          {legend.shared}
        </span>
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true" className="size-3.5 rounded-[4px] bg-ink/10 ring-1 ring-ink/10" />
          {legend.specific}
        </span>
      </div>
      <div className="mt-8 overflow-hidden rounded-[24px] bg-[#f7f7f8] p-4 ring-1 ring-ink/5 sm:p-6">
        <div className="w-full">
          {/* Start -> Portal root, compact minimal like her reference:
              white cards, thin gray connectors, colour only in small
              icon squares (purple/lime/sector accents sparingly). */}
          <div className="flex flex-col items-center">
            <span className="flex items-center gap-2.5 rounded-[10px] bg-white px-4 py-2.5 text-[13.5px] font-bold text-ink shadow-[0_1px_3px_rgba(0,0,0,0.06)] ring-1 ring-ink/10">
              <span aria-hidden="true" className="flex size-6 items-center justify-center rounded-[7px] bg-electric text-[11px] font-black text-white">M</span>
              {t.root}
              <span aria-hidden="true" className="size-2 rounded-[3px] bg-lime ring-1 ring-ink/10" />
            </span>
          </div>
          <div aria-hidden="true" className="relative hidden h-9 lg:block">
            <span className="absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-ink/20" />
            <span className="absolute left-[8.33%] right-[8.33%] top-4 h-px bg-ink/20" />
            {[8.33, 25, 41.66, 58.33, 75, 91.66].map((x) => (
              <span key={x} className="absolute top-4 h-5 w-px bg-ink/20" style={{ left: `${x}%` }} />
            ))}
          </div>
          <div dir="ltr" className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:mt-0 lg:grid-cols-6 lg:gap-2">
            {c.sectors.map((sec) => (
              <div key={sec.id}>
                <div className="flex items-center gap-1.5 rounded-[10px] bg-white px-2 py-1.5 shadow-[0_1px_3px_rgba(0,0,0,0.06)] ring-1 ring-ink/10">
                  <img src={SECTOR_ICONS[sec.id]} alt="" aria-hidden="true" className="size-5 shrink-0 rounded-[6px] object-cover" />
                  <span className="text-[11px] font-bold leading-tight text-ink">{sec.name}</span>
                  {sec.disabled
                    ? <span className="ms-auto rounded-full bg-ink/5 px-1.5 py-0.5 text-[8.5px] font-bold uppercase tracking-[0.12em] text-ink/55">{t.next}</span>
                    : <span aria-hidden="true" className="ms-auto size-1.5 shrink-0 rounded-full" style={{ background: sec.accent }} />}
                </div>
                <div className="relative ms-3 mt-2 space-y-1.5 border-s border-ink/15 ps-3">
                  {sec.disabled ? (
                    <p className="rounded-[8px] border border-dashed border-ink/20 bg-white/60 px-2.5 py-2 text-center text-[11.5px] font-semibold text-ink/50">{t.next}</p>
                  ) : tree[sec.id].map((node) => typeof node === 'string' ? (
                    <p key={node} dir={ar ? 'rtl' : 'ltr'} title={shared.has(node) ? legend.shared : undefined} className={`relative flex items-center gap-2 rounded-[8px] px-2 py-1 text-[10.5px] leading-tight ring-1 ${shared.has(node) ? 'bg-[#f2edff] font-semibold text-ink ring-electric/25' : 'bg-white font-medium text-ink/75 ring-ink/10'}`}>
                      <span aria-hidden="true" className="absolute -start-3 top-1/2 h-px w-3 bg-ink/15" />
                      <span aria-hidden="true" className={`size-3.5 shrink-0 rounded-[4px] ${shared.has(node) ? 'bg-electric' : ''}`} style={shared.has(node) ? undefined : { background: sec.soft }} />
                      {node}
                    </p>
                  ) : (
                    <div key={node.group} className="relative">
                      <span aria-hidden="true" className="absolute -start-3 top-3.5 h-px w-3 bg-ink/15" />
                      <p dir={ar ? 'rtl' : 'ltr'} className="flex items-center gap-2 rounded-[8px] bg-white px-2 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-ink/60 ring-1 ring-ink/10">
                        <span aria-hidden="true" className="size-3.5 shrink-0 rounded-[4px]" style={{ background: sec.accent }} />
                        {node.group}
                      </p>
                      <div className="ms-2.5 mt-1.5 space-y-1.5 border-s border-ink/15 ps-2.5">
                        {node.items.map((item) => (
                          <p key={item} dir={ar ? 'rtl' : 'ltr'} title={shared.has(item) ? legend.shared : undefined} className={`relative flex items-center gap-2 rounded-[8px] px-2 py-1 text-[10.5px] leading-tight ring-1 ${shared.has(item) ? 'bg-[#f2edff] font-semibold text-ink ring-electric/25' : 'bg-white font-medium text-ink/75 ring-ink/10'}`}>
                            <span aria-hidden="true" className="absolute -start-2.5 top-1/2 h-px w-2.5 bg-ink/15" />
                            <span aria-hidden="true" className={`size-3.5 shrink-0 rounded-[4px] ${shared.has(item) ? 'bg-electric' : ''}`} style={shared.has(item) ? undefined : { background: sec.soft }} />
                            {item}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </CaseReveal>
  )
}

/* Pipeline diagram (2026-12-30, Ashrqat's Ingest-style reference):
   sector workflow inputs -> shared foundation/patterns container ->
   sector experience outputs, connector dots, soft purple/lime tints. */
export function LayeredDiagram({ c, v, lang }: { c: (typeof CONTENT)['en'] | (typeof CONTENT)['ar']; v: (typeof V2)['en'] | (typeof V2)['ar']; lang: 'en' | 'ar' }) {
  const t = lang === 'ar' ? {
    inputs: 'مدخلات القطاعات', center: 'الأساس المشترك', outputs: 'تجارب القطاعات',
    base: 'Modules مشتركة 20+، أدوار وصلاحيات، Arabic RTL / English LTR.',
    mid: 'أنماط تتكرر، فالفرق تتعلم مرة واحدة.',
    top: 'كل قطاع يرى workflowه ومصطلحاته ولونه.', next: 'التالي',
    inCards: ['Food · Retail', 'Education · Pharmacy', 'Hospital · Hotel'],
  } : {
    inputs: 'Sector inputs', center: 'Shared foundation', outputs: 'Sector experiences',
    base: '20+ shared modules, roles & permissions, Arabic RTL / English LTR.',
    mid: 'Patterns repeat, so teams learn once.',
    top: 'Each sector sees its workflow, terms, and colour.', next: 'Next',
    inCards: ['Food · Retail', 'Education · Pharmacy', 'Hospital · Hotel'],
  }
  const dots = ['#4f10fd', '#b8e356', '#ff8a3d', '#2a9d8f', '#e94f7a']
  const Connector = () => (
    <div aria-hidden="true" className="flex items-center justify-center gap-1.5 py-3 lg:py-0">
      <span className="h-px w-8 bg-electric/40 max-lg:hidden" />
      {dots.map((d) => <span key={d} className="size-2 rounded-full" style={{ background: d }} />)}
      <span className="h-px w-8 bg-electric/40 max-lg:hidden" />
    </div>
  )
  return (
    <CaseReveal y={28} className="mt-12">
      <div>
        <p dir="ltr" className="mono-label mx-auto w-fit rounded-full bg-white px-4 py-2 font-bold text-electric ring-1 ring-electric/20">HOW MEDAR WORKS</p>
        <div className="mt-8 grid items-center gap-2 lg:grid-cols-[minmax(210px,0.8fr)_auto_minmax(320px,1.2fr)_auto_minmax(240px,0.9fr)]">
          <div>
            <p className="mono-label mb-4 text-center font-bold text-ink/55">{t.inputs}</p>
            <div className="space-y-3">
              {t.inCards.map((title) => (
                <div key={title} className="rounded-[20px] bg-white px-4 py-5 ring-1 ring-ink/10">
                  <p dir="ltr" className="text-[13px] font-bold uppercase tracking-[0.06em]">{title}</p>
                </div>
              ))}
            </div>
          </div>
          <Connector />
          <div>
            <p dir="ltr" className="mono-label mx-auto w-fit rounded-full bg-electric px-4 py-1.5 font-bold text-white">{t.center}</p>
            <div className="mt-4 rounded-[22px] bg-white p-5 ring-1 ring-electric/15">
              <h4 className="text-[clamp(1.2rem,2vw,1.6rem)] font-medium leading-tight rtl:leading-[1.5]">{v.flow[0]}</h4>
              <p className="mt-2 text-[14px] font-medium leading-[1.6] text-ink/65 rtl:leading-[1.9]">{t.base}</p>
              <p dir="ltr" className="mt-4 text-[12.5px] font-semibold text-electric">HR · CRM · Finance · POS · Inventory · Projects · Fleet · 20+</p>
            </div>
            <div className="mt-3 rounded-[22px] bg-[#eef7d8] p-5 ring-1 ring-ink/10">
              <h4 className="text-[clamp(1.2rem,2vw,1.6rem)] font-medium leading-tight rtl:leading-[1.5]">{v.flow[1]}</h4>
              <p className="mt-2 text-[14px] font-medium leading-[1.6] text-ink/65 rtl:leading-[1.9]">{t.mid}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {v.patterns.map((pattern) => <li key={pattern} className="rounded-full bg-white/80 px-3 py-1 text-[12px] font-semibold ring-1 ring-ink/10">{pattern}</li>)}
              </ul>
            </div>
          </div>
          <Connector />
          <div>
            <p className="mono-label mb-4 text-center font-bold text-ink/55">{t.outputs}</p>
            <div className="rounded-[24px] bg-white p-4 ring-1 ring-ink/10">
              <p className="text-[14px] font-medium leading-[1.6] text-ink/65 rtl:leading-[1.9]">{t.top}</p>
              <div className="mt-4 space-y-2">
                {c.sectors.map((sec) => (
                  <div key={sec.id} className="flex items-center gap-3 rounded-[16px] bg-[#f8f9ff] px-3 py-2.5 ring-1 ring-ink/5">
                    <img src={SECTOR_ICONS[sec.id]} alt="" aria-hidden="true" className="size-9 rounded-[10px] object-cover" />
                    <span dir="ltr" className="text-[13.5px] font-bold" style={{ color: sec.accent }}>{sec.name}</span>
                    {sec.disabled && <span className="ms-auto rounded-full bg-ink/70 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-white">{t.next}</span>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </CaseReveal>
  )
}

/* Solution as Screen-Variety-style accordion (2026-12-29, Ashrqat:
   layout in place of Solution, with current Solution titles/data,
   less text) — all titles visible, image beside, auto-advance. */
function SolutionAccordion({ c, v }: { c: (typeof CONTENT)['en'] | (typeof CONTENT)['ar']; v: (typeof V2)['en'] | (typeof V2)['ar'] }) {
  const images = [hospitalDashboard, inventoryItems, retailDashboard, foodDashboard]
  const [open, setOpen] = useState(0)
  const auto = useAutoAdvance(open, v.exp.length, () => false, setOpen)
  return (
    <CaseReveal delay={0.1} y={32} className="mt-12">
      <div ref={auto.ref} {...auto.pauseProps} className="grid gap-10 lg:min-h-[440px] lg:grid-cols-[minmax(320px,0.8fr)_minmax(0,1.2fr)] lg:gap-12">
        {/* Text column stretches to the image height (her direction,
            2026-12-31): items distribute over the full height, the
            open item taking double share so its note/chips fit. */}
        <div className="flex flex-col">
          {v.exp.map(([title, note], i) => {
            const isOpen = i === open
            const chips = c.variety[i === 3 ? 1 : i].chips
            // Dividers only between items (her direction, 2026-12-31):
            // no line above 01 and none below 04.
            return (
              <div key={title} className={cn('relative flex flex-col justify-center transition-[flex-grow] duration-500 ease-expo lg:flex-1', i > 0 && 'border-t border-ink/15')} style={{ flexGrow: isOpen ? 2 : 1 }}>
                <button type="button" aria-expanded={isOpen} onClick={() => auto.select(i)} className="flex w-full items-center gap-4 py-3.5 text-start">
                  <span dir="ltr" className={cn('flex size-6 shrink-0 items-center justify-center rounded-full text-[10.5px] font-medium', isOpen ? 'bg-electric text-white' : 'bg-ink/10 text-ink/60')}>{pad(i + 1)}</span>
                  <span dir="ltr" className={cn('text-start text-[clamp(1.1rem,1.8vw,1.45rem)] font-medium tracking-[-0.015em] rtl:tracking-normal', isOpen ? 'text-ink' : 'text-ink/55')}>{title}</span>
                </button>
                <div className="grid transition-[grid-template-rows] duration-500 ease-expo" style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}>
                  <div className="overflow-hidden">
                    <div className="pb-4 ps-10">
                      <p className="max-w-[52ch] text-[14.5px] font-medium leading-[1.55] text-ink/70 rtl:leading-[1.8]">{note}</p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {chips.map((chip) => <li key={chip} className="rounded-full bg-white px-3 py-1 text-[12.5px] font-medium ring-1 ring-ink/10">{chip}</li>)}
                      </ul>
                      <div className="relative mt-5 aspect-[16/9] overflow-hidden rounded-[20px] ring-1 ring-ink/10 lg:hidden">
                        <img src={images[i]} alt={c.variety[i === 3 ? 1 : i].alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top" />
                      </div>
                    </div>
                  </div>
                </div>
                {isOpen && (
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] overflow-hidden bg-ink/10">
                    <span key={auto.cycle} onAnimationEnd={auto.next} className="absolute inset-0 origin-left bg-electric rtl:origin-right" style={{ animation: `medar-fill ${VARIETY_MS}ms linear forwards`, animationPlayState: auto.running ? 'running' : 'paused' }} />
                  </span>
                )}
              </div>
            )
          })}
        </div>
        <div className="relative hidden overflow-hidden rounded-[28px] ring-1 ring-ink/10 lg:block lg:h-full">
          {v.exp.map(([title], i) => (
            <img key={title} src={images[i]} alt={c.variety[i === 3 ? 1 : i].alt} loading="lazy" className={cn('absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700', i === open ? 'opacity-100' : 'opacity-0')} />
          ))}
          <span dir="ltr" className="mono-label absolute bottom-5 start-5 rounded-full bg-ink/85 px-4 py-2 font-medium text-white backdrop-blur-sm">{pad(open + 1)} · {v.exp[open][0]}</span>
        </div>
      </div>
    </CaseReveal>
  )
}


/* Hero browser tabs (medar-v2 flag, 2026-12-31): Ashrqat's idea —
   the six sectors as browser tabs on top of the hero frame, from her
   reference screenshot (black browser bar, dots, MEDAR · Live MVP,
   soft sector background, dashboard inset). Clicking a sector swaps
   the dashboard image and the frame background to that sector's soft
   colour; the active tab merges into the panel with the small curved
   fillets, like a real browser tab. Hotel stays disabled/Soon. Sits
   below Overview at her direction; title/meta stay in the header.
   2026-12-31 follow-up at her direction: longer tabs (flex-1 with a
   148/160px floor, strip scrolls on mobile) and a smooth switch —
   dashboards stay mounted/preloaded and crossfade with a slight
   scale settle, frame colour and tab/fillets ease over 700ms;
   reduced motion switches instantly. */
function HeroBrowserTabs({ c, lang, reducedMotion }: { c: (typeof CONTENT)['en'] | (typeof CONTENT)['ar']; lang: 'en' | 'ar'; reducedMotion: boolean }) {
  const [active, setActive] = useState(0)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const sec = c.sectors[active]
  const soon = lang === 'ar' ? 'قريبًا' : 'Soon'
  const fade = reducedMotion ? '' : 'transition-colors duration-700 ease-out motion-reduce:transition-none'
  const select = (i: number, focus = false) => {
    if (c.sectors[i].disabled) return
    setActive(i)
    if (focus) tabRefs.current[i]?.focus()
  }
  const onKeyDown = (e: React.KeyboardEvent) => {
    const rtl = lang === 'ar'
    const nextKey = rtl ? 'ArrowLeft' : 'ArrowRight'
    const prevKey = rtl ? 'ArrowRight' : 'ArrowLeft'
    const enabled = c.sectors.map((s, i) => (s.disabled ? -1 : i)).filter((i) => i >= 0)
    const pos = enabled.indexOf(active)
    if (e.key === nextKey) { e.preventDefault(); select(enabled[(pos + 1) % enabled.length], true) }
    else if (e.key === prevKey) { e.preventDefault(); select(enabled[(pos - 1 + enabled.length) % enabled.length], true) }
    else if (e.key === 'Home') { e.preventDefault(); select(enabled[0], true) }
    else if (e.key === 'End') { e.preventDefault(); select(enabled[enabled.length - 1], true) }
  }
  return (
    <div className="overflow-hidden rounded-[28px] bg-ink ring-1 ring-ink/15">
      <div className="flex items-center gap-2 px-4 pt-3.5" dir="ltr">
        <span className="size-2.5 rounded-full bg-lime" /><span className="size-2.5 rounded-full bg-electric" /><span className="size-2.5 rounded-full bg-white/40" />
        <span className="mono-label ms-3 font-medium text-white/60">MEDAR · Live MVP</span>
      </div>
      <div
        role="tablist"
        aria-label={lang === 'ar' ? 'قطاعات MEDAR' : 'MEDAR sectors'}
        onKeyDown={onKeyDown}
        /* --tab-bg is the active sector's soft colour, inherited by the
           tab fillets. It transitions with the same 700ms ease as the
           panel so the fillet/panel seam never shows mid-switch.
           gap-3 (12px) is exactly the fillet width: with the old 4px
           gap the fillet painted over the neighbouring tab and left a
           black step where that tab's bottom edge resumed. */
        style={{ ['--tab-bg' as string]: sec.soft }}
        className={cn(
          'mt-3 flex items-end gap-3 overflow-x-auto px-4 [scrollbar-width:none] md:px-5 [&::-webkit-scrollbar]:hidden',
          reducedMotion ? '' : '[transition:--tab-bg_700ms_ease-out] motion-reduce:transition-none',
        )}
      >
        {c.sectors.map((s, i) => (
          <button
            key={s.id}
            ref={(el) => { tabRefs.current[i] = el }}
            type="button"
            role="tab"
            id={`medar-hero-tab-${s.id}`}
            aria-selected={active === i}
            aria-controls="medar-hero-panel"
            aria-disabled={s.disabled || undefined}
            disabled={s.disabled}
            tabIndex={active === i ? 0 : -1}
            onClick={() => select(i)}
            style={active === i ? { backgroundColor: s.soft } : undefined}
            className={cn(
              /* Keyboard focus = electric bar along the top edge only.
                 A full inset ring drew a straight bottom line across
                 the fillets, breaking the tab/panel merge (her
                 screenshot, 2026-12-31). focus-visible keeps it off
                 mouse/touch entirely. */
              'relative flex min-w-[148px] flex-1 shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-t-[14px] px-5 py-3 text-[14px] font-medium outline-none focus-visible:shadow-[inset_0_3px_0_0_#4f10fd] md:min-w-[160px] md:px-6',
              /* Fillet curve, same 12px shape as before. Hard gradient
                 stop (12px -> 12px): the old 11px -> 12px ramp
                 interpolated from transparent black, drawing a grey
                 fringe around the curve (her screenshot, 2026-12-31).
                 No opacity fade either — a half-faded pastel fillet
                 over the black bar reads grey mid-switch; the colour
                 itself transitions via --tab-bg instead. */
              "before:pointer-events-none before:absolute before:bottom-0 before:-left-3 before:size-3 before:bg-[radial-gradient(circle_at_top_left,transparent_12px,var(--tab-bg)_12px)] before:opacity-0 before:content-[''] after:pointer-events-none after:absolute after:bottom-0 after:-right-3 after:size-3 after:bg-[radial-gradient(circle_at_top_right,transparent_12px,var(--tab-bg)_12px)] after:opacity-0 after:content-['']",
              fade,
              active === i
                ? 'z-10 text-ink before:opacity-100 after:opacity-100'
                : 'bg-white/[0.08] text-white/60 hover:bg-white/[0.14] hover:text-white',
              s.disabled && 'cursor-not-allowed opacity-50 hover:bg-white/[0.08] hover:text-white/60',
            )}
          >
            <img src={SECTOR_ICONS[s.id]} alt="" aria-hidden="true" className="size-5 shrink-0 rounded-[6px] object-cover" />
            {s.name}
            {s.disabled && (
              <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-white/70">{soon}</span>
            )}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id="medar-hero-panel"
        aria-labelledby={`medar-hero-tab-${sec.id}`}
        className={cn('p-3 md:p-6', fade)}
        style={{ backgroundColor: sec.soft }}
      >
        {/* All sector dashboards stay mounted (preloaded) and crossfade,
            so switching never flashes empty or jumps in height. */}
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[20px]">
          {c.sectors.map((s, i) => s.image && (
            <img
              key={s.id}
              src={s.image}
              alt={active === i ? s.alt : ''}
              aria-hidden={active === i ? undefined : true}
              loading="eager"
              decoding="async"
              className={cn(
                'absolute inset-0 h-full w-full object-cover object-top',
                reducedMotion ? '' : 'transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none',
                active === i ? 'z-10 scale-100 opacity-100' : 'pointer-events-none scale-[1.02] opacity-0',
              )}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

/* Problem quote cards (medar-v2 flag, 2026-12-31): reference style —
   cream card, coloured dot + Problem label, pain quote with strong /
   muted words, generic role at the bottom. No fake people or
   testimonials: sector icon instead of an avatar, role labels only. */
function SectorQuoteCards({ c, items, lang, label, cardBg }: { c: (typeof CONTENT)['en'] | (typeof CONTENT)['ar']; items: readonly (readonly [string, string, string, readonly (readonly [string, number])[]])[]; lang: 'en' | 'ar'; label: string; cardBg?: string }) {
  return (
    <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(([sectorId, sectorName, role, quote], i) => {
        const sec = c.sectors.find((s) => s.id === sectorId)
        return (
          <CaseReveal key={sectorId} delay={i * 0.08} y={24} className={cn('flex min-h-[300px] flex-col rounded-[24px] p-7 sm:min-h-[340px] lg:min-h-[420px]', cardBg ?? (sectorId === 'hotel' ? 'bg-[#fbfaf6]' : 'bg-[#faf7ef]'))}>
            <p className="flex items-center gap-2.5 text-[15px] font-medium text-ink">
              <span aria-hidden="true" className="size-3 shrink-0 rounded-full" style={{ backgroundColor: sec?.accent ?? '#4f10fd' }} />
              {label}
              {sectorId === 'hotel' && (
                <span className="ms-auto rounded-full bg-[#f7ecd9] px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#b45309]">{lang === 'ar' ? 'قريبًا' : 'Soon'}</span>
              )}
            </p>
            <blockquote className="mt-auto pt-12 lg:pt-20 text-[clamp(1.35rem,1.8vw,1.65rem)] font-medium leading-[1.4] tracking-[-0.01em] rtl:leading-[1.8] rtl:tracking-normal">
              <span aria-hidden="true" className="text-ink/40">“</span>
              {quote.map(([text, strong], j) => (
                <span key={j} className={strong ? 'text-ink' : 'text-ink/40'}>{text}</span>
              ))}
              <span aria-hidden="true" className="text-ink/40">”</span>
            </blockquote>
            <div className="mt-10 flex items-center gap-3">
              <img src={SECTOR_ICONS[sectorId]} alt="" aria-hidden="true" className="size-11 shrink-0 rounded-full object-cover" />
              <div className="min-w-0">
                <p className="truncate text-[15px] font-semibold leading-[1.3] text-ink">{role}</p>
                <p className="truncate text-[13px] font-medium leading-[1.4] text-ink/50">{sectorName}</p>
              </div>
            </div>
          </CaseReveal>
        )
      })}
    </div>
  )
}

export function ProblemQuoteCards({ c, v, lang }: { c: (typeof CONTENT)['en'] | (typeof CONTENT)['ar']; v: (typeof V2)['en'] | (typeof V2)['ar']; lang: 'en' | 'ar' }) {
  return <SectorQuoteCards c={c} items={v.problemQuotes} lang={lang} label={lang === 'ar' ? 'المشكلة' : 'Problem'} />
}

/* Solution cards (medar-v2 flag, 2026-12-31): same cream quote-card
   style as Problem, one answer card per sector mirroring its problem
   card. Hotel answers in the same voice with its Soon badge — the
   workspace itself is not built yet. */
export function SolutionQuoteCards({ c, v, lang }: { c: (typeof CONTENT)['en'] | (typeof CONTENT)['ar']; v: (typeof V2)['en'] | (typeof V2)['ar']; lang: 'en' | 'ar' }) {
  return <SectorQuoteCards c={c} items={v.solutionCards} lang={lang} label={lang === 'ar' ? 'الحل' : 'Solution'} cardBg="bg-[#fdfbf3]" />
}

/* Problem expanding cards (medar-v2 flag, 2026-12-30): implemented
   from Ashrqat's Figma frame 12:7 — expanded card 720×560 in the
   design, sector image full-bleed across the top 72% fading into
   #fbfbfb, number top-start, bare sector icon (56px, rounded 16)
   beside a 30px title + 16px line at the bottom, 16px padding.
   No borders/rings anywhere (her direction 2026-12-30, closed
   pills included). Closed cards: light gray slim pills, number at
   the top, vertical sector name + bare sector icon at the bottom.
   Hover (fine pointers) or click/tap/keyboard focus expands.
   Sector images are the existing real mockups until Ashrqat sends
   per-sector images; Hotel has no screen yet, so its gold gradient
   fills the image area + Soon badge. Mobile: vertical accordion.
   Reduced motion: instant switch, no transitions. */
function ProblemExpanding({ c, v, lang, reducedMotion }: { c: (typeof CONTENT)['en'] | (typeof CONTENT)['ar']; v: (typeof V2)['en'] | (typeof V2)['ar']; lang: 'en' | 'ar'; reducedMotion: boolean }) {
  const [active, setActive] = useState(0)
  const soon = lang === 'ar' ? 'قريبًا' : 'Soon'
  const transition = reducedMotion ? '' : 'transition-[flex-grow,flex-basis] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none'
  const fade = reducedMotion ? '' : 'transition-all duration-500 motion-reduce:transition-none'
  return (
    <CaseReveal y={28} className="mt-10">
      <div className="flex flex-col gap-3 lg:h-[560px] lg:flex-row" role="tablist" aria-label={lang === 'ar' ? 'قطاعات MEDAR' : 'MEDAR sectors'}>
        {c.sectors.map((sec, i) => {
          const open = active === i
          return (
            <button
              key={sec.id}
              type="button"
              role="tab"
              aria-selected={open}
              aria-label={`${sec.name} — ${v.problemShort[i]}`}
              aria-disabled={sec.disabled || undefined}
              tabIndex={sec.disabled ? -1 : undefined}
              onClick={() => { if (!sec.disabled) setActive(i) }}
              onMouseEnter={() => { if (!sec.disabled && window.matchMedia('(hover: hover) and (pointer: fine)').matches) setActive(i) }}
              onFocus={() => { if (!sec.disabled) setActive(i) }}
              style={{ flexGrow: open ? 7 : 1, flexBasis: 0 }}
              className={cn(
                'group relative min-w-0 overflow-hidden rounded-[28px] bg-electric text-start outline-none focus-visible:ring-2 focus-visible:ring-electric focus-visible:ring-offset-2',
                transition,
                open ? 'min-h-[560px] lg:min-h-0' : 'min-h-[76px] lg:min-h-0',
                sec.disabled && 'cursor-not-allowed',
              )}
            >
              {/* Closed pill: sector image under a dark purple overlay,
                  number at the top, vertical name at the bottom. */}
              <span aria-hidden="true" className={cn('absolute inset-0 bg-[#ececf1]', fade, open ? 'pointer-events-none opacity-0' : 'opacity-100')}>
                <span dir="ltr" className="mono-label absolute inset-x-0 top-5 text-center font-bold text-ink/40 lg:top-6">{pad(i + 1)}</span>
                <span className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-4 lg:flex-col lg:items-center lg:gap-4 lg:p-3 lg:pb-6">
                  <img src={SECTOR_ICONS[sec.id]} alt="" className="size-12 shrink-0 rounded-[14px] object-cover lg:order-2 lg:size-14 lg:rounded-[16px]" />
                  <span className="truncate text-[15px] font-bold text-ink/50 lg:order-1 lg:overflow-visible lg:[writing-mode:vertical-rl] lg:rotate-180 lg:text-[17px] lg:tracking-[0.04em] rtl:lg:tracking-normal">{sec.name}</span>
                </span>
              </span>

              {/* Expanded — Figma 12:7 exactly: image full-bleed
                  across the top 72.32%, gradient fading to #fbfbfb
                  by 74.821%, 16px padding, bottom row gap-2 with
                  the 56px bare sector icon, 30px title, 16px
                  #666673 line (once), number 14px at top-start.
                  No border (removed at her direction). */}
              <span className={cn('absolute inset-0 z-10 flex flex-col justify-end overflow-hidden bg-[#fbfbfb] p-4 text-ink', fade, open ? 'translate-y-0 opacity-100 delay-100' : 'pointer-events-none translate-y-3 opacity-0')}>
                <span aria-hidden="true" className="absolute inset-0">
                  {sec.image ? (
                    <img src={sec.image} alt="" className="absolute start-0 top-0 h-[72.32%] w-full max-w-none object-cover object-top" />
                  ) : (
                    <span className="absolute start-0 top-0 block h-[72.32%] w-full" style={{ background: `linear-gradient(160deg, ${sec.soft}, #f7ead0 70%)` }} />
                  )}
                  <span className="absolute inset-0 bg-gradient-to-b from-transparent from-[8.214%] to-[#fbfbfb] to-[74.821%]" />
                </span>
                <span dir="ltr" className="absolute start-6 top-[30px] z-10 text-[14px] font-semibold text-[#212121]">{pad(i + 1)}</span>
                {sec.disabled && (
                  <span className="absolute end-4 top-[26px] z-10 rounded-full bg-ink px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">{soon}</span>
                )}
                <span className="relative z-10 flex w-full items-center gap-2">
                  <img src={SECTOR_ICONS[sec.id]} alt="" aria-hidden="true" className="size-[40px] shrink-0 rounded-[12px] object-cover sm:size-[48px] sm:rounded-[14px] lg:size-[56px] lg:rounded-[16px]" />
                  <span className="min-w-0 flex-1 py-2">
                    <span className="block text-[30px] font-bold leading-[1.1] tracking-[-0.02em] text-[#0d0a1a] rtl:tracking-normal">{sec.name}</span>
                    <span className="mt-2 block text-[16px] font-normal leading-[1.5] text-[#666673] rtl:leading-[1.9]">{v.problemShort[i]}</span>
                  </span>
                </span>
              </span>
            </button>
          )
        })}
      </div>
    </CaseReveal>
  )
}

/* Problem variant B (duplicate below original, 2026-12-30): tabs
   style from Ashrqat's reference — sector tabs on top (active
   purple), one big card below, text at the start, image at the
   end, workflow items along the bottom. Original kept above. */
function ProblemTabsVariant({ c, v, lang, reducedMotion }: { c: (typeof CONTENT)['en'] | (typeof CONTENT)['ar']; v: (typeof V2)['en'] | (typeof V2)['ar']; lang: 'en' | 'ar'; reducedMotion: boolean }) {
  const [active, setActive] = useState(0)
  const sec = c.sectors[active]
  const soon = lang === 'ar' ? 'قريبًا' : 'Soon'
  const workflow = v.problemShort[active].replace(/\s*—.*$/, '').replace(/\.$/, '').split(lang === 'ar' ? ' و' : ', ').map((s) => s.trim()).filter(Boolean)
  return (
    <CaseReveal y={28} className="mt-16 border-t border-ink/10 pt-10">
      <p className="mono-label font-medium uppercase tracking-[0.14em] text-electric">{lang === 'ar' ? 'نسخة ب — تابس' : 'Variant B — Tabs'}</p>
      {/* Curved dark active tab (2026-12-30 reference): folder-tab
          shape with concave bottom fillets, icon + white label. */}
      <div className="-mx-4 mt-6 flex items-end gap-1.5 overflow-x-auto px-4" role="tablist" aria-label={lang === 'ar' ? 'قطاعات MEDAR — نسخة التابس' : 'MEDAR sectors — tabs variant'}>
        {c.sectors.map((s, i) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={active === i}
            aria-disabled={s.disabled || undefined}
            disabled={s.disabled}
            onClick={() => { if (!s.disabled) setActive(i) }}
            style={active === i ? { backgroundColor: s.soft, ['--tab-bg' as string]: s.soft } : undefined}
            className={cn(
              'relative flex flex-1 items-center gap-2 whitespace-nowrap rounded-t-[18px] px-5 text-[15px] font-medium outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-electric',
              reducedMotion ? '' : 'transition-colors duration-500 motion-reduce:transition-none',
              active === i
                ? "z-10 justify-start py-3.5 ps-14 text-ink before:absolute before:bottom-0 before:-left-4 before:size-4 before:bg-[radial-gradient(circle_at_top_left,transparent_15px,var(--tab-bg)_16px)] before:content-[''] after:absolute after:bottom-0 after:-right-4 after:size-4 after:bg-[radial-gradient(circle_at_top_right,transparent_15px,var(--tab-bg)_16px)] after:content-['']"
                : 'justify-center bg-[#f1f1f3] py-3 text-ink/55 hover:text-ink',
              s.disabled && 'cursor-not-allowed opacity-50 hover:text-ink/55',
            )}
          >
            <img src={SECTOR_ICONS[s.id]} alt="" aria-hidden="true" className="size-5 shrink-0 rounded-[6px] object-cover" />
            {s.name}{s.disabled ? ` · ${soon}` : ''}
          </button>
        ))}
      </div>
      {/* Harmony pass (2026-12-30): panel colour unified with the
          Solution sector tabs (sector soft tint, one system), image
          shown whole in an inset container (object-contain, never
          cropped), workflow items top-aligned on one divider with
          equal columns and a fixed value height. */}
      <div
        className={cn('grid overflow-hidden rounded-b-[28px] lg:grid-cols-2', reducedMotion ? '' : 'transition-colors duration-500 motion-reduce:transition-none')}
        style={{ backgroundColor: sec.soft }}
      >
        <div className="flex min-h-[420px] flex-col p-8 lg:p-10">
          <img src={SECTOR_ICONS[sec.id]} alt="" aria-hidden="true" className="size-14 rounded-[16px] object-cover" />
          <h3 className="mt-8 text-[clamp(1.8rem,3vw,2.6rem)] font-[650] leading-[1.1] tracking-[-0.02em] rtl:tracking-normal">{sec.name}</h3>
          <p className="mt-4 max-w-[42ch] text-[15px] font-medium leading-[1.7] text-ink/65 rtl:leading-[1.9]">{sec.descriptor}</p>
          <div className="mt-auto grid grid-cols-3 gap-6 border-t border-ink/10 pt-6">
            {workflow.map((item) => (
              <div key={item} className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-[0.1em] text-ink/45">Workflow</p>
                <p className="mt-2 min-h-[3.25rem] text-[clamp(1rem,1.6vw,1.35rem)] font-[650] leading-[1.2] tracking-[-0.02em] rtl:tracking-normal">{item}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative flex items-center p-6 pt-0 sm:p-8 sm:pt-0 lg:p-10 lg:ps-0">
          <div className="relative w-full overflow-hidden rounded-[20px] bg-white shadow-[0_24px_48px_-24px_rgba(17,17,17,0.35)] ring-1 ring-ink/10">
            {sec.image ? (
              <img key={sec.id} src={sec.image} alt={sec.alt} loading="lazy" className="aspect-[16/10] w-full object-contain object-center" />
            ) : (
              <span className="block aspect-[16/10] w-full" style={{ background: `linear-gradient(160deg, ${sec.soft}, #f7ead0 70%)` }} />
            )}
            {sec.disabled && (
              <span className="absolute end-5 top-5 rounded-full bg-ink px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">{soon}</span>
            )}
          </div>
        </div>
      </div>
    </CaseReveal>
  )
}

/* Solution — Same System sector tabs copied exactly from the live
   page (2026-12-30, Ashrqat: copy live, remove the duplicate pill
   version added earlier). Same column tablist, continuous loader,
   image panel with glass descriptor/challenge/solution overlay and
   next-sector button; Hotel disabled/always closed. */
export function SameSystemSectorTabs({ c, lang }: { c: (typeof CONTENT)['en'] | (typeof CONTENT)['ar']; lang: 'en' | 'ar' }) {
  const [sector, setSector] = useState(0)
  const sectorAuto = useAutoAdvance(sector, c.sectors.length, (i) => !!c.sectors[i].disabled, setSector)
  const active = c.sectors[sector]
  const nextIdx = (() => {
    let i = sector
    do {
      i = (i + 1) % c.sectors.length
    } while (c.sectors[i].disabled)
    return i
  })()
  return (
    <div className="mt-16 border-t border-ink/10 pt-14">
      <style>{`@keyframes medar-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>
      <SectionHead eyebrow={lang === 'ar' ? 'قطاعًا بقطاع' : 'Sector by sector'} title={c.sectorsTitle} intro={c.sectorsIntro} />
        <CaseReveal delay={0.1} y={32} className="mt-12"><div ref={sectorAuto.ref} {...sectorAuto.pauseProps}>
          <div role="tablist" aria-label={c.sectorsEyebrow} className="scrollbar-none flex overflow-x-auto border-y border-ink/15">
            {c.sectors.map((s, i) => {
              const isActive = i === sector
              const isDone = i < sector
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  disabled={s.disabled}
                  onClick={() => sectorAuto.select(i)}
                  style={{ ['--tab-accent' as string]: s.accent }}
                  className={cn(
                    'group relative min-w-[168px] flex-1 px-4 pb-6 pt-5 text-start transition-colors duration-300 lg:min-w-0',
                    i > 0 && 'border-s border-ink/15',
                    s.disabled ? 'cursor-not-allowed opacity-45' : 'hover:bg-white hover:text-ink',
                    isActive && 'bg-white text-ink',
                    isDone && !isActive && 'text-ink/60',
                  )}
                >
                  <span
                    dir="ltr"
                    className={cn('mono-label block text-start font-medium', !isActive && 'text-ink/60 group-hover:text-[var(--tab-accent)]')}
                    style={isActive ? { color: s.accent } : undefined}
                  >
                    {pad(i + 1)}
                  </span>
                  <span
                    className={cn(
                      'mt-7 block text-[clamp(1rem,1.4vw,1.2rem)] font-medium tracking-[-0.01em] rtl:tracking-normal transition-transform duration-300',
                      (isActive || !s.disabled) && 'group-hover:translate-x-[3px] rtl:group-hover:-translate-x-[3px]',
                      isActive && 'translate-x-[3px] rtl:-translate-x-[3px]',
                    )}
                  >
                    {s.name}
                  </span>
                  <span className={cn('mt-1 block text-[12.5px] font-medium', isActive ? 'text-ink/65' : 'text-ink/60')}>{s.desc}</span>
                  {/* continuous loader segment */}
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] overflow-hidden bg-ink/10">
                    {isDone && (
                      <span className="absolute inset-0 origin-left bg-[#b9b7b0] transition-colors group-hover:bg-[var(--tab-accent)] rtl:origin-right" />
                    )}
                    {isActive && (
                      <span
                        key={sectorAuto.cycle}
                        onAnimationEnd={sectorAuto.next}
                        className="absolute inset-0 origin-left rtl:origin-right"
                        style={{
                          backgroundColor: s.accent,
                          animation: `medar-fill ${SECTOR_MS}ms linear forwards`,
                          animationPlayState: sectorAuto.running ? 'running' : 'paused',
                        }}
                      />
                    )}
                    {!isDone && !isActive && !s.disabled && (
                      <span className="absolute inset-0 bg-[var(--tab-accent)] opacity-0 transition-opacity group-hover:opacity-55" />
                    )}
                  </span>
                </button>
              )
            })}
          </div>

          <div key={active.id} className="relative mt-8 overflow-hidden rounded-[28px] ring-1 ring-ink/10">
            <div className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[16/8]">
              {active.image ? (
                <img src={active.image} alt={active.alt} className="absolute inset-0 h-full w-full object-cover" />
              ) : (
                <div className="absolute inset-0 flex items-start justify-center pt-16" style={{ backgroundColor: active.soft }}>
                  <span className="mono-label rounded-full bg-white/80 px-4 py-2 font-medium text-ink/60">{c.placeholder}</span>
                </div>
              )}
              <div className="absolute inset-x-4 bottom-4 grid gap-5 rounded-[24px] border border-white/15 bg-[linear-gradient(135deg,rgba(14,14,20,0.88),rgba(14,14,20,0.76))] p-6 text-white backdrop-blur-xl md:inset-x-8 md:bottom-8 md:grid-cols-[minmax(220px,0.85fr)_1fr_1fr] md:gap-12 md:p-8">
                <p className="text-[clamp(1.15rem,1.8vw,1.5rem)] font-medium leading-[1.25] rtl:leading-[1.6]">{active.descriptor}</p>
                <div>
                  <p className="mono-label font-medium text-lime">{c.challengeLabel}</p>
                  <p className="mt-2.5 text-[14.5px] font-medium leading-[1.55] text-white/85 rtl:leading-[1.85]">{active.challenge}</p>
                </div>
                <div>
                  <p className="mono-label font-medium text-lime">{c.solutionLabel}</p>
                  <p className="mt-2.5 text-[14.5px] font-medium leading-[1.55] text-white/85 rtl:leading-[1.85]">
                    <strong className="font-medium text-white">{active.solutionLead}</strong> {active.solution}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => sectorAuto.select(nextIdx)}
            className="group mt-6 inline-flex items-center gap-3 text-[15px] font-medium text-ink/70 transition-colors hover:text-ink"
          >
            {c.nextSector}
            <span className="font-medium text-ink">{c.sectors[nextIdx].name}</span>
            <Arrow className="transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          </button>
        </div></CaseReveal>
    </div>
  )
}

/* Parked internal page (?draft=medar-problem-parked, 2026-12-31):
   both Problem variants (expanding cards + Variant B tabs with its
   curved fillets) preserved exactly as they were in medar-v2.
   Hidden: not in nav, sitemap, or any normal visitor path; link
   shared with Ashrqat only. Not worked on this phase. */
function MedarProblemParked({ c, lang, reducedMotion }: { c: (typeof CONTENT)['en'] | (typeof CONTENT)['ar']; lang: 'en' | 'ar'; reducedMotion: boolean }) {
  const v = V2[lang]
  return (
    <div className="bg-paper font-medium text-ink">
      <V2Section id="medar-problem-parked" head={v.s[1]} white>
        <CaseReveal className="mt-10 grid gap-6 border-t border-ink/10 pt-8 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <p className="mono-label font-medium uppercase tracking-[0.14em] text-electric">{v.problemStatement[0]}</p>
            <h3 className="mt-3 max-w-[18ch] text-[clamp(1.7rem,3vw,2.6rem)] font-[650] leading-[1.12] tracking-[-0.02em] rtl:tracking-normal">{v.problemStatement[1]}</h3>
          </div>
          <div className="space-y-4 text-[15px] font-medium leading-[1.7] text-ink/70 rtl:leading-[1.9]">
            <p>{v.problemStatement[2]}</p>
            <p className="text-ink">{v.problemStatement[3]}</p>
          </div>
        </CaseReveal>
        <ProblemExpanding c={c} v={v} lang={lang} reducedMotion={reducedMotion} />
        <ProblemTabsVariant c={c} v={v} lang={lang} reducedMotion={reducedMotion} />
      </V2Section>
    </div>
  )
}

function MedarV2({ c, lang, dir, reducedMotion, onNavigate }: { c: (typeof CONTENT)['en'] | (typeof CONTENT)['ar']; lang: 'en' | 'ar'; dir: string; reducedMotion: boolean; onNavigate: (id: ProjectId) => void }) {
  const v = V2[lang]
  const { t } = useLang()
  return (
    <div className="bg-paper font-medium text-ink">
      {/* 01 Hero — restored 2026-12-30 to the live shape Ashrqat
          screenshotted: eyebrow, huge MEDAR. with purple dot, lead on
          the right, five-column meta row with dividers. */}
      <header className="mx-auto max-w-[1440px] px-6 pb-4 pt-12 md:px-14 md:pt-20 lg:px-20">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(300px,0.75fr)] lg:gap-24">
          <div>
            <Eyebrow>{c.aboutEyebrow}</Eyebrow>
            <h2 id="case-title" dir="ltr" className="mt-6 text-start text-[clamp(3.9rem,8.6vw,8rem)] font-[850] uppercase leading-[0.86] tracking-[-0.03em] rtl:tracking-normal">
              MEDAR<span className="text-electric">.</span>
            </h2>
          </div>
          <div>
            <p className="text-[clamp(1.2rem,1.9vw,1.7rem)] font-medium leading-[1.2] tracking-[-0.015em] rtl:tracking-normal rtl:leading-[1.6]">{c.aboutLead}</p>
          </div>
        </div>
        <dl className="mt-14 grid grid-cols-2 border-t border-ink/15 md:mt-[72px] lg:grid-cols-[1fr_1.05fr_1.05fr_1.55fr_0.75fr]">
          {c.meta.map(([label, value], i) => (
            <div
              key={label}
              className={cn(
                'border-ink/15 px-[18px] py-5',
                i > 0 && 'border-s',
                i === 0 && 'ps-0',
                i === 4 && 'col-span-2 border-s-0 border-t ps-0 lg:col-span-1 lg:border-s lg:border-t-0 lg:ps-[18px]',
                i === 2 && 'border-s-0 ps-0 lg:border-s lg:ps-[18px]',
              )}
            >
              <dt className="mono-label font-medium text-ink/55">{label}</dt>
              <dd className="mt-3 flex items-center gap-2.5 text-[clamp(1rem,1.25vw,1.125rem)] font-medium leading-[1.35]">
                {i === 4 && <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-[#58b51f]" />}
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </header>

      {/* 01 Overview — text first, stats below it (2026-12-30:
          Ashrqat crossed out the "What it is" label and arrowed the
          stats block down under the two-column text, EN/AR). */}
      <V2Section id="medar-v2-overview" head={v.s[0]} noDivider compactTop>
        <CaseReveal className="mt-10">
          <div className="grid gap-8 md:grid-cols-2 md:gap-16 lg:gap-24">
            <p className="text-[clamp(1.05rem,1.35vw,1.2rem)] font-medium leading-[1.55] rtl:leading-[1.9]">{c.what1}</p>
            <p className="text-[clamp(1.05rem,1.35vw,1.2rem)] font-medium leading-[1.55] text-ink/60 rtl:leading-[1.9]">{c.what2}</p>
          </div>
        </CaseReveal>
        <div className="mt-12 grid gap-px overflow-hidden rounded-[28px] bg-ink/15 ring-1 ring-ink/15 sm:grid-cols-2 md:mt-14 lg:grid-cols-4">
          {v.stats.map(([metric, label], i) => (
            <CaseReveal key={label} delay={i * 0.1} y={28} className="bg-paper p-6">
              <p dir="ltr" className="text-start text-[clamp(2.6rem,4vw,3.8rem)] font-[700] leading-none tracking-[-0.03em] rtl:tracking-normal text-electric">{metric}</p>
              <p className="mt-4 text-[15px] font-medium leading-[1.55] text-ink/70 rtl:leading-[1.85]">{label}</p>
            </CaseReveal>
          ))}
        </div>
      </V2Section>

      {/* Hero frame with sector browser tabs — below Overview at
          Ashrqat's direction (2026-12-31). */}
      <div className="mx-auto max-w-[1440px] px-6 pb-[clamp(72px,9vw,120px)] md:px-14 lg:px-20">
        <CaseReveal y={36}>
          <HeroBrowserTabs c={c} lang={lang} reducedMotion={reducedMotion} />
        </CaseReveal>
      </div>

      {/* Project nav appears only after Overview + hero (Ashrqat,
          2026-12-31), then sticks; scrolling back above the hero
          takes it away again. */}
      <SectionNav delayed items={SHOW_V2_SYSTEM ? v.nav : v.nav.filter(([id]) => id !== 'medar-v2-system')} />

      {/* 02 Problem — statement + the six sector quote cards
          (restored 2026-12-31 at Ashrqat's direction: she never
          asked for the Problem cards to leave). */}
      <V2Section id="medar-v2-problem" head={v.s[1]} white hideHead>
        <CaseReveal className="grid items-end gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(240px,0.5fr)] lg:gap-10">
          <div>
            <Eyebrow>{v.s[1][0]}</Eyebrow>
            <h3 className="mt-5 max-w-[24ch] text-[clamp(1.7rem,3vw,2.6rem)] font-[650] leading-[1.12] tracking-[-0.02em] rtl:tracking-normal">{v.problemStatement[1]}</h3>
          </div>
          <p className="max-w-[42ch] text-[14px] font-medium leading-[1.55] text-ink/60 rtl:leading-[1.8]">{v.problemIntro}</p>
        </CaseReveal>
        <ProblemQuoteCards c={c} v={v} lang={lang} />
        {/* Parked 2026-12-31 at Ashrqat's direction: the expanding
            cards + Variant B tabs moved to the hidden internal
            ?draft=medar-problem-parked page, not worked on this phase. */}
      </V2Section>

      {/* 03 Product thinking — responsibilities + architecture */}
      <V2Section id="medar-v2-thinking" head={v.s[2]}>
        <RespColumns items={c.responsibilities} compact />
      
        <IADiagram c={c} lang={lang} />
      </V2Section>

      {/* 04 Challenge + Decision merged (restructure 2026-12-31):
          where consistency stops — the four challenge cards, then
          the decision alternatives in a white panel so the
          rejected cards keep their contrast. */}
      <V2Section id="medar-v2-challenge" head={v.s[3]} noDivider>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {v.challengeItems.map(([title, text], i) => {
            const labels = lang === 'ar' ? ['سير العمل', 'الأدوار', 'القواعد', 'التوازن'] : ['Workflow', 'Roles', 'Rules', 'Balance']
            const icons = [
              <svg key="w" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-7"><circle cx="5" cy="6" r="2.2" /><circle cx="19" cy="12" r="2.2" /><circle cx="5" cy="18" r="2.2" /><path d="M7.2 6h6a3.8 3.8 0 0 1 3.8 3.8M7.2 18h6a3.8 3.8 0 0 0 3.8-3.8" /></svg>,
              <svg key="r" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-7"><circle cx="9" cy="8" r="3.2" /><path d="M3.5 19.5c.8-3 2.9-4.5 5.5-4.5s4.7 1.5 5.5 4.5M16 5.4a3.2 3.2 0 0 1 0 5.9M17.8 15.3c1.5.6 2.5 1.9 2.9 4" /></svg>,
              <svg key="q" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-7"><rect x="5" y="4" width="14" height="17" rx="2" /><path d="m8.5 10 1.6 1.6 3-3.2M8.5 16.5h7" /></svg>,
              <svg key="b" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-7"><path d="M12 4v13M6 20h12M12 6H5m7 0h7M5 6l-2.4 5a3.4 3.4 0 0 0 4.8 0L5 6Zm14 0-2.4 5a3.4 3.4 0 0 0 4.8 0L19 6Z" /></svg>,
            ]
            const colors = ['#4f10fd', '#2a9d8f', '#ff8a3d', '#e94f7a']
            return (
              /* Icon sits where the coloured dot was (her direction,
                 2026-12-31): icon in the dot's colour on a white
                 circle beside the label, and the old bottom
                 icon+label row is gone so nothing repeats. Titles
                 align to the top on one line (her direction,
                 2026-12-31): no mt-auto pushing title+text to the
                 card bottom, so all four titles and body texts
                 start at the same point whatever their length.
                 Compact height (her direction, 2026-12-31): tighter
                 padding and icon-to-title gap, and a lower min-height
                 so the card hugs its content with no empty tail; the
                 grid stretch keeps all four the same height, and the
                 Arabic copy still fits without clipping. */
              <CaseReveal key={title} delay={i * 0.08} y={24} className="flex min-h-[240px] flex-col rounded-[24px] bg-[#fdfbf3] p-6 lg:min-h-[260px]">
                <p className="flex items-center gap-3 text-[15px] font-medium text-ink">
                  <span aria-hidden="true" className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white [&>svg]:size-6" style={{ color: colors[i] }}>{icons[i]}</span>
                  {labels[i]}
                </p>
                <div className="mt-6">
                  <h4 className="text-[clamp(1.15rem,1.5vw,1.4rem)] font-medium leading-[1.4] tracking-[-0.02em] rtl:leading-[1.8] rtl:tracking-normal xl:whitespace-nowrap">{title}</h4>
                  <p className="mt-3 text-[14px] font-medium leading-[1.6] text-ink/65 rtl:leading-[1.85]">{text}</p>
                </div>
              </CaseReveal>
            )
          })}
        </div>
        {/* LayeredDiagram removed from the flag 2026-12-31 at
            Ashrqat's direction («شيل دي خلاص وضحنا هم في
            الاركتشتر»): the shared foundation is now marked in
            the IA, so the diagram repeated it. Component stays
            in code, exported above, to restore on her word. */}
        <CaseReveal y={24} className="mt-14">
          <h4 className="text-[clamp(1.4rem,2.2vw,1.9rem)] font-[650] leading-[1.15] tracking-[-0.02em] rtl:tracking-normal">
            {lang === 'ar' ? 'قرار التصميم' : 'The design decision'}
          </h4>
        </CaseReveal>
        {/* No white panel behind the alternatives (Ashrqat,
            2026-12-31: «شيل الخلفية») — cards sit directly on the
            section background; rejected cards keep their paper
            colour with a slightly stronger ring so their edge
            still reads against the paper section. */}
        <div className="mt-6 [&>div]:mt-0">
          <DecisionAlternatives lang={lang} />
        </div>
      </V2Section>

      {/* 05 Solution — one title only (Ashrqat, 2026-12-31: «A unified
          ERP ecosystem.»; the statement block and its divider are
          gone, its explanation moved into the header intro).
          Restructure 2026-12-31: accordion only — the six solution
          cards and Same System tabs left the flag (sectors already
          appear in the hero tabs); SolutionQuoteCards and
          SameSystemSectorTabs stay in code, exported above. */}
      <V2Section id="medar-v2-solution" head={v.s[4]} oneLine>
        <CaseReveal y={24} className="mt-12">
          <h4 className="text-[clamp(1.4rem,2.2vw,1.9rem)] font-[650] leading-[1.15] tracking-[-0.02em] rtl:tracking-normal">
            {lang === 'ar' ? 'واجهات مضبوطة للعمل اليومي' : 'Interfaces tuned for daily work'}
          </h4>
        </CaseReveal>
        <div className="[&>*]:mt-6">
          <SolutionAccordion c={c} v={v} />
        </div>
      
      </V2Section>

      {/* 06 Shared patterns & master brand — temporarily hidden, see SHOW_V2_SYSTEM */}
      {SHOW_V2_SYSTEM && (
      <V2Section id="medar-v2-system" head={v.s[5]} white>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {v.patterns.map((p, i) => (
            <CaseReveal key={p} delay={(i % 4) * 0.07} y={24} className="rounded-[24px] bg-paper p-6 ring-1 ring-ink/10">
              <div aria-hidden="true" className="flex h-16 items-center gap-2">
                {i % 4 === 0 && <><span className="h-12 w-3 rounded-full bg-electric" /><span className="space-y-2"><span className="block h-2.5 w-24 rounded-full bg-ink/25" /><span className="block h-2.5 w-16 rounded-full bg-ink/15" /></span></>}
                {i % 4 === 1 && <span className="grid w-full grid-cols-3 gap-1.5">{Array.from({ length: 6 }).map((_, d) => <span key={d} className={cn('h-5 rounded-md', d < 3 ? 'bg-electric/80' : 'bg-ink/10')} />)}</span>}
                {i % 4 === 2 && <span className="w-full space-y-2"><span className="block h-9 rounded-xl bg-white ring-1 ring-ink/20" /><span className="block h-9 w-2/3 rounded-full bg-lime" /></span>}
                {i % 4 === 3 && <span className="flex gap-2"><span className="rounded-full bg-electric px-4 py-2 text-[11px] font-bold text-white">●</span><span className="rounded-full bg-white px-4 py-2 text-[11px] font-bold text-ink ring-1 ring-ink/20">●</span><span className="size-9 rounded-full bg-lime" /></span>}
              </div>
              <h4 className="mt-4 text-[1.1rem] font-bold">{p}</h4>
            </CaseReveal>
          ))}
        </div>
        <CaseReveal y={24} className="mt-3 rounded-[24px] bg-ink p-6 text-white">
          <p className="mono-label font-medium text-lime">{v.brandLabel}</p>
          <p className="mt-3 max-w-[72ch] text-[16px] font-medium leading-[1.6] text-white/85 rtl:leading-[1.9]">{v.brandText}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {c.sectors.map((sec) => <span key={sec.id} className="rounded-full px-4 py-2 text-[13px] font-bold text-ink" style={{ backgroundColor: sec.soft }}>{sec.name}</span>)}
          </div>
        </CaseReveal>
      </V2Section>
      )}

      {/* 07 Process — circular dial, 4 merged steps in v2 (live keeps 6) */}
      <section id="medar-v2-process" className="scroll-mt-32 border-t border-ink/10 bg-white">
        {reducedMotion ? (
          <>
          <div className="mx-auto max-w-[1440px] px-6 pt-[clamp(72px,9vw,120px)] md:px-14 lg:px-20">
            <SectionHead eyebrow={v.s[6][0]} title={v.s[6][1]} intro={v.s[6][2]} />
          </div>
          <div className="mx-auto max-w-[1440px] px-6 pb-[clamp(72px,9vw,120px)] md:px-14 lg:px-20">
            <ol className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
          {v.processSteps.map(([title, text], i) => (
            <CaseReveal as="li" key={title} delay={(i % 4) * 0.08} y={24} className="border-t border-ink/15 py-7">
              <span dir="ltr" className="mono-label font-medium text-electric">{pad(i + 1)}</span>
              <h4 className="mt-4 text-[1.35rem] font-bold">{title}</h4>
              <p className="mt-2 text-[15px] font-medium leading-[1.55] text-ink/65 rtl:leading-[1.85]">{text}</p>
            </CaseReveal>
          ))}
        </ol>
          </div>
          </>
        ) : (
          <ProcessDial c={c} dir={dir} minimal stepsOverride={v.processSteps} heading={[v.s[6][0], v.s[6][1].join(' '), v.s[6][2]]} />
        )}
        <div className="mx-auto max-w-[1440px] px-6 pb-[clamp(72px,9vw,120px)] md:px-14 lg:px-20">
          <CaseReveal y={20} className="mt-8 flex flex-wrap gap-2">
          {v.tools.map(([tool, role]) => (
            <span key={tool} className="rounded-full bg-ink px-4 py-2 text-[13px] font-semibold text-white"><span dir="ltr">{tool}</span><span className="text-white/60"> · {role}</span></span>
          ))}
        </CaseReveal>
        </div>
      </section>


      {/* Closing */}
      <section id="medar-v2-closing" className="scroll-mt-32 bg-ink py-[clamp(72px,9vw,120px)] text-white">
        <CaseReveal y={30} className="mx-auto max-w-[1440px] px-6 md:px-14 lg:px-20">
          {/* Closing mirrors the previous live current-status section
              (Ashrqat, 2026-12-31): she found the live section clearer
              as a whole than a prominent Closing label. */}
          <Eyebrow dark>{v.s[7][0]}</Eyebrow>
          <h3 className="mt-5 text-[clamp(2.2rem,5.4vw,5rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.03em] rtl:tracking-normal rtl:leading-[1.3]">
            {v.s[7][1].map((l) => <span key={l} className="block">{l}</span>)}
          </h3>
          <p className="mt-8 max-w-[60ch] text-[17px] font-medium leading-[1.6] text-white/75 rtl:leading-[1.9]">{v.s[7][2]}</p>
          <a
            href="mailto:ashrqat.m19@gmail.com?subject=MEDAR%20walkthrough"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-lime px-7 py-3.5 text-[15px] font-medium text-ink transition-transform hover:-translate-y-0.5"
          >
            {c.walkthrough}
            <Arrow direction="up-right" />
          </a>

          {/* Live projects as thumbnails (Ashrqat, 2026-12-31): the other
              open case studies — Karzoun and IDSC App — in Work order,
              real covers via ProjectVisual. MEDAR itself is excluded
              (this is its page) and coming-soon studies (NOTO, Climate
              Partners, EasyPrep) do not appear here. */}
          <p className="mono-label mt-14 font-medium text-white/60">{v.moreLabel}</p>
          <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-8 min-[560px]:grid-cols-2">
            {PROJECT_ORDER.filter((id) => id !== 'medar' && !isComingSoon(id)).map((id, i) => {
              const project = t.work.projects[id]
              const soon = isComingSoon(id)
              const thumb = (
                <>
                  <span className="relative block aspect-[4/3] overflow-hidden rounded-[20px] ring-1 ring-white/10">
                    <span className="absolute inset-0 transition-transform duration-[1400ms] ease-expo group-hover:scale-[1.045] motion-reduce:transition-none">
                      <ProjectVisual id={id} sectors={project.sectors} />
                    </span>
                    <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent opacity-0 transition-opacity duration-700 ease-expo group-hover:opacity-100" />
                    {soon && (
                      <span className="absolute right-3 top-3 z-10 rounded-full border border-white/25 bg-ink/45 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white backdrop-blur-md rtl:tracking-normal">
                        {t.work.comingSoon}
                      </span>
                    )}
                  </span>
                  <span className="mt-4 flex items-start justify-between gap-3">
                    <span>
                      <span className="block text-[20px] font-bold leading-tight">{project.cardName ?? project.name}</span>
                      <span className="mt-1.5 block text-[14px] font-medium leading-snug text-white/60">{project.category}</span>
                      <span className="mono-label mt-2 block text-white/55">{project.role}</span>
                    </span>
                    {!soon && <ArrowSwap className="mt-1 shrink-0 text-white/50 transition-colors group-hover:text-lime" />}
                  </span>
                </>
              )
              return (
                <li key={id}>
                  <CaseReveal delay={(i % 5) * 0.07} y={24}>
                    {soon ? (
                      <div aria-label={`${project.name} — ${t.work.comingSoon}`} className="group block cursor-default">
                        {thumb}
                      </div>
                    ) : (
                      <a
                        href={`/work/${id}`}
                        aria-label={`${project.name} — ${t.work.viewCase}`}
                        onClick={(e) => {
                          e.preventDefault()
                          onNavigate(id)
                        }}
                        className="group block rounded-[20px] focus-visible:outline-offset-[6px]"
                      >
                        {thumb}
                      </a>
                    )}
                  </CaseReveal>
                </li>
              )
            })}
          </ul>
        </CaseReveal>
      </section>
    </div>
  )
}


export default function MedarCaseStudy({
  onClose,
  onNavigate,
}: {
  onClose: () => void
  onNavigate: (id: ProjectId) => void
}) {
  const { lang, dir } = useLang()
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')
  // Dial is live for all visitors (2026-12-29); ?draft=process-dial
  // still works harmlessly. Reduced motion keeps the static grid.
  const processDial = !reducedMotion
  const keyDecisionDraft = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('draft') === 'key-decision'
  const draftParam = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('draft') : null
  // v2 went live 2026-12-31 (Ashrqat approved); previous live page
  // preserved internally at ?draft=medar-live-old.
  const medarLiveOld = draftParam === 'medar-live-old'
  const problemParked = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('draft') === 'medar-problem-parked'
  const c = CONTENT[lang]
  const [sector, setSector] = useState(0)
  const [variety, setVariety] = useState(0)
  const sectorAuto = useAutoAdvance(sector, c.sectors.length, (i) => !!c.sectors[i].disabled, setSector)
  const varietyAuto = useAutoAdvance(variety, c.variety.length, () => false, setVariety)
  const active = c.sectors[sector]
  const nextIdx = (() => {
    let i = sector
    do {
      i = (i + 1) % c.sectors.length
    } while (c.sectors[i].disabled)
    return i
  })()

  if (problemParked) return <MedarProblemParked c={c} lang={lang} reducedMotion={reducedMotion} />
  if (!medarLiveOld) return <MedarV2 c={c} lang={lang} dir={dir} reducedMotion={reducedMotion} onNavigate={onNavigate} />

  return (
    <div className="bg-paper font-medium text-ink">
      <style>{`@keyframes medar-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>

      {/* About the project */}
      <header id="medar-overview" className="mx-auto max-w-[1440px] scroll-mt-36 px-6 pb-4 pt-12 md:px-14 md:pt-20 lg:px-20">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(300px,0.75fr)] lg:gap-24">
          <div>
            <Eyebrow>{c.aboutEyebrow}</Eyebrow>
            <h2 id="case-title" dir="ltr" className="mt-6 text-start text-[clamp(3.9rem,8.6vw,8rem)] font-[850] uppercase leading-[0.86] tracking-[-0.03em] rtl:tracking-normal">
              MEDAR<span className="text-electric">.</span>
            </h2>
          </div>
          <div>
            <p className="text-[clamp(1.2rem,1.9vw,1.7rem)] font-medium leading-[1.2] tracking-[-0.015em] rtl:tracking-normal rtl:leading-[1.6]">{c.aboutLead}</p>
          </div>
        </div>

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
              <dd className="mt-3 flex items-center gap-2.5 text-[clamp(1rem,1.25vw,1.125rem)] font-medium leading-[1.35]">
                {i === 4 && <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-[#58b51f]" />}
                {value}
              </dd>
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

        {/* Responsibilities (2026-12-29): her end-to-end ownership, edited
            for accuracy — shared patterns, no tokens/DS claim, ongoing.
            Title in standard live section style; cards pastel bento
            (Teamway-style, no human photos — icons + abstract shapes). */}
        <div className="mt-14 border-t border-ink/15 pt-10 md:mt-16">
          <SectionHead eyebrow={c.respEyebrow} title={c.respLabel} intro={c.respIntro} />
          <RespColumns items={c.responsibilities} />
        </div>
      </header>

      <SectionNav items={c.nav} />

      {/* 01 — Story in 30 seconds */}
      <section id="medar-story" className="mx-2 mt-14 scroll-mt-32 rounded-[clamp(28px,4vw,48px)] bg-ink py-[clamp(72px,9vw,120px)] text-white md:mx-6">
        <div className="mx-auto max-w-[1440px] px-6 md:px-14 lg:px-20">
          <SectionHead eyebrow={c.storyEyebrow} title={c.storyTitle} intro={c.storyIntro} dark />
          <div className="mt-14 grid gap-4 lg:grid-cols-3">
            {c.story.map((card, i) => (
              <CaseReveal key={card.num} delay={i * 0.14} y={44}>
                <div
                  className={cn(
                    'flex min-h-[440px] flex-col rounded-[36px] p-8 transition-[transform,box-shadow] duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_24px_48px_-20px_rgba(0,0,0,0.55)] motion-reduce:transition-none lg:min-h-[540px]',
                    card.cls,
                  )}
                >
                <div className="flex items-start justify-between gap-4">
                  <span dir="ltr" className="text-[clamp(3.2rem,4.4vw,4.25rem)] font-[650] leading-[0.92] tracking-[-0.03em] rtl:tracking-normal">
                    <CountUp
                      from={0}
                      to={parseInt(card.metric, 10)}
                      suffix={card.metric.includes('+') ? '+' : ''}
                      duration={1.6}
                      delay={i * 0.14}
                    />
                  </span>
                  <span className={cn('mono-label mt-2 shrink-0 rounded-full px-3.5 py-2 font-medium', card.badgeCls)}>{card.badge}</span>
                </div>
                <div className="mt-auto pt-16">
                  <p dir="ltr" className={cn('mono-label text-start font-medium', card.numCls)}>
                    {card.num}
                  </p>
                  <h4 className="mt-3.5 flex min-h-[2.1em] items-end text-[clamp(1.2rem,1.7vw,1.55rem)] font-bold uppercase leading-[1.06] tracking-[-0.02em] rtl:tracking-normal rtl:leading-[1.4]">
                    {card.title}
                  </h4>
                  <p className={cn('mt-3.5 text-[15px] font-medium leading-[1.55] rtl:leading-[1.85]', card.textCls)}>{card.text}</p>
                </div>
                </div>
              </CaseReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 02 — Sector by sector */}
      <section id="medar-sectors" className="mx-auto max-w-[1440px] scroll-mt-36 px-6 py-[clamp(72px,9vw,120px)] md:px-14 lg:px-20">
        <SectionHead eyebrow={c.sectorsEyebrow} title={c.sectorsTitle} intro={c.sectorsIntro} />
        <CaseReveal delay={0.1} y={32} className="mt-12"><div ref={sectorAuto.ref} {...sectorAuto.pauseProps}>
          <div role="tablist" aria-label={c.sectorsEyebrow} className="scrollbar-none flex overflow-x-auto border-y border-ink/15">
            {c.sectors.map((s, i) => {
              const isActive = i === sector
              const isDone = i < sector
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  disabled={s.disabled}
                  onClick={() => sectorAuto.select(i)}
                  style={{ ['--tab-accent' as string]: s.accent }}
                  className={cn(
                    'group relative min-w-[168px] flex-1 px-4 pb-6 pt-5 text-start transition-colors duration-300 lg:min-w-0',
                    i > 0 && 'border-s border-ink/15',
                    s.disabled ? 'cursor-not-allowed opacity-45' : 'hover:bg-white hover:text-ink',
                    isActive && 'bg-white text-ink',
                    isDone && !isActive && 'text-ink/60',
                  )}
                >
                  <span
                    dir="ltr"
                    className={cn('mono-label block text-start font-medium', !isActive && 'text-ink/60 group-hover:text-[var(--tab-accent)]')}
                    style={isActive ? { color: s.accent } : undefined}
                  >
                    {pad(i + 1)}
                  </span>
                  <span
                    className={cn(
                      'mt-7 block text-[clamp(1rem,1.4vw,1.2rem)] font-medium tracking-[-0.01em] rtl:tracking-normal transition-transform duration-300',
                      (isActive || !s.disabled) && 'group-hover:translate-x-[3px] rtl:group-hover:-translate-x-[3px]',
                      isActive && 'translate-x-[3px] rtl:-translate-x-[3px]',
                    )}
                  >
                    {s.name}
                  </span>
                  <span className={cn('mt-1 block text-[12.5px] font-medium', isActive ? 'text-ink/65' : 'text-ink/60')}>{s.desc}</span>
                  {/* continuous loader segment */}
                  <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] overflow-hidden bg-ink/10">
                    {isDone && (
                      <span className="absolute inset-0 origin-left bg-[#b9b7b0] transition-colors group-hover:bg-[var(--tab-accent)] rtl:origin-right" />
                    )}
                    {isActive && (
                      <span
                        key={sectorAuto.cycle}
                        onAnimationEnd={sectorAuto.next}
                        className="absolute inset-0 origin-left rtl:origin-right"
                        style={{
                          backgroundColor: s.accent,
                          animation: `medar-fill ${SECTOR_MS}ms linear forwards`,
                          animationPlayState: sectorAuto.running ? 'running' : 'paused',
                        }}
                      />
                    )}
                    {!isDone && !isActive && !s.disabled && (
                      <span className="absolute inset-0 bg-[var(--tab-accent)] opacity-0 transition-opacity group-hover:opacity-55" />
                    )}
                  </span>
                </button>
              )
            })}
          </div>

          <div key={active.id} className="relative mt-8 overflow-hidden rounded-[28px] ring-1 ring-ink/10">
            <div className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[16/8]">
              {active.image ? (
                <img src={active.image} alt={active.alt} className="absolute inset-0 h-full w-full object-cover" />
              ) : (
                <div className="absolute inset-0 flex items-start justify-center pt-16" style={{ backgroundColor: active.soft }}>
                  <span className="mono-label rounded-full bg-white/80 px-4 py-2 font-medium text-ink/60">{c.placeholder}</span>
                </div>
              )}
              <div className="absolute inset-x-4 bottom-4 grid gap-5 rounded-[24px] border border-white/15 bg-[linear-gradient(135deg,rgba(14,14,20,0.88),rgba(14,14,20,0.76))] p-6 text-white backdrop-blur-xl md:inset-x-8 md:bottom-8 md:grid-cols-[minmax(220px,0.85fr)_1fr_1fr] md:gap-12 md:p-8">
                <p className="text-[clamp(1.15rem,1.8vw,1.5rem)] font-medium leading-[1.25] rtl:leading-[1.6]">{active.descriptor}</p>
                <div>
                  <p className="mono-label font-medium text-lime">{c.challengeLabel}</p>
                  <p className="mt-2.5 text-[14.5px] font-medium leading-[1.55] text-white/85 rtl:leading-[1.85]">{active.challenge}</p>
                </div>
                <div>
                  <p className="mono-label font-medium text-lime">{c.solutionLabel}</p>
                  <p className="mt-2.5 text-[14.5px] font-medium leading-[1.55] text-white/85 rtl:leading-[1.85]">
                    <strong className="font-medium text-white">{active.solutionLead}</strong> {active.solution}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => sectorAuto.select(nextIdx)}
            className="group mt-6 inline-flex items-center gap-3 text-[15px] font-medium text-ink/70 transition-colors hover:text-ink"
          >
            {c.nextSector}
            <span className="font-medium text-ink">{c.sectors[nextIdx].name}</span>
            <Arrow className="transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          </button>
        </div></CaseReveal>
      </section>

      {/* 02b — Key decision: shared vs sector-specific (2026-12-29) */}
      <section id="medar-decision" className="scroll-mt-36 border-t border-ink/10">
        <div className="mx-auto max-w-[1440px] px-6 py-[clamp(72px,9vw,120px)] md:px-14 lg:px-20">
          <SectionHead eyebrow={c.decisionEyebrow} title={c.decisionTitle} intro={c.decisionIntro} />
          {keyDecisionDraft ? <KeyDecisionDraft c={c} /> : (<>
          <div className="mt-10 grid gap-3 lg:grid-cols-2">
            <CaseReveal y={28} className="rounded-[28px] bg-ink p-8 text-white lg:p-10">
              <p className="mono-label font-medium text-lime">{c.sharedLabel}</p>
              <ul className="mt-6 space-y-4">
                {c.shared.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] font-medium leading-[1.55] text-white/85 rtl:leading-[1.85]">
                    <span aria-hidden="true" className="mt-[9px] size-[7px] shrink-0 rotate-45 bg-lime" />
                    {item}
                  </li>
                ))}
              </ul>
            </CaseReveal>
            <CaseReveal delay={0.12} y={28} className="rounded-[28px] bg-white p-8 ring-1 ring-ink/10 lg:p-10">
              <p className="mono-label font-medium text-electric">{c.changesLabel}</p>
              <ul className="mt-6 space-y-4">
                {c.changes.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] font-medium leading-[1.55] text-ink/75 rtl:leading-[1.85]">
                    <span aria-hidden="true" className="mt-[9px] size-[7px] shrink-0 rotate-45 bg-electric" />
                    {item}
                  </li>
                ))}
              </ul>
            </CaseReveal>
          </div>
          <CaseReveal y={22}>
            <p className="mt-10 max-w-[72ch] text-[clamp(1.05rem,1.5vw,1.3rem)] font-medium leading-[1.5] rtl:leading-[1.85]">{c.decisionResult}</p>
          </CaseReveal>
          </>)}
        </div>
      </section>

      {/* 03 — Screen variety */}
      <section id="medar-screens" className="scroll-mt-32 border-t border-ink/10 bg-white py-[clamp(72px,9vw,120px)]">
        <div className="mx-auto max-w-[1440px] px-6 md:px-14 lg:px-20">
          <SectionHead eyebrow={c.varietyEyebrow} title={c.varietyTitle} intro={c.varietyIntro} />
          <CaseReveal delay={0.1} y={32}><div ref={varietyAuto.ref} {...varietyAuto.pauseProps} className="mt-10 grid gap-10 lg:grid-cols-[minmax(340px,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <div>
              {c.variety.map((v, i) => {
                const open = i === variety
                return (
                  <div key={v.title} className={cn('relative border-t border-ink/15', i === c.variety.length - 1 && 'border-b')}>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => varietyAuto.select(i)}
                      className="flex w-full items-center gap-4 py-3.5 text-start"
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
                      <span className={cn('text-[clamp(1.1rem,1.8vw,1.45rem)] font-medium tracking-[-0.015em] rtl:tracking-normal', open ? 'text-ink' : 'text-ink/55')}>
                        {v.title}
                      </span>
                    </button>
                    <div
                      className="grid transition-[grid-template-rows] duration-500 ease-expo"
                      style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
                    >
                      <div className="overflow-hidden">
                        <div className="pb-4 ps-10">
                          <p className="max-w-[52ch] text-[14.5px] font-medium leading-[1.55] text-ink/70 rtl:leading-[1.8]">{v.text}</p>
                          <ul className="mt-3 flex flex-wrap gap-2">
                            {v.chips.map((chip) => (
                              <li key={chip} className="rounded-full bg-paper px-3 py-1 text-[12.5px] font-medium ring-1 ring-ink/10">
                                {chip}
                              </li>
                            ))}
                          </ul>
                          {/* mobile image inside accordion */}
                          <div className="relative mt-5 aspect-[16/10] overflow-hidden rounded-[20px] ring-1 ring-ink/10 lg:hidden">
                            <img src={v.image} alt={v.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                          </div>
                        </div>
                      </div>
                    </div>
                    {open && (
                      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] overflow-hidden bg-ink/10">
                        <span
                          key={varietyAuto.cycle}
                          onAnimationEnd={varietyAuto.next}
                          className="absolute inset-0 origin-left bg-electric rtl:origin-right"
                          style={{
                            animation: `medar-fill ${VARIETY_MS}ms linear forwards`,
                            animationPlayState: varietyAuto.running ? 'running' : 'paused',
                          }}
                        />
                      </span>
                    )}
                  </div>
                )
              })}
            </div>
            <div className="relative hidden aspect-[16/11] self-start overflow-hidden rounded-[28px] ring-1 ring-ink/10 lg:block">
              {c.variety.map((v, i) => (
                <img
                  key={v.title}
                  src={v.image}
                  alt={v.alt}
                  loading="lazy"
                  className={cn(
                    'absolute inset-0 h-full w-full object-cover transition-opacity duration-700',
                    i === variety ? 'opacity-100' : 'opacity-0',
                  )}
                />
              ))}
              <span dir="ltr" className="mono-label absolute bottom-5 start-5 rounded-full bg-ink/85 px-4 py-2 font-medium text-white backdrop-blur-sm">
                {pad(variety + 1)} · {c.variety[variety].title}
              </span>
            </div>
          </div></CaseReveal>
        </div>
      </section>

      {/* 04 — System underneath */}
      <section id="medar-system" className="mx-auto max-w-[1440px] scroll-mt-36 px-6 py-[clamp(72px,9vw,120px)] md:px-14 lg:px-20">
        <SectionHead eyebrow={c.systemEyebrow} title={c.systemTitle} intro={c.systemIntro} />
        <div className="mt-10 grid gap-px overflow-hidden rounded-[28px] bg-ink/15 ring-1 ring-ink/15 lg:grid-cols-3">
          {c.stats.map(([metric, text], i) => (
            <CaseReveal key={metric} delay={i * 0.12} y={28} className="bg-paper p-6">
              <p dir="ltr" className="text-start text-[clamp(2.6rem,4vw,3.8rem)] font-[650] leading-none tracking-[-0.03em] rtl:tracking-normal text-electric">
                {metric}
              </p>
              <p className="mt-5 text-[15px] font-medium leading-[1.55] text-ink/70 rtl:leading-[1.85]">{text}</p>
            </CaseReveal>
          ))}
        </div>
      </section>

      {/* 05 — Process (scroll-turned dial, live; static grid if reduced motion) */}
      {processDial ? (
        <section id="medar-process" className="scroll-mt-[130px] border-t border-ink/10 bg-white md:scroll-mt-[138px]">
          <ProcessDial c={c} dir={dir} />
        </section>
      ) : (
        <section id="medar-process" className="scroll-mt-32 border-t border-ink/10 bg-white py-[clamp(72px,9vw,120px)]">
          <div className="mx-auto max-w-[1440px] px-6 md:px-14 lg:px-20">
            <SectionHead eyebrow={c.processEyebrow} title={c.processTitle} intro={c.processIntro} />
            <ol className="mt-14 grid gap-x-10 gap-y-0 sm:grid-cols-2 lg:grid-cols-3">
              {c.steps.map(([title, text], i) => (
                <CaseReveal as="li" key={title} delay={(i % 3) * 0.1} y={24} className="border-t border-ink/15 py-7">
                  <span dir="ltr" className="mono-label font-medium text-electric">
                    {pad(i + 1)}
                  </span>
                  <h4 className="mt-4 text-[1.35rem] font-medium tracking-[-0.02em] rtl:tracking-normal">{title}</h4>
                  <p className="mt-2 text-[15px] font-medium leading-[1.55] text-ink/65 rtl:leading-[1.85]">{text}</p>
                </CaseReveal>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* 06 — Current status + navigation */}
      <section id="medar-status" className="scroll-mt-32 bg-ink py-[clamp(72px,9vw,120px)] text-white">
        <CaseReveal y={30} className="mx-auto max-w-[1440px] px-6 md:px-14 lg:px-20">
          <Eyebrow dark>{c.statusEyebrow}</Eyebrow>
          <h3 className="mt-5 text-[clamp(2.2rem,5.4vw,5rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.03em] rtl:tracking-normal rtl:leading-[1.3]">
            {c.statusTitle.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </h3>
          <p className="mt-8 max-w-[60ch] text-[17px] font-medium leading-[1.6] text-white/75 rtl:leading-[1.9]">{c.statusBody}</p>
          <a
            href="mailto:ashrqat.m19@gmail.com?subject=MEDAR%20walkthrough"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-lime px-7 py-3.5 text-[15px] font-medium text-ink transition-transform hover:-translate-y-0.5"
          >
            {c.walkthrough}
            <Arrow direction="up-right" />
          </a>

          <nav aria-label="Case study navigation" className="mt-20 grid gap-4 border-t border-white/15 pt-10 sm:grid-cols-3">
            <button
              type="button"
              onClick={() => onNavigate('vlt')}
              className="group flex flex-col items-start rounded-[24px] border border-white/15 p-6 text-start transition-colors hover:border-lime"
            >
              <span className="mono-label font-medium text-white/50">{c.prevLabel}</span>
              <span className="mt-3 inline-flex items-center gap-3 text-2xl font-bold tracking-[-0.02em] rtl:tracking-normal group-hover:text-lime">
                <Arrow className="rotate-180 rtl:rotate-0" />
                VLT Brand
              </span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex flex-col items-center justify-center rounded-[24px] bg-white/10 p-6 text-center transition-colors hover:bg-white hover:text-ink"
            >
              <span className="mono-label font-medium">{c.backLabel}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('karzoun')}
              className="group flex flex-col items-end rounded-[24px] border border-white/15 p-6 text-end transition-colors hover:border-lime"
            >
              <span className="mono-label font-medium text-white/50">{c.nextLabel}</span>
              <span className="mt-3 inline-flex items-center gap-3 text-2xl font-bold tracking-[-0.02em] rtl:tracking-normal group-hover:text-lime">
                Karzoun
                <ArrowSwap />
              </span>
            </button>
          </nav>
        </CaseReveal>
      </section>
    </div>
  )
}
