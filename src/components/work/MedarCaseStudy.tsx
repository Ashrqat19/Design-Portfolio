import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useLang } from '@/i18n/useLang'
import type { ProjectId } from '@/content/types'
import { cn, pad } from '@/lib/cn'
import Arrow from '@/components/ui/Arrow'
import ArrowSwap from '@/components/ui/ArrowSwap'
import CaseReveal from './CaseReveal'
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

/* Problem-card hover tint follows each sector icon colour (light tint). */
const SECTOR_HOVER: Record<string, string> = {
  food: 'hover:bg-[#dcf5d8]',
  retail: 'hover:bg-[#d8ecfb]',
  education: 'hover:bg-[#e7defc]',
  pharmacy: 'hover:bg-[#d2f2e4]',
  hospital: 'hover:bg-[#f3e0e6]',
  hotel: 'hover:bg-[#f7ead0]',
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
function RespColumns({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(([title, text], i) => {
        const displayTitle = title
        const body = text
        const lines = body.replace(/\.$/, '').split(/, |، | \+ /).filter(Boolean)
        return (
          <CaseReveal as="li" key={title} delay={(i % 4) * 0.08} y={26} className="group flex min-h-[320px] flex-col border-s border-ink/20 ps-6 lg:min-h-[360px]">
            <span dir="ltr" className="mono-label font-medium text-electric">{String(i + 1).padStart(2, '0')}</span>
            <h4 dir="ltr" className="mt-10 text-start text-[clamp(1.5rem,2vw,1.9rem)] font-medium leading-[1.12] tracking-[-0.02em] transition-colors duration-500 group-hover:text-electric motion-reduce:transition-none">{displayTitle}</h4>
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
}: {
  eyebrow: string
  title: string | readonly string[]
  intro: string
  dark?: boolean
}) {
  const lines = Array.isArray(title) ? title : [title]
  return (
    <CaseReveal y={26}>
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
                  <span className="text-[1.35rem] font-extrabold uppercase tracking-[-0.01em]" style={{ color: sec.accent }}>{sec.name}</span>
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
function SectionNav({ items }: { items: readonly (readonly [string, string])[] }) {
  const jump = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  return (
    <nav
      aria-label="MEDAR sections"
      className="sticky top-[68px] z-20 mt-14 border-y border-ink/10 bg-paper/90 backdrop-blur-md md:top-[76px]"
    >
      <div className="scrollbar-none mx-auto flex max-w-[1440px] gap-1 overflow-x-auto px-6 py-2.5 md:px-14 lg:px-20">
        {items.map(([id, label]) => (
          <button
            key={id}
            type="button"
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

function ProcessDial({ c, dir, heading, minimal }: { c: (typeof CONTENT)['en'] | (typeof CONTENT)['ar']; dir: string; heading?: readonly [string, string, string]; minimal?: boolean }) {
  const outerRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  const steps = c.steps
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
  const turn = progress * (steps.length - 1) * 60 * (dir === 'rtl' ? 1 : -1)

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
    <div ref={outerRef} className="relative h-[340svh]">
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
              <h3 className="mt-4 text-[clamp(2.2rem,4.6vw,4rem)] font-extrabold uppercase leading-[0.96] tracking-[-0.03em] rtl:leading-[1.25] lg:mt-6">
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
                  <h4 className="mt-2 text-[clamp(1.5rem,3vw,2.4rem)] font-extrabold uppercase leading-[1.02] tracking-[-0.02em] rtl:leading-[1.35] lg:mt-3">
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
                const activeTick = dir === 'rtl' ? (36 - active * 6) % 36 : active * 6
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
                          : i % 6 === 0
                            ? 'h-4 w-px bg-ink/50'
                            : 'h-2 w-px bg-ink/25',
                      )}
                    />
                  </span>
                )
              })}
              <span className="absolute left-1/2 top-0 z-10 size-3 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-electric" />
              {steps.map(([title], i) => {
                const angle = i * 60 + turn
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
                    className="absolute inset-0 flex items-center justify-center text-[clamp(2.4rem,5vw,4.75rem)] font-[800] leading-none tracking-[-0.04em] transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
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



/** FLAG DRAFT (?draft=process-zigzag, 2026-12-30): Process as alternating
 *  zigzag cards connected by dashed arrows (Ashrqat's reference), vertical
 *  step-number pill instead of invented durations, existing 6-step copy,
 *  purple/lime identity. Dial live + medar-v2 unchanged. */
function ProcessZigzag({ c }: { c: (typeof CONTENT)['en'] | (typeof CONTENT)['ar'] }) {
  const tints = ['bg-[#f0eaff]', 'bg-[#eef7d8]', 'bg-[#f0eaff]', 'bg-white ring-1 ring-ink/10', 'bg-[#eef7d8]', 'bg-[#f0eaff]']
  return (
    <div className="mx-auto max-w-[1440px] px-6 md:px-14 lg:px-20">
      <SectionHead eyebrow={c.processEyebrow} title={c.processTitle} intro={c.processIntro} />
      <ol className="relative mx-auto mt-16 max-w-[980px]">
        {c.steps.map(([title, text], i) => (
          <li key={title}>
            <CaseReveal y={28} className={cn('flex', i % 2 === 1 && 'md:justify-end')}>
              <article className={cn('flex w-full gap-5 rounded-[28px] p-6 sm:p-8 md:w-[56%]', tints[i])}>
                <span
                  dir="ltr"
                  aria-hidden="true"
                  className={cn(
                    'flex shrink-0 items-center justify-center rounded-full px-2.5 py-5 text-[11px] font-bold uppercase tracking-[0.18em] text-white [writing-mode:vertical-rl]',
                    i % 2 === 0 ? 'bg-electric' : 'bg-ink',
                  )}
                >
                  Step {pad(i + 1)}
                </span>
                <div className="py-1">
                  <h4 className="text-[clamp(1.35rem,2.4vw,1.9rem)] font-medium tracking-[-0.015em]">
                    <span dir="ltr" className="text-electric">{i + 1}</span> {title}
                  </h4>
                  <p className="mt-8 max-w-[42ch] text-[15px] font-medium leading-[1.6] text-ink/65 rtl:leading-[1.9] sm:mt-12">{text}</p>
                </div>
              </article>
            </CaseReveal>
            {i < c.steps.length - 1 && (
              <svg
                aria-hidden="true"
                viewBox="0 0 100 64"
                preserveAspectRatio="none"
                className="mx-auto hidden h-16 w-[72%] text-ink/35 rtl:-scale-x-100 md:block"
                fill="none"
              >
                <path
                  d={i % 2 === 0 ? 'M8 2 H92 V56' : 'M92 2 H8 V56'}
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                  vectorEffect="non-scaling-stroke"
                />
                <path
                  d={i % 2 === 0 ? 'M88 50 L92 58 L96 50' : 'M4 50 L8 58 L12 50'}
                  stroke="currentColor"
                  strokeWidth="1.2"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            )}
            {i < c.steps.length - 1 && (
              <div aria-hidden="true" className="mx-auto h-10 w-px border-s border-dashed border-ink/35 md:hidden" />
            )}
          </li>
        ))}
      </ol>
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
      ['medar-v2-decision', 'Decision'],
      ['medar-v2-solution', 'Solution'],
      ['medar-v2-system', 'System'],
      ['medar-v2-process', 'Process'],
      ['medar-v2-outcome', 'Outcome'],
    ],
    heroTitle: ['Building one ERP', 'ecosystem for', 'six industries.'],
    heroSub: 'From business requirements to product architecture, UX strategy, and a live multi-industry ERP experience.',
    meta: [['Role', 'UI/UX Designer, Product Builder, Design Engineer'], ['Timeline', 'Nov 2026 — Present'], ['Product', 'Multi-industry ERP'], ['Scope', 'End-to-end product development'], ['Platform', 'Web application'], ['Status', 'Live MVP · five workspaces designed, hotel next']],
    s: [
      ['Overview', ['One system.', 'Six industries.'], 'MEDAR is a multi-industry ERP ecosystem — Food, Retail, Education, Pharmacy, Hospital, and Hotel next — built on 20+ shared operational modules. I owned the journey from concept to a live MVP: strategy, architecture, UX, interface, master brand, and AI-assisted building.'],
      ['The problem', ['Six industries.', 'Different business rules.'], 'Different workflows, roles and rules — one system, without forcing identical experiences.'],
      ['Product thinking', ['Thinking beyond', 'individual screens.'], 'Before any screen: understanding business requirements, mapping industry workflows, defining the product architecture, structuring modules, and identifying what is shared versus what must stay unique.'],
      ['The challenge', ['Consistency', 'vs. flexibility.'], 'How can one ERP foundation support six different industries without forcing them into identical experiences? Too much consistency breaks real workflows; too much flexibility rebuilds the same system six times. The work was finding where each one stops.'],
      ['The design decision', ['One foundation.', 'Different experiences.'], 'A unified foundation and reusable interface patterns underneath; industry-specific modules, distinct sector identities, and consistent interaction patterns on top.'],
      ['The solution', ['A unified', 'ERP ecosystem.'], 'Real MEDAR screens.'],
      ['Shared patterns & master brand', ['Built once.', 'Used everywhere.'], 'Reusable interface patterns — navigation, tables, forms, states, RTL rules — and one master brand adapted per sector, keep six industries coherent without forcing them to look identical.'],
      ['The process', ['From concept', 'to product.'], 'Six steps, repeated sector by sector. AI accelerated the building; design thinking stayed in charge.'],
      ['Outcome', ['From an idea', 'to a live product.'], 'Delivered a live MVP with a scalable product foundation designed to support multiple industries and future product expansion — ready for validation and market adoption stages, with no claim of actual users yet.'],
      ['Outcome — Closing', ['Still building.', 'Still evolving.'], 'MEDAR is the intersection of product strategy, complex UX architecture, shared patterns, master brand, Arabic RTL, and AI-assisted product development.'],
    ],
    problemShort: ['Recipes, production, kitchen orders.', 'POS, stock, daily sales.', 'Students, fees, schedules.', 'Batches, expiry, dispensing.', 'Patients, appointments, departments.', 'Reservations, rooms, housekeeping — next.'],
    stats: [['06', 'Industry directions'], ['20+', 'Shared operational modules'], ['01', 'Unified product foundation'], ['Live', 'MVP — five workspaces designed, hotel next']],
    arch: [['Industry experiences', 'Food · Retail · Education · Pharmacy · Hospital · Hotel next'], ['Industry-specific workflows', 'Recipes & production · POS · Students & fees · Batches & expiry · Patients & appointments · Reservations & rooms'], ['Shared modules', 'HR · CRM · Finance · POS · Inventory · Projects · Fleet · 20+ in total'], ['Core foundation', 'Navigation shell · Shared patterns · Arabic RTL / English LTR · Roles & permissions']],
    flow: ['Shared foundation', 'Reusable interface patterns', 'Industry-specific experiences'],
    challengeItems: [['Different workflows', 'Recipes and production are not POS; students and fees are not patients and appointments. The steps, order, and urgency change per sector.'], ['Different roles', 'Cashier, pharmacist, teacher, doctor — each role needs its own density, permissions, and safe actions.'], ['Different requirements', 'Batches and expiry, reservations and rooms: business rules, statuses, and approvals change per sector.'], ['Consistency has a limit', 'Shared where it helps teams learn once, different where the work demands it — never identical by force.']],
    challengeFlowsLabel: 'Two flows, one foundation',
    challengeFlowsNote: 'Different steps on top — the same shared modules (inventory, finance, roles) underneath.',
    challengeFlows: [['food', 'Food', ['Order', 'Kitchen', 'Inventory', 'Invoice'], 'A recipe deducts stock as the order is prepared.'], ['hospital', 'Hospital', ['Appointment', 'Patient record', 'Doctor visit', 'Billing'], 'A visit builds on the patient history, then bills.']],
    exp: [['Main Dashboard', 'Status before detail: what needs attention now reads first.'], ['Operational Interfaces', 'Tables and forms tuned for daily density and safe actions.'], ['Data & Analytics', 'Performance summaries managers can act on.'], ['Management & Administration', 'Navigation and IA that stay in the same place everywhere.']],
    patterns: ['Navigation shell', 'Data tables', 'Forms & inputs', 'Buttons & actions', 'Status & states', 'KPI cards', 'Detail views', 'RTL / LTR rules'],
    rtl: ['RTL layout structure', 'Arabic typography', 'Navigation direction', 'Mirrored patterns where appropriate', 'Bilingual consistency'],
    tools: [['ChatGPT', 'Research synthesis and UX writing'], ['Claude', 'Requirements analysis and reasoning'], ['Figma', 'Interface design and shared patterns'], ['AI development tools', 'Prototyping and implementation']],
    outcome: ['Six industry directions', '20+ shared operational modules', 'Five workspaces designed, hotel next', 'A functional live MVP — ready for validation'],
    brandLabel: 'Master brand',
    brandText: 'One master brand, adapted per sector.',
    nextLabel: 'Next case', backLabel: 'Back to work',
  },
  ar: {
    heroEyebrow: 'MEDAR',
    nav: [
      ['medar-v2-overview', 'نظرة عامة'],
      ['medar-v2-problem', 'المشكلة'],
      ['medar-v2-thinking', 'التفكير'],
      ['medar-v2-challenge', 'التحدي'],
      ['medar-v2-decision', 'القرار'],
      ['medar-v2-solution', 'الحل'],
      ['medar-v2-system', 'النظام'],
      ['medar-v2-process', 'العملية'],
      ['medar-v2-outcome', 'النتيجة'],
    ],
    heroTitle: ['بناء منظومة ERP', 'واحدة لستة', 'قطاعات.'],
    heroSub: 'من متطلبات الأعمال إلى معمارية المنتج واستراتيجية UX وتجربة ERP حية متعددة القطاعات.',
    meta: [['الدور', 'UI/UX Designer, Product Builder, Design Engineer'], ['المدة', 'Nov 2026 — حتى الآن'], ['المنتج', 'ERP متعدد القطاعات'], ['النطاق', 'تطوير منتج من أوله لآخره'], ['المنصة', 'تطبيق ويب'], ['الحالة', 'Live MVP · خمس مساحات مصممة، والفندق تاليًا']],
    s: [
      ['نظرة عامة', ['نظام واحد.', 'ستة قطاعات.'], 'MEDAR منظومة ERP متعددة القطاعات — أغذية وتجزئة وتعليم وصيدليات ومستشفيات، والفندق تاليًا — مبنية على أكثر من 20 module تشغيلية مشتركة. ملكت الرحلة من الفكرة إلى live MVP: استراتيجية ومعمارية وUX وواجهات وmaster brand وبناء بمساعدة AI.'],
      ['المشكلة', ['ستة قطاعات.', 'قواعد أعمال مختلفة.'], 'Workflows وأدوار وقواعد مختلفة — نظام واحد، من غير تجارب متطابقة بالإجبار.'],
      ['التفكير في المنتج', ['التفكير أبعد من', 'الشاشات الفردية.'], 'قبل أي شاشة: فهم متطلبات الأعمال، ورسم workflows كل قطاع، وتحديد معمارية المنتج، وهيكلة الـ modules، وتمييز المشترك مما يجب أن يبقى خاصًا.'],
      ['التحدي', ['الاتساق', 'مقابل المرونة.'], 'إزاي أساس ERP واحد يدعم ستة قطاعات مختلفة من غير ما يفرض عليها تجارب متطابقة؟ اتساق زيادة بيكسر workflows حقيقية، ومرونة زيادة بتبني نفس النظام ست مرات. الشغل كان تحديد كل واحد يقف فين.'],
      ['قرار التصميم', ['أساس واحد.', 'تجارب مختلفة.'], 'أساس موحد وأنماط واجهة قابلة لإعادة الاستخدام في الأسفل؛ وmodules خاصة بكل قطاع وهويات قطاعية مميزة وأنماط تفاعل متسقة في الأعلى.'],
      ['الحل', ['منظومة ERP', 'موحدة.'], 'شاشات MEDAR حقيقية.'],
      ['أنماط مشتركة وmaster brand', ['يُبنى مرة.', 'يُستخدم في كل مكان.'], 'أنماط واجهة قابلة لإعادة الاستخدام — تنقل وجداول ونماذج وحالات وقواعد RTL — وmaster brand واحد مكيَّف لكل قطاع، يبقيان ستة قطاعات متماسكة دون فرض تطابقها.'],
      ['العملية', ['من الفكرة', 'إلى منتج.'], 'ست خطوات تتكرر قطاعًا بقطاع. الـ AI سرّع البناء؛ والتفكير التصميمي بقى المسؤول.'],
      ['النتيجة', ['من فكرة', 'إلى منتج حي.'], 'تم تسليم live MVP بأساس منتج قابل للتوسع مصمم لدعم قطاعات متعددة وتوسع مستقبلي — جاهز لمراحل الـ validation والـ market adoption، دون ادعاء مستخدمين فعليين بعد.'],
      ['النتيجة — الختام', ['ما زال يُبنى.', 'ما زال يتطور.'], 'MEDAR تقاطع استراتيجية المنتج ومعمارية UX المعقدة والأنماط المشتركة والـ master brand والعربي RTL والتطوير بمساعدة AI.'],
    ],
    problemShort: ['وصفات وإنتاج وطلبات مطبخ.', 'POS ومخزون ومبيعات يومية.', 'طلاب ورسوم وجداول.', 'دفعات وصلاحية وصرف.', 'مرضى ومواعيد وأقسام.', 'حجوزات وغرف وhousekeeping — تاليًا.'],
    stats: [['06', 'اتجاهات قطاعية'], ['20+', 'module تشغيلية مشتركة'], ['01', 'أساس منتج موحد'], ['Live', 'MVP — خمس مساحات مصممة، والفندق تاليًا']],
    arch: [['تجارب القطاعات', 'Food · Retail · Education · Pharmacy · Hospital · Hotel تاليًا'], ['Workflows خاصة بالقطاع', 'وصفات وإنتاج · POS · طلاب ورسوم · دفعات وصلاحية · مرضى ومواعيد · حجوزات وغرف'], ['Modules مشتركة', 'HR · CRM · Finance · POS · Inventory · Projects · Fleet · أكثر من 20 إجمالًا'], ['الأساس', 'هيكل تنقل · أنماط مشتركة · Arabic RTL / English LTR · أدوار وصلاحيات']],
    flow: ['أساس مشترك', 'أنماط واجهة قابلة لإعادة الاستخدام', 'تجارب خاصة بالقطاع'],
    challengeItems: [['Workflows مختلفة', 'الوصفات والإنتاج ليست POS؛ والطلاب والرسوم ليست مرضى ومواعيد. الخطوات وترتيبها وإلحاحها يتغير لكل قطاع.'], ['أدوار مختلفة', 'كاشير وصيدلي ومدرس وطبيب — كل دور يحتاج كثافته وصلاحياته وإجراءاته الآمنة.'], ['متطلبات مختلفة', 'دفعات وصلاحية، حجوزات وغرف: قواعد الأعمال والحالات والاعتمادات تتغير لكل قطاع.'], ['للاتساق حد', 'مشترك حيث يساعد الفرق تتعلم مرة واحدة، ومختلف حيث يطلب العمل — لا تطابق بالإجبار.']],
    challengeFlowsLabel: 'تدفقان، أساس واحد',
    challengeFlowsNote: 'خطوات مختلفة في الأعلى — ونفس الـ modules المشتركة (مخزون، مالية، أدوار) في الأسفل.',
    challengeFlows: [['food', 'Food', ['طلب', 'مطبخ', 'مخزون', 'فاتورة'], 'الوصفة تخصم من المخزون أثناء تحضير الطلب.'], ['hospital', 'Hospital', ['موعد', 'ملف المريض', 'زيارة الطبيب', 'فوترة'], 'الزيارة تبني على تاريخ المريض، ثم الفوترة.']],
    exp: [['Main Dashboard', 'الحالة قبل التفاصيل: ما يحتاج انتباهًا الآن يُقرأ أولًا.'], ['Operational Interfaces', 'جداول ونماذج مضبوطة لكثافة العمل اليومي وإجراءات آمنة.'], ['Data & Analytics', 'ملخصات أداء يمكن للمديرين التصرف بناءً عليها.'], ['Management & Administration', 'تنقل ومعمارية معلومات في المكان نفسه في كل مكان.']],
    patterns: ['هيكل التنقل', 'جداول البيانات', 'نماذج ومدخلات', 'أزرار وإجراءات', 'حالة وحالات', 'بطاقات KPI', 'عروض تفاصيل', 'قواعد RTL / LTR'],
    rtl: ['هيكل تخطيط RTL', 'طباعة عربية', 'اتجاه التنقل', 'أنماط معكوسة حيث يناسب', 'اتساق ثنائي اللغة'],
    tools: [['ChatGPT', 'تجميع البحث وكتابة UX'], ['Claude', 'تحليل المتطلبات والتفكير'], ['Figma', 'تصميم الواجهات والأنماط المشتركة'], ['AI development tools', 'النماذج الأولية والتنفيذ']],
    outcome: ['ستة اتجاهات قطاعية', 'أكثر من 20 module تشغيلية مشتركة', 'خمس مساحات مصممة، والفندق تاليًا', 'Live MVP يعمل — جاهز للـ validation'],
    brandLabel: 'Master brand',
    brandText: 'Master brand واحد، مكيَّف لكل قطاع.',
    nextLabel: 'الحالة التالية', backLabel: 'العودة للأعمال',
  },
} as const

function V2Section({ id, head, children, dark, white }: { id: string; head: readonly [string, readonly string[], string]; children: ReactNode; dark?: boolean; white?: boolean }) {
  return (
    <section id={id} className={cn(dark ? 'mx-2 scroll-mt-32 rounded-[clamp(28px,4vw,48px)] bg-ink text-white md:mx-6' : white ? 'scroll-mt-32 border-t border-ink/10 bg-white' : 'scroll-mt-36 border-t border-ink/10')}>
      <div className="mx-auto max-w-[1440px] px-6 py-[clamp(72px,9vw,120px)] md:px-14 lg:px-20">
        <SectionHead eyebrow={head[0]} title={head[1]} intro={head[2]} dark={dark} />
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
    rejected: 'مرفوض', chosen: 'القرار', why: 'ليه الاختيار ده كسب؟',
    whyText: 'الاتساق حيث يساعد الفرق على التعلم مرة واحدة، والاختلاف حيث يطلب العمل الحقيقي ذلك — من غير بناء ستة منتجات من الصفر.',
    shared: 'يبقى مشتركًا', sharedItems: ['هيكل التنقل والأنماط', 'Modules تشغيلية 20+', 'Arabic RTL / English LTR', 'Master brand واحد'],
    changes: 'يتغير لكل قطاع', changesItems: ['Workflow وقواعد الأعمال', 'الكثافة والأدوار', 'المصطلحات', 'لون وإيقاع المساحة'],
    options: [
      ['تجربة واحدة متطابقة للكل', 'نفس الشاشات والتدفقات لكل قطاع.', [['أسرع في البناء', true], ['تفرض workflows غريبة على كل قطاع', false], ['تكسر قواعد أعمال حقيقية', false]]],
      ['ستة منتجات منفصلة', 'كل قطاع يتبني لوحده من الصفر.', [['حرية كاملة لكل قطاع', true], ['تكرار HR والمالية والمخزون ست مرات', false], ['لا اتساق ولا تعلم مشترك', false]]],
      ['أساس واحد، تجارب مختلفة', 'أساس وأنـماط مشتركة، وworkflow وهوية لكل قطاع.', [['اتساق يتعلمه الفريق مرة', true], ['مرونة لقواعد كل قطاع', true], ['ينمو قطاعًا بقطاع', true]]],
    ],
  } : {
    rejected: 'Rejected', chosen: 'The decision', why: 'Why this one wins',
    whyText: 'Consistency where it lets teams learn once, difference where the real work demands it — without building six products from scratch.',
    shared: 'Stays shared', sharedItems: ['Navigation shell & patterns', '20+ operational modules', 'Arabic RTL / English LTR', 'One master brand'],
    changes: 'Changes per sector', changesItems: ['Workflow & business rules', 'Density & roles', 'Terminology', 'Workspace accent & rhythm'],
    options: [
      ['One identical experience for all', 'Same screens and flows for every sector.', [['Fastest to build', true], ['Forces foreign workflows on each sector', false], ['Breaks real business rules', false]]],
      ['Six separate products', 'Each sector built alone, from zero.', [['Total freedom per sector', true], ['HR, finance, inventory rebuilt six times', false], ['No consistency, no shared learning', false]]],
      ['One foundation, different experiences', 'Shared foundation and patterns; workflow and identity per sector.', [['Consistency teams learn once', true], ['Flexibility for each sector\u2019s rules', true], ['Grows sector by sector', true]]],
    ],
  }
  return (
    <div className="mt-12">
      <div className="grid gap-4 lg:grid-cols-3">
        {t.options.map(([title, desc, rows], i) => {
          const chosen = i === 2
          return (
            <CaseReveal key={title as string} delay={i * 0.1} y={28} className={cn('relative flex flex-col rounded-[28px] p-7 sm:p-8', chosen ? 'bg-electric text-white shadow-[0_32px_64px_-32px_rgba(79,16,253,0.65)] lg:-translate-y-3' : 'bg-paper text-ink ring-1 ring-ink/10')}>
              <span className={cn('self-start rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em]', chosen ? 'bg-lime text-ink' : 'bg-ink/8 text-ink/55')}>{chosen ? t.chosen : t.rejected}</span>
              <h4 className="mt-5 min-h-[3.4rem] text-[1.45rem] font-extrabold leading-[1.15] tracking-[-0.01em] rtl:leading-[1.4]">{title as string}</h4>
              <p className={cn('mt-2 text-[14.5px] font-medium leading-[1.55] rtl:leading-[1.85]', chosen ? 'text-white/85' : 'text-ink/65')}>{desc as string}</p>
              <ul className={cn('mt-6 space-y-3 border-t pt-5', chosen ? 'border-white/25' : 'border-ink/10')}>
                {(rows as [string, boolean][]).map(([row, good]) => (
                  <li key={row} className="flex items-start gap-3 text-[14.5px] font-medium leading-[1.5] rtl:leading-[1.8]">
                    <span aria-hidden="true" className={cn('mt-0.5 grid size-5 shrink-0 place-items-center rounded-full text-[11px] font-bold', good ? (chosen ? 'bg-lime text-ink' : 'bg-electric/10 text-electric') : 'bg-ink/8 text-ink/45')}>{good ? '✓' : '✕'}</span>
                    <span className={good ? '' : chosen ? '' : 'text-ink/55'}>{row}</span>
                  </li>
                ))}
              </ul>
            </CaseReveal>
          )
        })}
      </div>
      <CaseReveal y={24} className="mt-4 rounded-[28px] bg-ink p-7 text-white sm:p-8">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <h4 className="text-[1.25rem] font-extrabold uppercase">{t.why}</h4>
            <p className="mt-3 text-[15px] font-medium leading-[1.6] text-white/75 rtl:leading-[1.85]">{t.whyText}</p>
          </div>
          <div>
            <p className="mono-label font-medium text-lime">{t.shared}</p>
            <ul className="mt-3 space-y-2 text-[14.5px] font-medium text-white/85">{t.sharedItems.map((x) => <li key={x} className="flex gap-2.5"><span aria-hidden="true" className="mt-[9px] size-[6px] shrink-0 rotate-45 bg-lime" />{x}</li>)}</ul>
          </div>
          <div>
            <p className="mono-label font-medium text-white/55">{t.changes}</p>
            <ul className="mt-3 space-y-2 text-[14.5px] font-medium text-white/85">{t.changesItems.map((x) => <li key={x} className="flex gap-2.5"><span aria-hidden="true" className="mt-[9px] size-[6px] shrink-0 rotate-45 bg-electric ring-1 ring-white/40" />{x}</li>)}</ul>
          </div>
        </div>
      </CaseReveal>
    </div>
  )
}

/* Information Architecture diagram (2026-12-30, Ashrqat reference
   image-2b6d37d5): UX sitemap tree — Main dashboard root, purple
   filled module parents, outline children, connector lines.
   Sub-items are generic module areas, not feature claims. */
function IADiagram({ lang }: { lang: 'en' | 'ar' }) {
  const t = lang === 'ar' ? {
    label: 'Information Architecture',
    intro: 'نظّمت بنية المعلومات بحيث تبقى الـ modules المشتركة في مكان واحد معروف، وكل مساحة قطاع تبني فوقها — فالفريق يتعلم التنقل مرة واحدة ويلاقي كل حاجة من غير مجهود.',
    root: 'Main dashboard',
    modules: [
      ['HR', ['الموظفون', 'الحضور', 'الإجازات']],
      ['CRM', ['العملاء', 'Leads', 'المتابعات']],
      ['Finance', ['الفواتير', 'المدفوعات', 'التقارير']],
      ['POS', ['المبيعات', 'الإيصالات', 'الورديات']],
      ['Inventory', ['الأصناف', 'المخزون', 'المخازن']],
      ['Projects', ['المهام', 'الجداول الزمنية', 'الفرق']],
      ['Fleet', ['المركبات', 'السائقون', 'الرحلات']],
    ] as [string, string[]][],
    note: 'Modules مشتركة — 20+ تحت نفس البنية، وكل قطاع يضيف الـ workflow الخاص به فوقها.',
  } : {
    label: 'Information Architecture',
    intro: 'I structured the information architecture so the shared modules live in one known place and every sector workspace builds on top — teams learn the navigation once and find everything without effort.',
    root: 'Main dashboard',
    modules: [
      ['HR', ['Employees', 'Attendance', 'Leave']],
      ['CRM', ['Customers', 'Leads', 'Follow-ups']],
      ['Finance', ['Invoices', 'Payments', 'Reports']],
      ['POS', ['Sales', 'Receipts', 'Shifts']],
      ['Inventory', ['Items', 'Stock', 'Warehouses']],
      ['Projects', ['Tasks', 'Timelines', 'Teams']],
      ['Fleet', ['Vehicles', 'Drivers', 'Trips']],
    ] as [string, string[]][],
    note: '20+ shared modules under one structure — each sector adds its own workflow on top.',
  }
  return (
    <CaseReveal y={30} className="mt-16">
      <h4 dir="ltr" className="text-start text-[clamp(1.6rem,3vw,2.4rem)] font-[700] tracking-[-0.02em] text-ink">{t.label}</h4>
      <p className="mt-4 max-w-[72ch] text-[15px] font-medium leading-[1.65] text-ink/70 rtl:leading-[1.9]">{t.intro}</p>
      <div className="mt-10 overflow-x-auto pb-4 [-webkit-overflow-scrolling:touch]">
        <div className="min-w-[980px] px-2">
          {/* Root */}
          <div className="flex justify-center">
            <span dir="ltr" className="rounded-[14px] bg-electric px-6 py-3 text-[14px] font-bold text-white shadow-[0_16px_32px_-16px_rgba(79,16,253,0.7)]">{t.root}</span>
          </div>
          {/* Stem + bus */}
          <div aria-hidden="true" className="relative mx-auto h-10 w-full">
            <span className="absolute left-1/2 top-0 h-5 w-px -translate-x-1/2 bg-electric/50" />
            <span className="absolute left-[7.14%] right-[7.14%] top-5 h-px bg-electric/50" />
          </div>
          {/* Modules */}
          <div className="grid grid-cols-7 gap-3">
            {t.modules.map(([name, children]) => (
              <div key={name} className="flex flex-col items-stretch">
                <span aria-hidden="true" className="mx-auto -mt-5 h-5 w-px bg-electric/50" />
                <span dir="ltr" className="rounded-[14px] bg-electric px-2 py-3 text-center text-[13.5px] font-bold text-white">{name}</span>
                <span aria-hidden="true" className="mx-auto h-4 w-px bg-electric/40" />
                <ul className="flex flex-col gap-2">
                  {children.map((child) => (
                    <li key={child} className="rounded-[12px] bg-white px-2 py-2.5 text-center text-[12.5px] font-semibold text-ink/75 ring-1 ring-electric/45">{child}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-2 text-[13.5px] font-medium text-ink/55">{t.note}</p>
    </CaseReveal>
  )
}


/* Two flows as detailed UX tree (2026-12-30, Ashrqat: redraw with more
   detail, same IA diagram style): One foundation root -> Food and
   Hospital branches -> step parents in sector colour -> outline
   sub-steps. Generic workflow detail, not feature claims. */
function FlowsDiagram({ lang }: { lang: 'en' | 'ar' }) {
  const t = lang === 'ar' ? {
    root: 'One foundation',
    branches: [
      { id: 'food' as const, name: 'Food', color: '#147a3a', steps: [
        ['طلب', ['أصناف القائمة', 'طاولة / توصيل', 'حالة الطلب']],
        ['مطبخ', ['قائمة التحضير', 'الوصفة', 'جاهز للتقديم']],
        ['مخزون', ['خصم من المخزون', 'تنبيه نقص', 'الموردون']],
        ['فاتورة', ['الدفع', 'الإيصال', 'مبيعات اليوم']],
      ] as [string, string[]][] },
      { id: 'hospital' as const, name: 'Hospital', color: '#144a73', steps: [
        ['موعد', ['جدول الطبيب', 'الحجز', 'قائمة الانتظار']],
        ['ملف المريض', ['التاريخ المرضي', 'الملفات', 'الزيارات السابقة']],
        ['زيارة الطبيب', ['التشخيص', 'الروشتة', 'المتابعة']],
        ['فوترة', ['الخدمات', 'الدفع', 'الإيصال']],
      ] as [string, string[]][] },
    ],
  } : {
    root: 'One foundation',
    branches: [
      { id: 'food' as const, name: 'Food', color: '#147a3a', steps: [
        ['Order', ['Menu items', 'Table / delivery', 'Order status']],
        ['Kitchen', ['Preparation queue', 'Recipe', 'Ready to serve']],
        ['Inventory', ['Stock deduction', 'Low-stock alert', 'Suppliers']],
        ['Invoice', ['Payment', 'Receipt', 'Daily sales']],
      ] as [string, string[]][] },
      { id: 'hospital' as const, name: 'Hospital', color: '#144a73', steps: [
        ['Appointment', ['Doctor schedule', 'Booking', 'Waiting list']],
        ['Patient record', ['History', 'Files', 'Past visits']],
        ['Doctor visit', ['Diagnosis', 'Prescription', 'Follow-up']],
        ['Billing', ['Services', 'Payment', 'Receipt']],
      ] as [string, string[]][] },
    ],
  }
  return (
    <div className="mt-8 overflow-x-auto pb-4 [-webkit-overflow-scrolling:touch]">
      <div className="min-w-[1020px] px-2">
        <div className="flex justify-center">
          <span dir="ltr" className="rounded-[14px] bg-electric px-6 py-3 text-[14px] font-bold text-white shadow-[0_16px_32px_-16px_rgba(79,16,253,0.7)]">{t.root}</span>
        </div>
        <div aria-hidden="true" className="relative h-10 w-full">
          <span className="absolute left-1/2 top-0 h-5 w-px -translate-x-1/2 bg-electric/50" />
          <span className="absolute left-1/4 right-1/4 top-5 h-px bg-electric/50" />
        </div>
        <div className="grid grid-cols-2 gap-10">
          {t.branches.map((branch) => (
            <div key={branch.id}>
              <div className="flex flex-col items-center">
                <span aria-hidden="true" className="-mt-5 h-5 w-px" style={{ backgroundColor: branch.color + '88' }} />
                <span className="flex items-center gap-2.5 rounded-[14px] px-5 py-2.5 text-[14px] font-bold text-white" style={{ backgroundColor: branch.color }}>
                  <img src={SECTOR_ICONS[branch.id]} alt="" aria-hidden="true" className="size-6 rounded-[7px] object-cover" />
                  <span dir="ltr">{branch.name}</span>
                </span>
              </div>
              <div aria-hidden="true" className="relative h-10 w-full">
                <span className="absolute left-1/2 top-0 h-5 w-px -translate-x-1/2" style={{ backgroundColor: branch.color + '88' }} />
                <span className="absolute left-[12.5%] right-[12.5%] top-5 h-px" style={{ backgroundColor: branch.color + '88' }} />
              </div>
              <div className="grid grid-cols-4 gap-3">
                {branch.steps.map(([step, children], i) => (
                  <div key={step} className="flex flex-col items-stretch">
                    <span aria-hidden="true" className="mx-auto -mt-5 h-5 w-px" style={{ backgroundColor: branch.color + '88' }} />
                    <span className="rounded-[14px] px-2 py-3 text-center text-[13px] font-bold leading-tight text-white" style={{ backgroundColor: branch.color }}>
                      <span dir="ltr" className="me-1.5 opacity-70">{i + 1}</span>{step}
                    </span>
                    <span aria-hidden="true" className="mx-auto h-4 w-px" style={{ backgroundColor: branch.color + '66' }} />
                    <ul className="flex flex-col gap-2">
                      {children.map((child) => (
                        <li key={child} className="rounded-[12px] bg-white px-2 py-2.5 text-center text-[12.5px] font-semibold leading-tight text-ink/75" style={{ boxShadow: `inset 0 0 0 1px ${branch.color}73` }}>{child}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* Layered foundation diagram (2026-12-30, Ashrqat: "how" -> building):
   one wide foundation at the bottom, reusable patterns in the middle,
   six sector experiences on top with their M icons and colours. */
function LayeredDiagram({ c, v, lang }: { c: (typeof CONTENT)['en'] | (typeof CONTENT)['ar']; v: (typeof V2)['en'] | (typeof V2)['ar']; lang: 'en' | 'ar' }) {
  const t = lang === 'ar' ? {
    top: 'كل قطاع يرى تجربته الخاصة: workflowه ومصطلحاته ولونه.',
    mid: 'أنماط تتكرر في كل مكان، فالفرق تتعلم مرة واحدة.',
    base: 'أساس واحد للكل: modules مشتركة 20+، أدوار وصلاحيات، Arabic RTL / English LTR.',
    next: 'التالي',
  } : {
    top: 'Each sector sees its own experience: its workflow, terms, and colour.',
    mid: 'Patterns repeat everywhere, so teams learn once.',
    base: 'One base for all: 20+ shared modules, roles & permissions, Arabic RTL / English LTR.',
    next: 'Next',
  }
  return (
    <div className="mt-12">
      <CaseReveal y={24} className="mx-auto max-w-[94%] rounded-t-[28px] bg-white p-6 ring-1 ring-ink/10 sm:p-8 lg:max-w-[88%]">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h4 className="text-[1.15rem] font-extrabold uppercase leading-[1.2] rtl:leading-[1.5]">{v.flow[2]}</h4>
          <p className="text-[14px] font-medium text-ink/60 rtl:leading-[1.85]">{t.top}</p>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {c.sectors.map((sec) => (
            <div key={sec.id} className="flex flex-col items-center gap-2.5 rounded-[20px] px-3 py-5 text-center" style={{ backgroundColor: sec.soft }}>
              <img src={SECTOR_ICONS[sec.id]} alt="" aria-hidden="true" className="size-12 rounded-[14px] object-cover shadow-[0_8px_18px_rgba(20,16,60,0.16)]" />
              <span dir="ltr" className="text-[14px] font-bold leading-tight" style={{ color: sec.accent }}>{sec.name}</span>
              {sec.disabled && <span className="rounded-full bg-ink/70 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-white">{t.next}</span>}
            </div>
          ))}
        </div>
      </CaseReveal>
      <CaseReveal delay={0.1} y={24} className="mx-auto max-w-[97%] bg-lime p-6 text-ink ring-1 ring-ink/10 sm:p-8 lg:max-w-[94%]">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h4 className="text-[1.15rem] font-extrabold uppercase leading-[1.2] rtl:leading-[1.5]">{v.flow[1]}</h4>
          <p className="text-[14px] font-medium text-ink/70 rtl:leading-[1.85]">{t.mid}</p>
        </div>
        <ul className="mt-5 flex flex-wrap gap-2">
          {v.patterns.map((pattern) => (
            <li key={pattern} className="rounded-full bg-white/70 px-4 py-2 text-[13px] font-semibold ring-1 ring-ink/10">{pattern}</li>
          ))}
        </ul>
      </CaseReveal>
      <CaseReveal delay={0.2} y={24} className="rounded-b-[28px] bg-ink p-6 text-white sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h4 className="text-[1.15rem] font-extrabold uppercase leading-[1.2] rtl:leading-[1.5]">{v.flow[0]}</h4>
          <p className="text-[14px] font-medium text-white/70 rtl:leading-[1.85]">{t.base}</p>
        </div>
        <p dir="ltr" className="mt-5 text-[13.5px] font-semibold tracking-[0.04em] text-lime">HR · CRM · Finance · POS · Inventory · Projects · Fleet · 20+</p>
      </CaseReveal>
    </div>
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
      <div ref={auto.ref} {...auto.pauseProps} className="grid gap-10 lg:grid-cols-[minmax(340px,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          {v.exp.map(([title, note], i) => {
            const isOpen = i === open
            const chips = c.variety[i === 3 ? 1 : i].chips
            return (
              <div key={title} className={cn('relative border-t border-ink/15', i === v.exp.length - 1 && 'border-b')}>
                <button type="button" aria-expanded={isOpen} onClick={() => auto.select(i)} className="flex w-full items-center gap-4 py-3.5 text-start">
                  <span dir="ltr" className={cn('flex size-6 shrink-0 items-center justify-center rounded-full text-[10.5px] font-medium', isOpen ? 'bg-electric text-white' : 'bg-ink/10 text-ink/60')}>{pad(i + 1)}</span>
                  <span dir="ltr" className={cn('text-start text-[clamp(1.1rem,1.8vw,1.45rem)] font-medium tracking-[-0.015em]', isOpen ? 'text-ink' : 'text-ink/55')}>{title}</span>
                </button>
                <div className="grid transition-[grid-template-rows] duration-500 ease-expo" style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}>
                  <div className="overflow-hidden">
                    <div className="pb-4 ps-10">
                      <p className="max-w-[52ch] text-[14.5px] font-medium leading-[1.55] text-ink/70 rtl:leading-[1.8]">{note}</p>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {chips.map((chip) => <li key={chip} className="rounded-full bg-white px-3 py-1 text-[12.5px] font-medium ring-1 ring-ink/10">{chip}</li>)}
                      </ul>
                      <div className="relative mt-5 aspect-[16/10] overflow-hidden rounded-[20px] ring-1 ring-ink/10 lg:hidden">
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
        <div className="relative hidden aspect-[16/11] self-start overflow-hidden rounded-[28px] ring-1 ring-ink/10 lg:block">
          {v.exp.map(([title], i) => (
            <img key={title} src={images[i]} alt={c.variety[i === 3 ? 1 : i].alt} loading="lazy" className={cn('absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700', i === open ? 'opacity-100' : 'opacity-0')} />
          ))}
          <span dir="ltr" className="mono-label absolute bottom-5 start-5 rounded-full bg-ink/85 px-4 py-2 font-medium text-white backdrop-blur-sm">{pad(open + 1)} · {v.exp[open][0]}</span>
        </div>
      </div>
    </CaseReveal>
  )
}

function MedarV2({ c, lang, dir, reducedMotion, onClose, onNavigate }: { c: (typeof CONTENT)['en'] | (typeof CONTENT)['ar']; lang: 'en' | 'ar'; dir: string; reducedMotion: boolean; onClose: () => void; onNavigate: (id: ProjectId) => void }) {
  const v = V2[lang]
  const expImages = [hospitalDashboard, inventoryItems, retailDashboard, foodDashboard]
  return (
    <div className="bg-paper font-medium text-ink">
      {/* 01 Hero — restored 2026-12-30 to the live shape Ashrqat
          screenshotted: eyebrow, huge MEDAR. with purple dot, lead on
          the right, five-column meta row with dividers. */}
      <header className="mx-auto max-w-[1440px] px-6 pb-4 pt-12 md:px-14 md:pt-20 lg:px-20">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(300px,0.75fr)] lg:gap-24">
          <div>
            <Eyebrow>{c.aboutEyebrow}</Eyebrow>
            <h2 id="case-title" dir="ltr" className="mt-6 text-start text-[clamp(3.9rem,8.6vw,8rem)] font-[850] uppercase leading-[0.86] tracking-[-0.045em]">
              MEDAR<span className="text-electric">.</span>
            </h2>
          </div>
          <div>
            <p className="text-[clamp(1.2rem,1.9vw,1.7rem)] font-medium leading-[1.2] tracking-[-0.015em] rtl:leading-[1.6]">{c.aboutLead}</p>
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
        <CaseReveal y={36} className="mt-12">
          <div className="overflow-hidden rounded-[28px] bg-ink p-2 ring-1 ring-ink/15">
            <div className="flex items-center gap-2 px-4 py-3" dir="ltr">
              <span className="size-2.5 rounded-full bg-lime" /><span className="size-2.5 rounded-full bg-electric" /><span className="size-2.5 rounded-full bg-white/40" />
              <span className="mono-label ms-3 font-medium text-white/60">MEDAR · Live MVP</span>
            </div>
            <img src={foodDashboard} alt={c.sectors[0].alt} className="aspect-[16/9] w-full rounded-[20px] object-cover object-top" />
          </div>
        </CaseReveal>
      </header>

      <SectionNav items={SHOW_V2_SYSTEM ? v.nav : v.nav.filter(([id]) => id !== 'medar-v2-system')} />

      {/* 01 Overview + stats */}
      <V2Section id="medar-v2-overview" head={v.s[0]}>
        <div className="mt-14 grid gap-px overflow-hidden rounded-[28px] bg-ink/15 ring-1 ring-ink/15 sm:grid-cols-2 lg:grid-cols-4">
          {v.stats.map(([metric, label], i) => (
            <CaseReveal key={label} delay={i * 0.1} y={28} className="bg-paper p-8">
              <p dir="ltr" className="text-start text-[clamp(2.6rem,4vw,3.8rem)] font-[700] leading-none tracking-[-0.04em] text-electric">{metric}</p>
              <p className="mt-4 text-[15px] font-medium leading-[1.55] text-ink/70 rtl:leading-[1.85]">{label}</p>
            </CaseReveal>
          ))}
        </div>
      </V2Section>

      {/* 02 Problem — tall rounded sector cards (2026-12-30,
          screenshot image-b0b72dbf.png): small dash label top, large
          title + one line anchored bottom, minimal. */}
      <V2Section id="medar-v2-problem" head={v.s[1]} white>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {c.sectors.map((sec, i) => (
            <CaseReveal key={sec.id} delay={(i % 3) * 0.08} y={26} className={cn('group relative flex min-h-[320px] flex-col rounded-[36px] bg-[#ececf1] p-8 transition-colors duration-500 motion-reduce:transition-none sm:min-h-[360px]', SECTOR_HOVER[sec.id])}>
              <div className="flex items-start justify-between gap-4">
                <p className="text-[13px] font-semibold text-ink/80">— {sec.desc}</p>
                {sec.disabled && <span className="rounded-full bg-ink/70 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white">{c.draftNextLabel}</span>}
              </div>
              <div className="mt-auto pt-16">
                <img src={SECTOR_ICONS[sec.id]} alt="" aria-hidden="true" className="size-16 rounded-[18px] object-cover shadow-[0_10px_24px_rgba(20,16,60,0.16)]" />
                <h4 className="mt-5 text-[clamp(1.9rem,2.6vw,2.5rem)] font-[650] leading-[1.05] tracking-[-0.03em]">{sec.name}</h4>
                <p className="mt-3 max-w-[30ch] text-[14.5px] font-medium leading-[1.55] text-ink/55 rtl:leading-[1.85]">{v.problemShort[i]}</p>
              </div>
            </CaseReveal>
          ))}
        </div>
      </V2Section>

      {/* 03 Product thinking — responsibilities + architecture */}
      <V2Section id="medar-v2-thinking" head={v.s[2]}>
        <div className="">
          <RespColumns items={c.responsibilities} />
        </div>
      
        <IADiagram lang={lang} />
      </V2Section>

      {/* 04 Challenge — consistency vs flexibility */}
      <V2Section id="medar-v2-challenge" head={v.s[3]}>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {v.challengeItems.map(([title, text], i) => (
            <CaseReveal key={title} delay={i * 0.08} y={24} className="rounded-[24px] bg-white p-7 ring-1 ring-ink/10">
              <h4 className="text-[1.2rem] font-bold leading-[1.25]">{title}</h4>
              <p className="mt-3 text-[14.5px] font-medium leading-[1.6] text-ink/70 rtl:leading-[1.85]">{text}</p>
            </CaseReveal>
          ))}
        </div>
        <CaseReveal y={24} className="mt-12">
          <p className="mono-label font-medium text-electric">{v.challengeFlowsLabel}</p>
          <FlowsDiagram lang={lang} />
          <p className="mt-5 text-[14.5px] font-medium text-ink/60 rtl:leading-[1.85]">{v.challengeFlowsNote}</p>
        </CaseReveal>
        <LayeredDiagram c={c} v={v} lang={lang} />
      </V2Section>

      {/* 05 Design decision */}
      <V2Section id="medar-v2-decision" head={v.s[4]} white>
        <DecisionAlternatives lang={lang} />
      </V2Section>

      {/* 06 Solution — product experience + RTL */}
      <V2Section id="medar-v2-solution" head={v.s[5]}>
        <SolutionAccordion c={c} v={v} />
      
      </V2Section>

      {/* 07 Shared patterns & master brand — temporarily hidden, see SHOW_V2_SYSTEM */}
      {SHOW_V2_SYSTEM && (
      <V2Section id="medar-v2-system" head={v.s[6]} white>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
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
        <CaseReveal y={24} className="mt-6 rounded-[24px] bg-ink p-8 text-white">
          <p className="mono-label font-medium text-lime">{v.brandLabel}</p>
          <p className="mt-3 max-w-[72ch] text-[16px] font-medium leading-[1.6] text-white/85 rtl:leading-[1.9]">{v.brandText}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {c.sectors.map((sec) => <span key={sec.id} className="rounded-full px-4 py-2 text-[13px] font-bold text-ink" style={{ backgroundColor: sec.soft }}>{sec.name}</span>)}
          </div>
        </CaseReveal>
      </V2Section>
      )}

      {/* 08 Process — circular dial 6 steps inside the story */}
      <section id="medar-v2-process" className="scroll-mt-32 border-t border-ink/10 bg-white">
        {reducedMotion ? (
          <>
          <div className="mx-auto max-w-[1440px] px-6 pt-[clamp(72px,9vw,120px)] md:px-14 lg:px-20">
            <SectionHead eyebrow={v.s[7][0]} title={v.s[7][1]} intro={v.s[7][2]} />
          </div>
          <div className="mx-auto max-w-[1440px] px-6 pb-[clamp(72px,9vw,120px)] md:px-14 lg:px-20">
            <ol className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
          {c.steps.map(([title, text], i) => (
            <CaseReveal as="li" key={title} delay={(i % 3) * 0.08} y={24} className="border-t border-ink/15 py-7">
              <span dir="ltr" className="mono-label font-medium text-electric">{pad(i + 1)}</span>
              <h4 className="mt-4 text-[1.35rem] font-bold">{title}</h4>
              <p className="mt-2 text-[15px] font-medium leading-[1.55] text-ink/65 rtl:leading-[1.85]">{text}</p>
            </CaseReveal>
          ))}
        </ol>
          </div>
          </>
        ) : (
          <ProcessDial c={c} dir={dir} minimal heading={[v.s[7][0], v.s[7][1].join(' '), v.s[7][2]]} />
        )}
        <div className="mx-auto max-w-[1440px] px-6 pb-[clamp(72px,9vw,120px)] md:px-14 lg:px-20">
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {v.tools.map(([tool, role], i) => (
            <CaseReveal key={tool} delay={i * 0.08} y={24} className="rounded-[24px] bg-ink p-7 text-white">
              <h4 dir="ltr" className="text-start text-[1.2rem] font-extrabold">{tool}</h4>
              <p className="mt-3 text-[14.5px] font-medium leading-[1.55] text-white/75 rtl:leading-[1.85]">{role}</p>
            </CaseReveal>
          ))}
        </div>
        </div>
      </section>

      {/* 09 Outcome */}
      <V2Section id="medar-v2-outcome" head={v.s[8]} dark>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {v.outcome.map((item, i) => (
            <CaseReveal key={item} delay={i * 0.1} y={28} className={cn('flex min-h-[220px] flex-col rounded-[28px] p-7', i === 3 ? 'bg-lime text-ink' : 'bg-white/10 text-white ring-1 ring-white/15')}>
              <span dir="ltr" className={cn('mono-label font-medium', i === 3 ? 'text-ink/60' : 'text-lime')}>{pad(i + 1)}</span>
              <p className="mt-auto pt-14 text-[1.25rem] font-bold leading-[1.3] rtl:leading-[1.6]">{item}</p>
            </CaseReveal>
          ))}
        </div>
      </V2Section>

      {/* 09 Outcome — closing */}
      <section id="medar-v2-closing" className="mt-6 scroll-mt-32 bg-ink py-[clamp(72px,9vw,120px)] text-white">
        <CaseReveal y={30} className="mx-auto max-w-[1440px] px-6 md:px-14 lg:px-20">
          <Eyebrow dark>{v.s[9][0]}</Eyebrow>
          <h3 className="mt-5 text-[clamp(2.2rem,5.4vw,5rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.03em] rtl:leading-[1.3]">
            {v.s[9][1].map((l) => <span key={l} className="block">{l}</span>)}
          </h3>
          <p className="mt-8 max-w-[62ch] text-[17px] font-medium leading-[1.6] text-white/75 rtl:leading-[1.9]">{v.s[9][2]}</p>
          <nav aria-label="Case study navigation" className="mt-16 grid gap-4 border-t border-white/15 pt-10 sm:grid-cols-2">
            <button type="button" onClick={onClose} className="rounded-[20px] bg-white/10 p-6 text-center transition-colors hover:bg-white hover:text-ink">
              <span className="mono-label font-medium">{v.backLabel}</span>
            </button>
            <button type="button" onClick={() => onNavigate('karzoun')} className="group flex flex-col items-end rounded-[20px] border border-white/15 p-6 text-end transition-colors hover:border-lime">
              <span className="mono-label font-medium text-white/50">{v.nextLabel}</span>
              <span className="mt-3 inline-flex items-center gap-3 text-2xl font-bold group-hover:text-lime">Karzoun <ArrowSwap /></span>
            </button>
          </nav>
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
  const medarV2 = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('draft') === 'medar-v2'
  const processZigzag = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('draft') === 'process-zigzag'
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

  if (medarV2) return <MedarV2 c={c} lang={lang} dir={dir} reducedMotion={reducedMotion} onClose={onClose} onNavigate={onNavigate} />

  return (
    <div className="bg-paper font-medium text-ink">
      <style>{`@keyframes medar-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>

      {/* About the project */}
      <header id="medar-overview" className="mx-auto max-w-[1440px] scroll-mt-36 px-6 pb-4 pt-12 md:px-14 md:pt-20 lg:px-20">
        <div className="grid items-end gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(300px,0.75fr)] lg:gap-24">
          <div>
            <Eyebrow>{c.aboutEyebrow}</Eyebrow>
            <h2 id="case-title" dir="ltr" className="mt-6 text-start text-[clamp(3.9rem,8.6vw,8rem)] font-[850] uppercase leading-[0.86] tracking-[-0.045em]">
              MEDAR<span className="text-electric">.</span>
            </h2>
          </div>
          <div>
            <p className="text-[clamp(1.2rem,1.9vw,1.7rem)] font-medium leading-[1.2] tracking-[-0.015em] rtl:leading-[1.6]">{c.aboutLead}</p>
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
                  <span dir="ltr" className="text-[clamp(3.2rem,4.4vw,4.25rem)] font-[650] leading-[0.92] tracking-[-0.045em]">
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
                  <h4 className="mt-3.5 flex min-h-[2.1em] items-end text-[clamp(1.2rem,1.7vw,1.55rem)] font-bold uppercase leading-[1.06] tracking-[-0.018em] rtl:leading-[1.4]">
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
                    isDone && !isActive && 'text-ink/45',
                  )}
                >
                  <span
                    dir="ltr"
                    className={cn('mono-label block text-start font-medium', !isActive && 'text-ink/45 group-hover:text-[var(--tab-accent)]')}
                    style={isActive ? { color: s.accent } : undefined}
                  >
                    {pad(i + 1)}
                  </span>
                  <span
                    className={cn(
                      'mt-7 block text-[clamp(1rem,1.4vw,1.2rem)] font-medium tracking-[-0.01em] transition-transform duration-300',
                      (isActive || !s.disabled) && 'group-hover:translate-x-[3px] rtl:group-hover:-translate-x-[3px]',
                      isActive && 'translate-x-[3px] rtl:-translate-x-[3px]',
                    )}
                  >
                    {s.name}
                  </span>
                  <span className={cn('mt-1 block text-[12.5px] font-medium', isActive ? 'text-ink/60' : 'text-ink/45')}>{s.desc}</span>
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
          <div className="mt-12 grid gap-4 lg:grid-cols-2">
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
                      <span className={cn('text-[clamp(1.1rem,1.8vw,1.45rem)] font-medium tracking-[-0.015em]', open ? 'text-ink' : 'text-ink/55')}>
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
        <div className="mt-14 grid gap-px overflow-hidden rounded-[28px] bg-ink/15 ring-1 ring-ink/15 lg:grid-cols-3">
          {c.stats.map(([metric, text], i) => (
            <CaseReveal key={metric} delay={i * 0.12} y={28} className="bg-paper p-8">
              <p dir="ltr" className="text-start text-[clamp(2.6rem,4vw,3.8rem)] font-[650] leading-none tracking-[-0.04em] text-electric">
                {metric}
              </p>
              <p className="mt-5 text-[15px] font-medium leading-[1.55] text-ink/70 rtl:leading-[1.85]">{text}</p>
            </CaseReveal>
          ))}
        </div>
      </section>

      {/* 05 — Process (scroll-turned dial, live; static grid if reduced motion) */}
      {processZigzag ? (
        <section id="medar-process" className="scroll-mt-32 border-t border-ink/10 bg-white py-[clamp(72px,9vw,120px)]">
          <ProcessZigzag c={c} />
        </section>
      ) : processDial ? (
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
                  <h4 className="mt-4 text-[1.35rem] font-medium tracking-[-0.015em]">{title}</h4>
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
          <h3 className="mt-5 text-[clamp(2.2rem,5.4vw,5rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.03em] rtl:leading-[1.3]">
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
              className="group flex flex-col items-start rounded-[20px] border border-white/15 p-6 text-start transition-colors hover:border-lime"
            >
              <span className="mono-label font-medium text-white/50">{c.prevLabel}</span>
              <span className="mt-3 inline-flex items-center gap-3 text-2xl font-bold tracking-[-0.02em] group-hover:text-lime">
                <Arrow className="rotate-180 rtl:rotate-0" />
                VLT Brand
              </span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex flex-col items-center justify-center rounded-[20px] bg-white/10 p-6 text-center transition-colors hover:bg-white hover:text-ink"
            >
              <span className="mono-label font-medium">{c.backLabel}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('karzoun')}
              className="group flex flex-col items-end rounded-[20px] border border-white/15 p-6 text-end transition-colors hover:border-lime"
            >
              <span className="mono-label font-medium text-white/50">{c.nextLabel}</span>
              <span className="mt-3 inline-flex items-center gap-3 text-2xl font-bold tracking-[-0.02em] group-hover:text-lime">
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
