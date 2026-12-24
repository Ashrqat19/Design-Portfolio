import type { Lang } from './types'

export interface MedarSector {
  id: string
  name: string
  tagline: string
  description: string
  accent: string
  surface: string
  focusAreas: string[]
}

export interface MedarScreenCategory {
  code: string
  title: string
  purpose: string
  uxDecision: string
  elements: string[]
  layout: 'full' | 'split-left' | 'split-right' | 'device'
  placeholderLabel: string
}

export interface MedarCaseStudyContent {
  cover: {
    eyebrow: string
    title: string
    headline: string[]
    description: string
    scrollCue: string
    meta: {
      roleLabel: string
      role: string
      scopeLabel: string
      scope: string
      industryLabel: string
      industry: string
      projectLabel: string
      project: string
    }
    heroPlaceholder: string
  }
  overview: {
    index: string
    label: string
    headline: string[]
    body: string
    ecosystemHint: string
  }
  challenge: {
    index: string
    label: string
    headline: string[]
    items: { num: string; title: string; text: string }[]
  }
  strategy: {
    index: string
    label: string
    headline: string[]
    body: string
    layers: {
      step: string
      title: string
      subtitle: string
      items: string[]
    }[]
  }
  ecosystem: {
    index: string
    label: string
    headline: string[]
    sectorLogoPlaceholder: string
    sectorScreenPlaceholder: string
    sectors: MedarSector[]
  }
  process: {
    index: string
    label: string
    headline: string[]
    evidencePlaceholder: string
    stages: { num: string; title: string; text: string; deliverable: string }[]
  }
  designSystem: {
    index: string
    label: string
    headline: string[]
    body: string
    tabs: { id: 'identity' | 'colors' | 'type' | 'components'; label: string }[]
    identityNote: string
    logoPlaceholder: string
    colorGroups: { name: string; hex: string; role: string }[]
    typeSpecimens: { role: string; sample: string; meta: string }[]
    componentNote: string
  }
  screens: {
    index: string
    label: string
    headline: string[]
    purposeLabel: string
    decisionLabel: string
    elementsLabel: string
    zoomLabel: string
    closeZoom: string
    categories: MedarScreenCategory[]
  }
  decisions: {
    index: string
    label: string
    headline: string[]
    items: { num: string; title: string; reasoning: string }[]
  }
  finalShowcase: {
    index: string
    label: string
    headline: string[]
    caption: string
  }
  reflection: {
    index: string
    label: string
    headline: string[]
    body: string
    signatureTitle: string
    signatureSub: string
    prevLabel: string
    backLabel: string
    nextLabel: string
  }
}

export const medarCaseStudyContent: Record<Lang, MedarCaseStudyContent> = {
  en: {
    cover: {
      eyebrow: 'Case Study 01 — Enterprise Product Ecosystem',
      title: 'MEDAR',
      headline: ['Building a Connected', 'ERP Ecosystem.'],
      description:
        'My current role: designing the system behind a multi-sector ERP ecosystem — 20+ modules (HR, CRM, Finance, POS, Inventory, Projects, Fleet and more) serving six sectors, in Arabic RTL and English LTR. Ongoing work, presented as building, not final results.',
      scrollCue: 'Scroll to explore case study',
      meta: {
        roleLabel: 'Role',
        role: 'Design Engineer — Senior UI/UX Designer (Nov 2026 – Present, full-time)',
        scopeLabel: 'Scope',
        scope: 'UX/UI Design, Design System for 20+ ERP Modules, Arabic RTL, AI-Assisted Design-to-Code',
        industryLabel: 'Industry',
        industry: 'Enterprise Software / ERP',
        projectLabel: 'Project',
        project: 'Multi-sector ERP Ecosystem — ongoing',
      },
      heroPlaceholder: 'Placeholder — replace with MEDAR hero product composition',
    },
    overview: {
      index: '02',
      label: 'Project Overview',
      headline: ['One Ecosystem.', 'Multiple Industries.', 'Connected Operations.'],
      body: 'MEDAR is a multi-sector ERP ecosystem. Two lists, one system: the sectors are the industries it serves — food, retail, education, pharmacy, hospitals and hotels — while the modules are the shared operations inside it: HR, CRM, Finance, POS, Inventory, Projects, Fleet and more, 20+ modules in total. My work is the design system those modules are built from, so a pharmacy and a hotel can share core operations without sharing daily workflows.',
      ecosystemHint: 'Select a sector node to inspect its focus',
    },
    challenge: {
      index: '03',
      label: 'The Challenge',
      headline: ['Complex Businesses.', 'Different Needs.', 'One Connected Vision.'],
      items: [
        {
          num: '01',
          title: 'Industry Complexity',
          text: 'Different industries have different workflows, operational requirements, and user roles.',
        },
        {
          num: '02',
          title: 'Product Consistency',
          text: 'ERP products fail predictably: every module grows its own patterns until users feel they are learning a new product in every department. The challenge is one design language across 20+ modules, in Arabic RTL and English LTR, without flattening what makes each sector different.',
        },
        {
          num: '03',
          title: 'Scalability',
          text: 'Building a product foundation that can accommodate multiple sectors, features, dashboards, and future expansion.',
        },
      ],
    },
    strategy: {
      index: '04',
      label: 'Product Vision & Architecture',
      headline: ['Designing Beyond', 'Individual Screens.'],
      body: 'Rather than treating each ERP module as an isolated application, the vision was to create a connected product ecosystem with a consistent experience and reusable foundations.',
      layers: [
        {
          step: 'Layer 01',
          title: 'Shared Design Foundations',
          subtitle: 'Common tokens, typography, grid rules, and reusable interface standards.',
          items: ['Color & Surface Tokens', 'Typography Hierarchy', 'Component Primitives', 'Responsive Breakpoints'],
        },
        {
          step: 'Layer 02',
          title: 'Unified MEDAR Architecture',
          subtitle: 'Consistent navigation shell, workspace patterns, and operational structure.',
          items: ['HR · CRM · Finance', 'POS · Inventory', 'Projects · Fleet', '20+ Modules, One Shell', 'Table & Form Patterns', 'Role-Aware Workflows'],
        },
        {
          step: 'Layer 03',
          title: 'Sector-Specific Modules',
          subtitle: 'Six specialized ERP experiences tailored to distinct industry operations.',
          items: ['Food ERP', 'Retail ERP', 'Education ERP', 'Pharmacy ERP', 'Hospital ERP', 'Hotel ERP'],
        },
      ],
    },
    ecosystem: {
      index: '05',
      label: 'Product Ecosystem',
      headline: ['Six Industries.', 'Six Specialized', 'Experiences.'],
      sectorLogoPlaceholder: 'Module identity slot',
      sectorScreenPlaceholder: 'Placeholder — add sector interface screens',
      sectors: [
        {
          id: 'food',
          name: 'Food ERP',
          tagline: 'Food Operations',
          description: 'Operational management for food businesses.',
          accent: '#065F46',
          surface: '#ECFDF5',
          focusAreas: ['Inventory & Stock Flow', 'Order & Kitchen Operations', 'Supplier Coordination'],
        },
        {
          id: 'retail',
          name: 'Retail ERP',
          tagline: 'Retail Operations',
          description: 'A specialized solution for retail operations.',
          accent: '#1600E8',
          surface: '#EEF0FF',
          focusAreas: ['Point of Sale & Checkout', 'Store & Stock Tracking', 'Sales Overview'],
        },
        {
          id: 'education',
          name: 'Education ERP',
          tagline: 'Academic & Admin',
          description: 'Management solution for educational institutions.',
          accent: '#1E293B',
          surface: '#F1F5F9',
          focusAreas: ['Student & Staff Records', 'Scheduling & Attendance', 'Academic Operations'],
        },
        {
          id: 'pharmacy',
          name: 'Pharmacy ERP',
          tagline: 'Pharmacy Management',
          description: 'A dedicated pharmacy management solution.',
          accent: '#0F766E',
          surface: '#F0FDFA',
          focusAreas: ['Medication Inventory', 'Batch & Expiry Tracking', 'Dispensing Workflows'],
        },
        {
          id: 'hospital',
          name: 'Hospital ERP',
          tagline: 'Healthcare Operations',
          description: 'A specialized hospital management solution.',
          accent: '#1D4ED8',
          surface: '#EFF6FF',
          focusAreas: ['Department Coordination', 'Patient & Appointment Flow', 'Clinical Operations'],
        },
        {
          id: 'hotel',
          name: 'Hotel ERP',
          tagline: 'Hospitality Management',
          description: 'A solution for hotel operations.',
          accent: '#78350F',
          surface: '#FEFCE8',
          focusAreas: ['Reservations & Front Desk', 'Room Status & Housekeeping', 'Guest Operations'],
        },
      ],
    },
    process: {
      index: '06',
      label: 'UX & Product Design Process',
      headline: ['From Product Thinking', 'to Product Experience.'],
      evidencePlaceholder: 'Placeholder — add process artifact',
      stages: [
        {
          num: '01',
          title: 'Discovery',
          text: 'Understanding the product ecosystem, business needs, industry differences, and user requirements.',
          deliverable: 'Ecosystem Scope & Industry Map',
        },
        {
          num: '02',
          title: 'Product Structure',
          text: 'Organizing modules, navigation, information architecture, and workflows.',
          deliverable: 'Information Architecture & Module Tree',
        },
        {
          num: '03',
          title: 'UX Design',
          text: 'Translating operational requirements into clear user journeys and intuitive interfaces.',
          deliverable: 'User Flows & Wireframe Structure',
        },
        {
          num: '04',
          title: 'UI Design',
          text: 'Creating a consistent visual language and scalable interface patterns.',
          deliverable: 'High-Fidelity Module Interfaces',
        },
        {
          num: '05',
          title: 'Design System',
          text: 'Establishing reusable components, typography, spacing, colors, and interface standards.',
          deliverable: 'Token & Component Library',
        },
        {
          num: '06',
          title: 'AI-Assisted Design-to-Code',
          text: 'My React background is academic, so I work AI-assisted: I use AI workflows that generate and iterate on front-end code from my component and token specs, review the result against the design system, and hand production implementation to engineering. Design decisions get tested against real constraints early, without claiming hand-written production code.',
          deliverable: 'Component Specs & AI-Assisted Prototypes',
        },
      ],
    },
    designSystem: {
      index: '07',
      label: 'Design System & Brand Identity',
      headline: ['One Design Foundation.', 'Multiple Product Identities.'],
      body: 'A modular visual system engineered to unify six distinct ERP sectors under the MEDAR brand while giving each module clear visual recognition. Tokens, components and patterns are built once and reused across 20+ modules — consistency is the default, and new modules start from a foundation instead of a blank canvas. Arabic RTL is designed with English LTR from the start, not mirrored afterwards.',
      tabs: [
        { id: 'identity', label: 'Brand & Module Marks' },
        { id: 'colors', label: 'Color System' },
        { id: 'type', label: 'Typography' },
        { id: 'components', label: 'UI Components' },
      ],
      identityNote: 'Main MEDAR brand architecture paired with six modular sector identity slots.',
      logoPlaceholder: 'Editable brand / module logo slot',
      colorGroups: [
        { name: 'MEDAR Deep Green', hex: '#064E3B', role: 'Primary brand anchor & operational trust' },
        { name: 'Electric Accent', hex: '#1600E8', role: 'Interactive focus, active states & system links' },
        { name: 'Ink', hex: '#111111', role: 'Primary typography & high-contrast data' },
        { name: 'Paper Surface', hex: '#F8F8F7', role: 'Editorial canvas & workspace backgrounds' },
        { name: 'Chrome Neutral', hex: '#C8CDD5', role: 'Borders, dividers & structural frames' },
      ],
      typeSpecimens: [
        { role: 'Display / Ecosystem Title', sample: 'Connected Operations', meta: 'Inter Tight · 800 · -0.025em' },
        { role: 'Section / Module Header', sample: 'Food & Retail Management', meta: 'Inter Tight · 700 · -0.02em' },
        { role: 'Body / Workflow Copy', sample: 'Structured clarity for daily operational decisions.', meta: 'Inter Tight · 400 · 16px' },
        { role: 'Mono / Data & Tokens', sample: 'SECTOR_01 // ACTIVE_MODULE', meta: 'Geist Mono · 500 · 11px' },
      ],
      componentNote: 'Interactive component specimens demonstrating shared buttons, form controls, status badges, table rows, and dashboard cards.',
    },
    screens: {
      index: '08',
      label: 'Screen Variety',
      headline: ['Not just', 'dashboards.'],
      purposeLabel: 'Purpose',
      decisionLabel: 'UX Decision',
      elementsLabel: 'Key Elements',
      zoomLabel: 'Inspect / Zoom',
      closeZoom: 'Close preview',
      categories: [
        {
          code: 'A',
          title: 'Main Dashboard',
          purpose: 'Provide a single operational overview where supervisors and operators can orient themselves immediately.',
          uxDecision: 'Grouped key operational cards above detailed activity lists so high-priority status stays scannable without visual clutter.',
          elements: ['KPI Summary Strip', 'Module Quick-Switch', 'Activity Overview', 'Status Indicators'],
          layout: 'full',
          placeholderLabel: 'Placeholder — add MEDAR Main Dashboard screenshot',
        },
        {
          code: 'B',
          title: 'Navigation & Information Architecture',
          purpose: 'Enable seamless movement across sectors, sub-modules, and daily workflows without losing context.',
          uxDecision: 'Structured a persistent, predictable navigation shell so users switching between ERP modules rely on the same spatial memory.',
          elements: ['Persistent Sidebar', 'Sector Context Switcher', 'Breadcrumb Trail', 'Action Header'],
          layout: 'split-left',
          placeholderLabel: 'Placeholder — add Navigation & IA screenshot',
        },
        {
          code: 'C',
          title: 'Operational Interfaces',
          purpose: 'Support high-frequency management tasks including records, forms, data tables, and daily transactions.',
          uxDecision: 'Standardized table density, filter bars, and form validation patterns so operators learn the pattern once and reuse it everywhere.',
          elements: ['Structured Data Tables', 'Filter & Search Bar', 'Guided Form Panels', 'Row Action Controls'],
          layout: 'split-right',
          placeholderLabel: 'Placeholder — add Operational Screens screenshot',
        },
        {
          code: 'D',
          title: 'Data & Analytics',
          purpose: 'Turn operational records into readable visual reports and performance summaries.',
          uxDecision: 'Paired clean chart containers with clear tabular breakdowns so decision-makers can verify trends at a glance.',
          elements: ['Trend Charts', 'Comparison Cards', 'Date Range Controls', 'Report Export Actions'],
          layout: 'full',
          placeholderLabel: 'Placeholder — add Data & Analytics screenshot',
        },
        {
          code: 'E',
          title: 'Responsive Interfaces',
          purpose: 'Extend core ERP visibility across desktop workstations, tablets, and mobile screens.',
          uxDecision: 'Adapted multi-column tables and sidebars into stacked cards and bottom-friendly drawers on smaller viewports.',
          elements: ['Desktop Workspace', 'Tablet Split View', 'Mobile Card Stack', 'Adaptive Navigation'],
          layout: 'device',
          placeholderLabel: 'Placeholder — add Desktop / Tablet / Mobile screens',
        },
      ],
    },
    decisions: {
      index: '09',
      label: 'Design Decisions',
      headline: ['Every Detail', 'Has a Purpose.'],
      items: [
        {
          num: '01',
          title: 'Visual Hierarchy',
          reasoning: 'Clear typographic scale and surface contrast separate primary operational actions from secondary metadata.',
        },
        {
          num: '02',
          title: 'Navigation Structure',
          reasoning: 'Consistent module placement reduces cognitive load when moving between different operational areas.',
        },
        {
          num: '03',
          title: 'Information Density',
          reasoning: 'Balanced whitespace and structured grids keep complex ERP screens readable during long work sessions.',
        },
        {
          num: '04',
          title: 'Dashboard Organization',
          reasoning: 'High-level summaries sit at the top of the visual hierarchy, leading naturally into actionable operational lists.',
        },
        {
          num: '05',
          title: 'Reusable Components',
          reasoning: 'Shared tables, forms, buttons, and cards ensure every new sector inherits proven interaction patterns.',
        },
        {
          num: '06',
          title: 'Industry-Specific Differentiation',
          reasoning: 'Distinct sector accents and module identities let each industry feel purpose-built within one cohesive family.',
        },
        {
          num: '07',
          title: 'RTL as a First-Class Citizen',
          reasoning: 'Arabic is not a mirrored afterthought: layout, typography and interaction are designed for RTL and LTR together, because MEDAR users live in both.',
        },
        {
          num: '08',
          title: 'Honest Design-to-Code',
          reasoning: 'Academic React fundamentals plus AI-assisted workflows let me prototype and validate with real components, while production code stays with engineering — the distance between design intent and shipped product shrinks without overstating who writes it.',
        },
      ],
    },
    finalShowcase: {
      index: '10',
      label: 'Final Experience',
      headline: ['A Unified Foundation', 'for Multiple', 'Business Worlds.'],
      caption: 'MEDAR Ecosystem — six sectors and 20+ operational modules on one shared product architecture and design system. Work in progress.',
    },
    reflection: {
      index: '11',
      label: 'Reflection & Closing',
      headline: ['More Than', 'Designing an ERP.'],
      body: 'MEDAR is my current role and still being built, so this case study shows the foundation, not final outcome metrics. What exists today: a design system serving 20+ modules across six sectors, bilingual RTL/LTR patterns, and real screens like the retail dashboard and inventory table above. Next: more sector screens and module coverage on the same foundation, with results added only when they are real and measurable.',
      signatureTitle: 'MEDAR',
      signatureSub: 'A Connected ERP Ecosystem.',
      prevLabel: 'Previous Project',
      backLabel: 'Back to Work',
      nextLabel: 'Next Project',
    },
  },
  ar: {
    cover: {
      eyebrow: 'دراسة حالة 01 — منظومة منتجات مؤسسية',
      title: 'MEDAR',
      headline: ['بناء منظومة ERP', 'مترابطة.'],
      description:
        'دوري الحالي: تصميم النظام اللي ورا منظومة ERP متعددة القطاعات — أكثر من 20 وحدة (موارد بشرية، CRM، مالية، نقاط بيع، مخزون، مشاريع، أسطول وأكثر) تخدم ستة قطاعات، بالعربي RTL والإنجليزي LTR. شغل جارٍ، معروض بصيغة البناء مش النتائج النهائية.',
      scrollCue: 'مرّر لاستكشاف دراسة الحالة',
      meta: {
        roleLabel: 'الدور',
        role: 'مهندسة تصميم — مصممة UI/UX أولى (نوفمبر 2026 – حتى الآن، دوام كامل)',
        scopeLabel: 'النطاق',
        scope: 'تصميم UX/UI، نظام تصميم لأكثر من 20 وحدة ERP، عربي RTL، تصميم-إلى-كود مدعوم بالذكاء الاصطناعي',
        industryLabel: 'المجال',
        industry: 'برمجيات المؤسسات / ERP',
        projectLabel: 'المشروع',
        project: 'منظومة ERP متعددة القطاعات — جارٍ',
      },
      heroPlaceholder: 'مساحة مؤقتة — أضف التكوين البصري الرئيسي لـ MEDAR',
    },
    overview: {
      index: '02',
      label: 'نظرة عامة',
      headline: ['منظومة واحدة.', 'قطاعات متعددة.', 'عمليات مترابطة.'],
      body: 'MEDAR منظومة ERP متعددة القطاعات. قائمتان ونظام واحد: القطاعات هي المجالات اللي بتخدمها — الأغذية والتجزئة والتعليم والصيدليات والمستشفيات والفنادق — أما الوحدات فهي العمليات المشتركة جواها: الموارد البشرية وCRM والمالية ونقاط البيع والمخزون والمشاريع والأسطول وأكثر، أكثر من 20 وحدة. شغلي هو نظام التصميم اللي الوحدات دي بتتبني منه، عشان الصيدلية والفندق يتشاركوا العمليات الأساسية من غير ما يتشاركوا سير العمل اليومي.',
      ecosystemHint: 'اختر أي قطاع لاستعراض تركيزه',
    },
    challenge: {
      index: '03',
      label: 'التحدّي',
      headline: ['أعمال معقّدة.', 'احتياجات مختلفة.', 'رؤية مترابطة واحدة.'],
      items: [
        {
          num: '01',
          title: 'تعقيد القطاعات',
          text: 'لكل قطاع سير عمل مختلف ومتطلبات تشغيلية وأدوار مستخدمين متباينة.',
        },
        {
          num: '02',
          title: 'اتساق المنتج',
          text: 'منتجات ERP بتفشل بطريقة متوقعة: كل وحدة بتكبر بأنماطها لحد ما المستخدم يحس إنه بيتعلم منتج جديد في كل قسم. التحدي لغة تصميم واحدة عبر أكثر من 20 وحدة، بالعربي RTL والإنجليزي LTR، من غير تسطيح اللي بيخلي كل قطاع مختلف.',
        },
        {
          num: '03',
          title: 'قابلية التوسّع',
          text: 'بناء أساس منتج يستوعب قطاعات ومزايا ولوحات تحكم متعدّدة وتوسّعًا مستقبليًا.',
        },
      ],
    },
    strategy: {
      index: '04',
      label: 'رؤية المنتج والهيكلة',
      headline: ['التصميم لما يتجاوز', 'الشاشات الفردية.'],
      body: 'بدلًا من التعامل مع كل وحدة ERP كتطبيق معزول، كانت الرؤية بناء منظومة منتج مترابطة بتجربة متسقة وأسس قابلة لإعادة الاستخدام.',
      layers: [
        {
          step: 'الطبقة 01',
          title: 'أسس تصميم مشتركة',
          subtitle: 'رموز تصميم موحّدة، وتدرّج طباعي، ومعايير واجهات قابلة لإعادة الاستخدام.',
          items: ['رموز الألوان والأسطح', 'تدرّج الطباعة', 'المكوّنات الأساسية', 'نقاط التجاوب'],
        },
        {
          step: 'الطبقة 02',
          title: 'هيكلة MEDAR الموحّدة',
          subtitle: 'هيكل تنقّل متسق وأنماط مساحة عمل وتنظيم تشغيلي مشترك.',
          items: ['موارد بشرية · CRM · مالية', 'نقاط بيع · مخزون', 'مشاريع · أسطول', 'أكثر من 20 وحدة بهيكل واحد', 'أنماط الجداول والنماذج', 'تدفقات حسب الدور'],
        },
        {
          step: 'الطبقة 03',
          title: 'وحدات متخصّصة للقطاعات',
          subtitle: 'ست تجارب ERP متخصّصة مصمّمة لعمليات كل قطاع.',
          items: ['ERP الأغذية', 'ERP التجزئة', 'ERP التعليم', 'ERP الصيدليات', 'ERP المستشفيات', 'ERP الفنادق'],
        },
      ],
    },
    ecosystem: {
      index: '05',
      label: 'منظومة المنتج',
      headline: ['ستة قطاعات.', 'ست تجارب', 'متخصّصة.'],
      sectorLogoPlaceholder: 'مساحة شعار الوحدة',
      sectorScreenPlaceholder: 'مساحة مؤقتة — أضف شاشات واجهة القطاع',
      sectors: [
        {
          id: 'food',
          name: 'Food ERP',
          tagline: 'عمليات الأغذية',
          description: 'إدارة تشغيلية متكاملة لأعمال الأغذية.',
          accent: '#065F46',
          surface: '#ECFDF5',
          focusAreas: ['حركة المخزون', 'عمليات الطلبات والمطبخ', 'تنسيق المورّدين'],
        },
        {
          id: 'retail',
          name: 'Retail ERP',
          tagline: 'عمليات التجزئة',
          description: 'حل متخصّص لإدارة عمليات البيع بالتجزئة.',
          accent: '#1600E8',
          surface: '#EEF0FF',
          focusAreas: ['نقاط البيع والدفع', 'تتبّع المتاجر والمخزون', 'ملخّص المبيعات'],
        },
        {
          id: 'education',
          name: 'Education ERP',
          tagline: 'الإدارة الأكاديمية',
          description: 'حل إداري للمؤسسات التعليمية.',
          accent: '#1E293B',
          surface: '#F1F5F9',
          focusAreas: ['سجلات الطلاب والهيئة', 'الجداول والحضور', 'العمليات الأكاديمية'],
        },
        {
          id: 'pharmacy',
          name: 'Pharmacy ERP',
          tagline: 'إدارة الصيدليات',
          description: 'حل مخصّص لإدارة الصيدليات.',
          accent: '#0F766E',
          surface: '#F0FDFA',
          focusAreas: ['مخزون الأدوية', 'تتبّع التشغيلات والصلاحية', 'سير عمل الصرف'],
        },
        {
          id: 'hospital',
          name: 'Hospital ERP',
          tagline: 'عمليات الرعاية الصحية',
          description: 'حل متخصّص لإدارة المستشفيات.',
          accent: '#1D4ED8',
          surface: '#EFF6FF',
          focusAreas: ['تنسيق الأقسام', 'تدفق المرضى والمواعيد', 'العمليات السريرية'],
        },
        {
          id: 'hotel',
          name: 'Hotel ERP',
          tagline: 'إدارة الضيافة',
          description: 'حل متكامل لعمليات الفنادق.',
          accent: '#78350F',
          surface: '#FEFCE8',
          focusAreas: ['الحجوزات والاستقبال', 'حالة الغرف والخدمات', 'عمليات النزلاء'],
        },
      ],
    },
    process: {
      index: '06',
      label: 'منهجية UX وتصميم المنتج',
      headline: ['من التفكير المنتجي', 'إلى تجربة المنتج.'],
      evidencePlaceholder: 'مساحة مؤقتة — أضف مخرجات المرحلة',
      stages: [
        {
          num: '01',
          title: 'الاستكشاف',
          text: 'فهم منظومة المنتج واحتياجات الأعمال والفروق بين القطاعات ومتطلبات المستخدمين.',
          deliverable: 'نطاق المنظومة وخريطة القطاعات',
        },
        {
          num: '02',
          title: 'هيكلة المنتج',
          text: 'تنظيم الوحدات والتنقّل وهندسة المعلومات وتدفقات العمل.',
          deliverable: 'هندسة المعلومات وشجرة الوحدات',
        },
        {
          num: '03',
          title: 'تصميم تجربة المستخدم',
          text: 'ترجمة المتطلبات التشغيلية إلى رحلات مستخدم واضحة وواجهات بديهية.',
          deliverable: 'مسارات المستخدم والهياكل الأولية',
        },
        {
          num: '04',
          title: 'تصميم الواجهات',
          text: 'ابتكار لغة بصرية متسقة وأنماط واجهات قابلة للتوسّع.',
          deliverable: 'واجهات الوحدات عالية الدقة',
        },
        {
          num: '05',
          title: 'نظام التصميم',
          text: 'تأسيس المكوّنات القابلة لإعادة الاستخدام والطباعة والمسافات والألوان ومعايير الواجهة.',
          deliverable: 'مكتبة الرموز والمكوّنات',
        },
        {
          num: '06',
          title: 'تصميم-إلى-كود مدعوم بالذكاء الاصطناعي',
          text: 'خلفيتي في React أكاديمية، فبشتغل بمساعدة الذكاء الاصطناعي: بستخدم سير عمل AI بيولّد كود الواجهات ويطوّره من مواصفات المكوّنات والتوكنز بتاعتي، وأراجع النتيجة ضد نظام التصميم، والتنفيذ الإنتاجي يفضل مع فريق الهندسة. قرارات التصميم بتتختبر ضد قيود حقيقية بدري، من غير ادعاء كتابة كود إنتاجي بإيدي.',
          deliverable: 'مواصفات مكوّنات ونماذج بمساعدة AI',
        },
      ],
    },
    designSystem: {
      index: '07',
      label: 'نظام التصميم والهوية التجارية',
      headline: ['أساس تصميم واحد.', 'هويات منتج متعدّدة.'],
      body: 'نظام بصري معياري صُمم لتوحيد ستة قطاعات ERP تحت علامة MEDAR مع منح كل وحدة تمييزًا بصريًا واضحًا. التوكنز والمكوّنات والأنماط بتتبني مرة وتتستخدم عبر أكثر من 20 وحدة — الاتساق هو الافتراضي، والوحدات الجديدة بتبدأ من أساس مش من صفحة فاضية. والعربي RTL بيتصمم مع الإنجليزي LTR من الأول، مش بيتمِرر بعده.',
      tabs: [
        { id: 'identity', label: 'العلامة وشعارات الوحدات' },
        { id: 'colors', label: 'نظام الألوان' },
        { id: 'type', label: 'الطباعة' },
        { id: 'components', label: 'مكوّنات الواجهة' },
      ],
      identityNote: 'هيكلة العلامة الرئيسية لـ MEDAR مع ست مساحات مخصّصة لهويات القطاعات.',
      logoPlaceholder: 'مساحة قابلة للتعديل لشعار العلامة / الوحدة',
      colorGroups: [
        { name: 'أخضر MEDAR العميق', hex: '#064E3B', role: 'مرساة الهوية والثقة التشغيلية' },
        { name: 'الأزرق الكهربائي', hex: '#1600E8', role: 'التركيز التفاعلي والحالات النشطة' },
        { name: 'الحبر الداكن', hex: '#111111', role: 'النصوص الرئيسية والبيانات عالية التباين' },
        { name: 'سطح الورق', hex: '#F8F8F7', role: 'خلفية مساحة العمل والقراءة' },
        { name: 'الكروم المحايد', hex: '#C8CDD5', role: 'الحدود والفواصل والإطارات البنيوية' },
      ],
      typeSpecimens: [
        { role: 'العناوين الكبرى / المنظومة', sample: 'عمليات مترابطة', meta: 'IBM Plex Sans Arabic · 700' },
        { role: 'عناوين الأقسام / الوحدات', sample: 'إدارة الأغذية والتجزئة', meta: 'IBM Plex Sans Arabic · 600' },
        { role: 'نصوص المحتوى وسير العمل', sample: 'وضوح منظّم لقرارات التشغيل اليومية.', meta: 'IBM Plex Sans Arabic · 400 · 16px' },
        { role: 'البيانات والرموز', sample: 'SECTOR_01 // ACTIVE_MODULE', meta: 'Geist Mono · 500 · 11px' },
      ],
      componentNote: 'نماذج مكوّنات تفاعلية تستعرض الأزرار والحقول والشارات والجداول وبطاقات لوحة التحكم المشتركة.',
    },
    screens: {
      index: '08',
      label: 'تنوّع الشاشات',
      headline: ['مش مجرد', 'لوحات تحكم.'],
      purposeLabel: 'الهدف',
      decisionLabel: 'قرار تجربة المستخدم',
      elementsLabel: 'عناصر الواجهة',
      zoomLabel: 'تكبير / معاينة',
      closeZoom: 'إغلاق المعاينة',
      categories: [
        {
          code: 'A',
          title: 'لوحة التحكم الرئيسية',
          purpose: 'توفير نظرة تشغيلية موحّدة تتيح للمشرفين والمشغّلين فهم الحالة فورًا.',
          uxDecision: 'تجميع بطاقات الحالة الأساسية أعلى قوائم النشاط التفصيلية لإبقاء الأولويات قابلة للمسح البصري دون ازدحام.',
          elements: ['شريط ملخّص المؤشرات', 'مبدّل الوحدات السريع', 'سجل النشاط', 'مؤشرات الحالة'],
          layout: 'full',
          placeholderLabel: 'مساحة مؤقتة — أضف لقطة لوحة التحكم الرئيسية لـ MEDAR',
        },
        {
          code: 'B',
          title: 'التنقّل وهندسة المعلومات',
          purpose: 'تمكين التنقّل السلس بين القطاعات والوحدات الفرعية وسير العمل اليومي دون فقدان السياق.',
          uxDecision: 'تثبيت هيكل تنقّل متّسق ومتوقّع بحيث يعتمد المستخدم على الذاكرة المكانية نفسها عند الانتقال بين الوحدات.',
          elements: ['القائمة الجانبية الثابتة', 'مبدّل سياق القطاع', 'مسار التنقّل', 'رأس الإجراءات'],
          layout: 'split-left',
          placeholderLabel: 'مساحة مؤقتة — أضف لقطة التنقّل وهندسة المعلومات',
        },
        {
          code: 'C',
          title: 'الواجهات التشغيلية',
          purpose: 'دعم المهام الإدارية المتكرّرة من سجلات ونماذج وجداول بيانات ومعاملات يومية.',
          uxDecision: 'توحيد كثافة الجداول وأشرطة التصفية وأنماط التحقق في النماذج لتقليل منحنى التعلّم عبر كل الوحدات.',
          elements: ['جداول بيانات منظّمة', 'شريط البحث والتصفية', 'نماذج إدخال موجّهة', 'إجراءات الصفوف'],
          layout: 'split-right',
          placeholderLabel: 'مساحة مؤقتة — أضف لقطة الشاشات التشغيلية',
        },
        {
          code: 'D',
          title: 'البيانات والتحليلات',
          purpose: 'تحويل السجلات التشغيلية إلى تقارير بصرية مقروءة وملخّصات أداء واضحة.',
          uxDecision: 'مزاوجة حاويات الرسوم البيانية النظيفة مع جداول تفصيلية واضحة لتسهيل التحقّق من الاتجاهات.',
          elements: ['رسوم الاتجاهات', 'بطاقات المقارنة', 'محدّدات النطاق الزمني', 'إجراءات التصدير'],
          layout: 'full',
          placeholderLabel: 'مساحة مؤقتة — أضف لقطة البيانات والتحليلات',
        },
        {
          code: 'E',
          title: 'الواجهات المتجاوبة',
          purpose: 'تمديد وضوح المنظومة الأساسية عبر أجهزة سطح المكتب والأجهزة اللوحية والهواتف.',
          uxDecision: 'تحويل الجداول متعدّدة الأعمدة والقوائم الجانبية إلى بطاقات متراصّة وأدراج سفلية مريحة على الشاشات الصغيرة.',
          elements: ['مساحة عمل سطح المكتب', 'عرض الجهاز اللوحي', 'بطاقات الهاتف', 'تنقّل متكيّف'],
          layout: 'device',
          placeholderLabel: 'مساحة مؤقتة — أضف شاشات سطح المكتب / اللوحي / الهاتف',
        },
      ],
    },
    decisions: {
      index: '09',
      label: 'قرارات التصميم',
      headline: ['كل تفصيل', 'له غاية.'],
      items: [
        {
          num: '01',
          title: 'التدرّج البصري',
          reasoning: 'تدرّج طباعي واضح وتباين مدروس يفصلان إجراءات التشغيل الأساسية عن البيانات الثانوية.',
        },
        {
          num: '02',
          title: 'هيكل التنقّل',
          reasoning: 'ثبات مواقع الوحدات يقلّل العبء الذهني عند الانتقال بين المجالات التشغيلية المختلفة.',
        },
        {
          num: '03',
          title: 'كثافة المعلومات',
          reasoning: 'توازن المساحات البيضاء والشبكات المنظّمة يحفظ قابلية قراءة الشاشات المعقّدة خلال ساعات العمل الطويلة.',
        },
        {
          num: '04',
          title: 'تنظيم لوحة التحكم',
          reasoning: 'توضع الملخّصات العليا في قمة التدرّج البصري لتقود بسلاسة إلى قوائم العمل القابلة للتنفيذ.',
        },
        {
          num: '05',
          title: 'مكوّنات قابلة لإعادة الاستخدام',
          reasoning: 'الجداول والنماذج والأزرار والبطاقات المشتركة تضمن وراثة كل قطاع جديد لأنماط تفاعل مجرّبة.',
        },
        {
          num: '06',
          title: 'التمييز حسب القطاع',
          reasoning: 'ألوان تمييز وهويات وحدات مخصّصة تجعل كل قطاع يبدو مصمّمًا لبيئته ضمن عائلة واحدة متماسكة.',
        },
        {
          num: '07',
          title: 'الـ RTL مواطن من الدرجة الأولى',
          reasoning: 'العربي مش مراية لاحقة: التخطيط والطباعة والتفاعل بيتصمموا للـ RTL والـ LTR مع بعض، لأن مستخدمي MEDAR عايشين في الاتنين.',
        },
        {
          num: '08',
          title: 'تصميم-إلى-كود بصدق',
          reasoning: 'أساسيات React الأكاديمية مع سير عمل مدعوم بالذكاء الاصطناعي بيخلوني أعمل نماذج وأتحقق بمكوّنات حقيقية، بينما الكود الإنتاجي يفضل مع الهندسة — المسافة بين نية التصميم والمنتج بتقل من غير مبالغة في مين بيكتبه.',
        },
      ],
    },
    finalShowcase: {
      index: '10',
      label: 'التجربة النهائية',
      headline: ['أساس موحّد', 'لعوالم أعمال', 'متعدّدة.'],
      caption: 'منظومة MEDAR — ستة قطاعات وأكثر من 20 وحدة تشغيلية على هيكلة منتج ونظام تصميم مشترك. شغل جارٍ.',
    },
    reflection: {
      index: '11',
      label: 'الخلاصة والختام',
      headline: ['أكثر من مجرّد', 'تصميم نظام ERP.'],
      body: 'MEDAR هو دوري الحالي ولسه بيتبني، فالدراسة دي بتعرض الأساس مش مقاييس نتائج نهائية. اللي موجود النهاردة: نظام تصميم بيخدم أكثر من 20 وحدة عبر ستة قطاعات، وأنماط ثنائية اللغة RTL/LTR، وشاشات حقيقية زي لوحة تحكم التجزئة وجدول المخزون فوق. اللي جاي: شاشات قطاعات وتغطية وحدات أكثر على نفس الأساس، والنتائج تتضاف بس لما تبقى حقيقية وقابلة للقياس.',
      signatureTitle: 'MEDAR',
      signatureSub: 'منظومة ERP مترابطة.',
      prevLabel: 'المشروع السابق',
      backLabel: 'العودة إلى الأعمال',
      nextLabel: 'المشروع التالي',
    },
  },
}
