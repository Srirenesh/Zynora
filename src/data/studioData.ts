export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  iconName: 'globe' | 'layout' | 'code' | 'wrench' | 'workflow' | 'palette' | 'smartphone';
  commandHint: string;
  deliverables: string[];
  idealFor: string;
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'business-websites',
    number: '01',
    title: 'Business Websites',
    shortDesc: 'Professional, responsive websites for businesses and startups.',
    iconName: 'globe',
    commandHint: './deploy --target=business-web',
    deliverables: [
      'Responsive multi-device architecture',
      'SEO-ready semantic markup & fast load times',
      'Lead capture & contact integration',
      'Clean brand alignment & deployment setup',
    ],
    idealFor: 'Startups, local enterprises, agencies, and service businesses establishing a sharp digital presence.',
  },
  {
    id: 'portfolios-landing-pages',
    number: '02',
    title: 'Portfolios & Landing Pages',
    shortDesc: 'Modern personal portfolios, product pages, and conversion-focused landing pages.',
    iconName: 'layout',
    commandHint: './build --mode=landing-ui',
    deliverables: [
      'High-contrast editorial & interactive layouts',
      'Focused call-to-action flows',
      'Smooth motion & micro-interactions',
      'Mobile-first viewport optimization',
    ],
    idealFor: 'Creators, developers, founders, and product launches seeking immediate clarity and impact.',
  },
  {
    id: 'web-applications',
    number: '03',
    title: 'Web Applications',
    shortDesc: 'Custom web applications with modern frontend and backend technologies.',
    iconName: 'code',
    commandHint: './init --stack=fullstack-web',
    deliverables: [
      'Modular React / TypeScript interfaces',
      'REST or API-driven backend integration',
      'Role-based dashboards & state management',
      'Maintainable, scalable code architecture',
    ],
    idealFor: 'Custom SaaS tools, internal portals, client dashboards, and interactive web platforms.',
  },
  {
    id: 'redesigns-maintenance',
    number: '04',
    title: 'Redesigns & Maintenance',
    shortDesc: 'Website improvements, performance optimization, and ongoing maintenance.',
    iconName: 'wrench',
    commandHint: './audit --fix --optimize',
    deliverables: [
      'UI/UX modernization & mobile responsiveness fixes',
      'Core Web Vitals & bundle optimization',
      'Bug resolution & dependency updates',
      'Ongoing content and feature updates',
    ],
    idealFor: 'Existing websites needing a sharper aesthetic, faster performance, or reliable upkeep.',
  },
  {
    id: 'automation',
    number: '05',
    title: 'Automation',
    shortDesc: 'Workflow automation, data processing, and intelligent business solutions.',
    iconName: 'workflow',
    commandHint: './run --pipeline=auto',
    deliverables: [
      'Custom Python & script-based pipelines',
      'API & webhook workflow orchestration',
      'Automated reporting & data processing',
      'Task scheduling & notification triggers',
    ],
    idealFor: 'Teams eliminating repetitive manual work across spreadsheets, forms, and internal tools.',
  },
  {
    id: 'canva-designing',
    number: '06',
    title: 'Canva Designing',
    shortDesc: 'Professional posters, presentations, social media creatives, and branding materials.',
    iconName: 'palette',
    commandHint: './export --assets=brand-kit',
    deliverables: [
      'Event & promotional poster designs',
      'Clean pitch decks & academic slide decks',
      'Consistent social media creative templates',
      'Print-ready & editable Canva handoff',
    ],
    idealFor: 'Brands, events, and students needing cohesive visual assets and presentation decks.',
  },
  {
    id: 'app-development',
    number: '07',
    title: 'App Development',
    shortDesc: 'Modern mobile and cross-platform application development.',
    iconName: 'smartphone',
    commandHint: './compile --platform=mobile',
    deliverables: [
      'Cross-platform Android & iOS builds',
      'Clean, touch-friendly mobile UI systems',
      'Backend API & database synchronization',
      'Testing & release build preparation',
    ],
    idealFor: 'Businesses and startups launching utility, service, or companion mobile applications.',
  },
];

export const DEGREE_BADGES = ['UG', 'PG', 'BE', 'BTech', 'BSc', 'MCA', 'MSc'] as const;

export const COLLEGE_SERVICES: string[] = [
  'Final-year project development.',
  'Web application projects.',
  'Mobile application projects.',
  'Automation projects.',
  'AI and Machine Learning projects.',
  'Computer Vision projects.',
  'Data Analytics projects.',
  'Canva PPT and report design.',
  'Project documentation.',
  'Viva preparation and project guidance.',
];

export interface WorkflowStep {
  step: string;
  phase: string;
  command: string;
  title: string;
  summary: string;
  outputs: string[];
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: '01',
    phase: 'DISCOVER',
    command: '$ zynora init --requirements',
    title: 'Idea & Requirement Scope',
    summary:
      'We clarify your goals, target audience, core features, and timeline before writing a single line of code.',
    outputs: [
      'Defined feature checklist & technical scope',
      'Clear milestone schedule & delivery plan',
      'Recommended stack aligned to your budget',
    ],
  },
  {
    step: '02',
    phase: 'ARCHITECT',
    command: '$ zynora design --ui --schema',
    title: 'UI Structure & System Design',
    summary:
      'Clean responsive layouts, component hierarchy, and data flows built for usability and brand consistency.',
    outputs: [
      'Responsive desktop & mobile layout system',
      'API contracts, automation triggers & data schema',
      'Early visual alignment before full build',
    ],
  },
  {
    step: '03',
    phase: 'BUILD',
    command: '$ zynora build --clean-code',
    title: 'Development & Integration',
    summary:
      'Modular, maintainable engineering across web apps, automation pipelines, mobile builds, and AI modules.',
    outputs: [
      'Production-grade frontend & backend code',
      'Cross-device responsiveness & edge-case testing',
      'Progress checkpoints throughout implementation',
    ],
  },
  {
    step: '04',
    phase: 'DELIVER',
    command: '$ zynora deploy --handover',
    title: 'Launch, Docs & Guidance',
    summary:
      'Smooth deployment, structured handover, and clear walkthroughs for your team or academic viva.',
    outputs: [
      'Live deployment & environment configuration',
      'Source code, documentation & Canva assets',
      'Post-delivery walkthrough & maintenance options',
    ],
  },
];

export const TECH_STACK_GROUPS = [
  {
    category: 'Frontend & UI',
    items: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    category: 'Backend & Automation',
    items: ['Node.js', 'Python', 'FastAPI', 'REST APIs'],
  },
  {
    category: 'Mobile & Intelligence',
    items: ['React Native', 'OpenCV', 'ML Workflows', 'Data Analytics'],
  },
  {
    category: 'Design & Delivery',
    items: ['Canva', 'Responsive UI', 'SEO Markup', 'Git / CI'],
  },
] as const;

export const ABOUT_HIGHLIGHTS = [
  {
    number: '01',
    title: 'Creative Thinking',
    desc: 'Every build starts by understanding the core problem and designing a clear, intentional user experience.',
  },
  {
    number: '02',
    title: 'Technical Execution',
    desc: 'Clean codebases, modern frameworks, and practical engineering built for speed, reliability, and scale.',
  },
  {
    number: '03',
    title: 'Reliable Delivery',
    desc: 'Transparent milestones, structured handoff, and dedicated guidance from concept through launch or viva.',
  },
] as const;

export const CONTACT_SERVICE_OPTIONS = [
  ...SERVICES_LIST.map((s) => `${s.number}. ${s.title}`),
  'College / Academic Project (UG / PG)',
  'Other Custom Requirement',
] as const;
