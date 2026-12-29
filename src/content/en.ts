import type { Content } from './types'

const en: Content = {
  dir: 'ltr',
  nav: {
    items: { work: 'Work', about: 'About', services: 'Services', contact: 'Contact' },
    menu: 'Menu',
    close: 'Close',
    language: 'Language',
    skip: 'Skip to content',
    home: 'Ashrqat Maher — back to top',
    primary: 'Primary',
  },
  hero: {
    word: 'Design',
    stack: ['Des', 'ign'],
    weaveIndex: 3,
    srTitle: 'Ashrqat Maher — product design engineer, design systems and design-to-code',
    label: 'Product Design Engineer — Design Systems · Design-to-Code · Arabic RTL',
    available: 'Available for work',
    location: 'Open to remote — Egypt',
    lines: ['I design.', 'I build.', 'I make it happen.'],
    statement:
      'Turning ambitious ideas into meaningful digital products through strategy, design, and technology.',
    ctaPrimary: 'Explore my work',
    ctaSecondary: "Let's collaborate",
    ctaCv: 'Download CV',
    portraitDraft: {
      name: 'Ashrqat',
      titleLines: ['UI/UX Designer,', 'Product Builder &', 'Design Engineer', 'based in Egypt — open to remote'],
      intro:
        "Hi, I'm Ashrqat Maher — I turn complex ideas into scalable digital products through design systems, design-to-code, and Arabic RTL.",
      cta: 'See my works',
    },
    characterDraft: {
      eyebrow: "Say hi, I'm Ashrqat",
      headlineLines: ['Digital', 'Experiences.'],
      intro:
        "I'm Ashrqat Maher — a UI/UX Designer, Product Builder & Design Engineer crafting design systems and bilingual Arabic/English products.",
      cta: 'See my works',
      characterAlt:
        '3D character of Ashrqat Maher smiling and waving, wearing a white hijab, clear glasses and cream headphones',
      miniCharacterAlt:
        'Mini 3D character of Ashrqat Maher winking with both hands raised, wearing a pastel pink hijab, glasses, a cream sweater and a small pink bag',
      designerCharacterAlt:
        '3D designer character of Ashrqat Maher smiling, wearing a pastel hijab, clear glasses, a green blazer and headphones around her neck, with floating laptop, Figma and wireframe elements',
    },
  },
  intro: {
    label: 'Introduction',
    headline: ["I don't just", 'design screens.', 'I build digital experiences.'],
    lead: "I'm Ashrqat, a Product Design Engineer with 6 years of experience turning complex ideas into scalable digital products — design systems, design-to-code, and bilingual Arabic/English interfaces.",
    paragraphs: [
      'My work sits at the intersection of product strategy, user experience, visual design, technology, and AI-powered development.',
      'From early product discovery to design systems, interactive prototypes, and functional digital experiences, I approach every project with a product-first mindset.',
    ],
    signature: 'Ashrqat Maher — Product Design Engineer',
  },
  services: {
    label: 'Services',
    headline: ['What I bring', 'to the table.'],
    sub: 'Five disciplines. One product-first mindset.',
    capabilities: 'Capabilities',
    items: [
      {
        title: 'Product Design & UX Strategy',
        description: 'Transforming complex business requirements into intuitive, user-centered digital products.',
        capabilities: [
          'Product Discovery',
          'UX Research',
          'User Journeys',
          'Information Architecture',
          'Wireframing',
          'Prototyping',
          'Interaction Design',
        ],
      },
      {
        title: 'Design Systems & UI Design',
        description:
          'Building scalable design foundations that bring consistency, efficiency, and clarity to digital products.',
        capabilities: [
          'Design Systems',
          'Design Tokens',
          'Component Libraries',
          'Responsive UI',
          'Dashboard Design',
          'Developer Handoff',
        ],
      },
      {
        title: 'AI-Powered Product Building',
        description:
          'Combining product thinking, AI tools, and rapid development workflows to accelerate product creation.',
        capabilities: [
          'MVP Development',
          'AI-Assisted Prototyping',
          'Product Architecture',
          'Functional Prototypes',
          'AI Workflows',
          'Rapid Validation',
        ],
      },
      {
        title: 'Framer & Web Development',
        description:
          'Building premium digital experiences with high attention to detail, responsiveness, and interaction.',
        capabilities: [
          'Framer Development',
          'Responsive Websites',
          'CMS Integration',
          'Custom Interactions',
          'Motion Design',
          'Arabic RTL / English LTR',
        ],
      },
      {
        title: 'Brand Identity & Visual Design',
        description: 'Creating distinctive visual identities and cohesive brand experiences.',
        capabilities: ['Brand Identity', 'Art Direction', 'Visual Systems', 'Digital Branding', 'Marketing Visuals'],
      },
    ],
  },
  work: {
    label: 'Selected work',
    headline: ['Selected', 'work.'],
    sub: 'A selection of ideas turned into experiences.',
    viewCase: 'View case study',
    comingSoon: 'Coming soon',
    comingSoonNote: 'This case study is still being finished — it will open here once it is ready to show.',
    view: 'View',
    placeholder: 'Placeholder — add project imagery',
    role: 'Role',
    highlights: 'Highlights',
    sectors: 'Sectors',
    projects: {
      medar: {
        name: 'Medar Solutions',
        category: 'Multi-sector ERP ecosystem',
        role: 'Design Engineer — Senior UI/UX Designer',
        description:
          'Current role (Nov 2026 – Present): the design system behind a multi-sector ERP — 20+ modules across six sectors, Arabic RTL and English LTR.',
        sectors: ['Food', 'Retail', 'Education', 'Pharmacy', 'Hospital', 'Hotel'],
        highlights: [
          'Product Architecture',
          'Multi-Module ERP Ecosystem',
          'UX Strategy',
          'Design Systems',
          'Arabic RTL / English LTR',
          'AI-Assisted Design-to-Code',
        ],
      },
      karzoun: {
        name: 'Karzoun',
        category: 'Scalable SaaS product',
        role: 'Senior UI/UX Designer',
        description:
          'Designing and accelerating a scalable SaaS product from concept toward launch through strategic product thinking, scalable design systems, and AI-assisted workflows.',
        highlights: [
          'End-to-End Product Design',
          'UX Strategy',
          'Design Systems',
          'Complex Interfaces',
          'AI-Assisted Workflows',
          'Interactive Prototyping',
        ],
      },
      noto: {
        name: 'Noto',
        category: 'Bilingual digital experience',
        role: 'Framer Developer',
        description: 'Creating a premium bilingual digital experience for a modern food technology brand.',
        highlights: [
          'Framer Development',
          'Arabic / English',
          'RTL / LTR',
          'Responsive Design',
          'Interactions',
          'Website Architecture',
        ],
      },
      easyprep: {
        name: 'EasyPrep',
        category: 'Bilingual Framer website',
        role: 'Framer Developer',
        description:
          "A 12-page bilingual (Arabic/English) Framer website for Inventor's EasyPrep — kitchen labelling that replaces paper logs with one-click labeling, delivered from concept to live production.",
        highlights: [
          'Framer Development',
          'Arabic / English',
          'RTL / LTR',
          'Responsive Design',
          '12 Pages',
          'Interactions',
        ],
      },
      'climate-transformation-partners': {
        name: 'Climate Transformation Partners',
        cardName: 'Climate Partners',
        category: 'Brand identity · Sustainability',
        role: 'Branding — Visual Identity',
        description:
          'A distinctive, credible visual identity for a GCC sustainability organization working in carbon management and climate solutions — corporate authority balanced with a forward-thinking environmental aesthetic.',
        highlights: ['Visual Identity', 'Logo Concepts', 'Brand System', 'Sustainability', 'Carbon Markets', '2024'],
      },
      'idsc-app': {
        name: 'IDSC App',
        category: 'Government mobile app · Arabic RTL',
        role: 'UI/UX — Mobile App',
        description:
          "A mobile application for Egypt's Information and Decision Support Center (IDSC), transforming complex economic data, reports, indicators, and multimedia content into an accessible, intuitive experience for policymakers, researchers, and decision-makers.",
        highlights: ['Mobile App Design', 'Arabic RTL', 'Economic Indicators', 'Government', 'UI/UX', 'Visual Identity'],
      },
      vlt: {
        name: 'VLT Brand',
        category: 'Visual branding',
        role: 'Senior Graphic Designer',
        description:
          'A visual branding project demonstrating creative direction, identity design, and visual communication.',
        highlights: ['Creative Direction', 'Identity Design', 'Visual Communication'],
      },
    },
    archive: {
      label: 'Archive',
      title: 'More from the archive',
      note: 'Earlier projects published on my previous portfolio.',
      viewAll: 'Previous portfolio',
      items: {
        chatbot: { name: 'Chatbot Management System', discipline: 'UI / UX Design' },
        vitera: { name: 'Vitera Website', discipline: 'Web Design' },
        social: { name: 'Social Media Posters', discipline: 'Graphic Design' },
        benna: { name: 'Benna', discipline: 'Construction · Web App' },
        gadwala: { name: 'Gadwala', discipline: 'ERP System · Web App' },
        idsc: { name: 'IDSC Economic Newsletter', discipline: 'App Design' },
        biko: { name: 'Biko', discipline: 'Bike Rental · App Design' },
      },
    },
  },
  caseStudy: {
    back: 'Back to work',
    next: 'Next project',
    overview: 'Overview',
    role: 'Role',
    scope: 'Scope & highlights',
    sectors: 'Sectors',
    status: 'Case study in progress',
    statusTitle: 'The full story is on its way.',
    statusText:
      'Detailed process and project imagery will be added to this case study. Want a walkthrough in the meantime?',
    request: 'Request a walkthrough',
    requestSubject: 'Case study walkthrough',
  },
  achievements: {
    label: 'Experience & achievements',
    items: [
      { from: 0, to: 6, suffix: '+', trail: 'Years', text: 'Professional design experience.' },
      { from: 0, to: 20, suffix: '+', trail: 'Projects', text: 'Across digital products and creative experiences.' },
      { from: 99, to: 10, suffix: '%', lead: 'Top', text: 'Uxcel Global Designer Assessment Ranking.' },
      { from: 12, to: 2, prefix: '#', trail: 'Globally', text: 'Uxcel Design Excellence — UI Design.' },
    ],
    profile: 'View Uxcel profile',
  },
  about: {
    label: 'The person behind the work',
    headline: ['Think different.', 'Build better.'],
    lead: 'I believe great digital products are not created by design alone.',
    paragraphs: [
      'They require curiosity, strategic thinking, attention to detail, and the ability to connect business goals with real user needs.',
      'I enjoy working across the entire product journey — exploring ideas, solving complex problems, designing systems, and bringing products to life.',
      'My approach combines creative experimentation with structured product thinking.',
    ],
    toolsLabel: 'Creative tools',
    tools: [
      { category: 'Design', items: ['Figma', 'Photoshop'] },
      { category: 'Product & development', items: ['Framer', 'Webflow', 'Lovable'] },
      { category: 'AI workflows', items: ['ChatGPT', 'Claude', 'Figma Make'] },
    ],
    portraitAlt: 'Portrait of Ashrqat Maher smiling, wearing glasses and a light hijab',
    caption: 'Fig. 01 — Ashrqat Maher, Assiut (EG)',
    hint: 'Hover for colour',
    ring: 'Ashrqat Maher® — Product Design Engineer — Design Systems — Design-to-Code — ',
    hi: 'Hi',
  },
  approach: {
    label: 'My approach',
    headline: ['How I work.'],
    sub: 'Four stages. One connected process.',
    steps: [
      { title: 'Discover', text: 'Understand the business, users, challenges, and opportunities.' },
      { title: 'Define', text: 'Establish product direction, architecture, and experience strategy.' },
      { title: 'Design', text: 'Translate ideas into intuitive interfaces, prototypes, and systems.' },
      { title: 'Build', text: 'Bring the experience to life through implementation, collaboration, and iteration.' },
    ],
  },
  testimonials: {
    label: 'Testimonials',
    headline: ['Words that', 'matter.'],
    sub: 'Reserved for verified words from clients and collaborators.',
    placeholder: 'Placeholder — add a verified quote',
    slots: [
      {
        quote: 'This space is reserved for a real quote from a client I have worked with.',
        name: 'Client name',
        role: 'Role, Company',
      },
      {
        quote: 'This space is reserved for a real quote from a product or engineering collaborator.',
        name: 'Collaborator name',
        role: 'Role, Company',
      },
      {
        quote: 'This space is reserved for a real quote from a teammate or mentee.',
        name: 'Teammate name',
        role: 'Role, Company',
      },
    ],
    share: "Worked together? I'd love to feature your words.",
    shareCta: 'Share a testimonial',
    shareSubject: 'Testimonial for Ashrqat Maher',
    prev: 'Previous testimonial',
    next: 'Next testimonial',
    region: 'Testimonials carousel',
  },
  contact: {
    label: 'Contact',
    headline: ['Have an idea?', "Let's make it real."],
    statement: [
      'Have a product to build, a challenge to solve, or an idea worth exploring?',
      "Let's create something meaningful together.",
    ],
    cta: 'Start a conversation',
    ctaSubject: 'New project inquiry',
    email: 'Email',
    copy: 'Copy',
    copied: 'Copied',
    social: 'Social',
    backToTop: 'Back to top',
    rights: 'All rights reserved.',
    localTime: 'Local time',
    city: 'Assiut',
    available: 'Available for work',
  },
  curtain: 'English',
}

export default en
