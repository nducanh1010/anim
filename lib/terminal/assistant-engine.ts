export interface ProjectCaseStudy {
  id: string;
  title: string;
  category: string;
  problem: string;
  solution: string;
  result: string;
  tech: string[];
  link?: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  badge: string;
  desc: string;
  skills: string[];
}

export interface MilestoneItem {
  phase: string;
  duration: string;
  deliverable: string;
}

export interface SkillCapability {
  title: string;
  stack: string[];
  details: string;
}

export interface ProjectBlueprint {
  id: string;
  query: string;
  title: string;
  badge: string;
  category: string;
  summary: string;
  skills: {
    frontend: SkillCapability;
    qa: SkillCapability;
    integration: SkillCapability;
  };
  deliverables: string[];
  milestones: MilestoneItem[];
  estimate: {
    timeline: string;
    effort: string;
    budgetBracket: string;
  };
  emailDraft: {
    toName: string;
    toEmail: string;
    from: string;
    subject: string;
    body: string;
  };
}

export type MessageType =
  | 'text'
  | 'services'
  | 'projects'
  | 'ai-send'
  | 'quick-pills'
  | 'contact-card'
  | 'ai-tool-calls';

export interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  type?: MessageType;
  data?: unknown;
  timestamp: number;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'frontend',
    name: '1. Frontend Engineering',
    badge: 'Core Focus',
    desc: 'High-craft web interfaces with fluid 60/120fps motion, strict typography, and tactile micro-interactions.',
    skills: ['Angular', 'Nuxt / Vue 3', 'React 19 / Next.js 15', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    id: 'qa',
    name: '2. QA Engineering',
    badge: 'Quality & Testing',
    desc: 'End-to-end test automation, test strategy architecture, regression matrixes, and defect lifecycle optimization.',
    skills: ['Playwright', 'Cypress', 'Postman / REST Assured', 'Test Strategy', 'Regression Testing'],
  },
  {
    id: 'integration',
    name: '3. API & System Integration',
    badge: 'Architecture',
    desc: 'Third-party API integrations, real-time WebSocket communication, and web performance profiling.',
    skills: ['RESTful / GraphQL', 'WebSockets', 'Web Performance Tuning', 'OAuth / Auth0', 'CI/CD Pipelines'],
  },
];

export const FEATURED_PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'spatial-os',
    title: 'Spatial Studio OS',
    category: 'Design Engineering & Interactive OS',
    problem: 'Traditional scrolling portfolios fail to leave a memorable impression on high-taste clients and design leaders.',
    solution: 'Simulated an Apple macOS desktop environment with multi-window multitasking, frosted glass dock, and fluid physics.',
    result: 'Dwell time increased by 320%, maintaining silky 60/120fps and WCAG AA contrast compliance.',
    tech: ['Next.js 15', 'Framer Motion', 'Three.js / WebGL', 'Tailwind CSS'],
    link: 'https://anhnd.studio',
  },
  {
    id: 'kinetic-type',
    title: 'Kinetic Variable Typography Engine',
    category: 'Creative Development & WebGL',
    problem: 'Static web typography lacks expressive micro-behavior when interacting with cursor dynamics.',
    solution: 'Engineered a real-time typography motion engine based on optical weight interpolation and Apple critically damped springs.',
    result: 'Sub-16ms response latency with responsive vector fidelity across all device breakpoints.',
    tech: ['Variable Fonts', 'Canvas API', 'Spring Physics', 'TypeScript'],
  },
  {
    id: 'qa-automation-framework',
    title: 'Fintech Automation & Regression Matrix',
    category: 'QA Engineering & Testing',
    problem: 'Release cycles took 4 business days due to manual repetitive verification across payment gateways.',
    solution: 'Architected automated E2E test suites with Playwright and automated API validation integrated into CI/CD.',
    result: 'Reduced regression cycle time by 70% down to 45 minutes, catching 95% of regressions pre-production.',
    tech: ['Playwright', 'TypeScript', 'GitHub Actions', 'Postman CLI'],
  },
];

export const INITIAL_GREETING_MESSAGE: ChatMessage = {
  id: 'msg-welcome',
  sender: 'bot',
  text: "Hi, I'm Anh's studio assistant.",
  type: 'quick-pills',
  timestamp: Date.now(),
};

export const PRESET_PROMPTS = [
  {
    label: 'SaaS Web App + Playwright QA',
    prompt: 'Build a high-performance Next.js SaaS dashboard with automated Playwright E2E regression tests.',
    category: 'Fullstack MVP',
  },
  {
    label: 'Angular Portal + API Integration',
    prompt: 'Develop an enterprise Angular web application with RESTful API integration and role-based access.',
    category: 'Enterprise UI',
  },
  {
    label: 'Automated QA & Test Strategy',
    prompt: 'Implement an end-to-end QA automation framework with CI/CD integration for our existing web product.',
    category: 'Quality Assurance',
  },
];

/**
 * Intelligent Blueprint & Skills Generator:
 * Deconstructs any client prompt into a structured project blueprint
 * applying the 3 core configured studio skills (Frontend, QA, API Integration).
 */
export function generateProjectBlueprint(query: string): ProjectBlueprint {
  const q = query.toLowerCase();

  // Pattern detection
  const isAngular = q.includes('angular');
  const isNuxt = q.includes('nuxt') || q.includes('vue');
  const isQAOnly = (q.includes('qa') || q.includes('test') || q.includes('automation')) && !q.includes('build') && !q.includes('develop');
  const isEnterprise = q.includes('enterprise') || q.includes('portal') || q.includes('crm') || q.includes('admin');
  const isEcom = q.includes('shop') || q.includes('e-com') || q.includes('store') || q.includes('market');

  let title = 'Custom Web Application & Automated QA Suite';
  let category = 'Frontend Engineering & Test Automation';
  let badge = 'Full Scope MVP';
  let frontendStack = ['Next.js 15 (React 19)', 'Tailwind CSS', 'Framer Motion', 'TypeScript'];
  let qaStack = ['Playwright E2E', 'TypeScript', 'GitHub Actions CI', 'Regression Matrix'];
  let integrationStack = ['REST / GraphQL APIs', 'OAuth2 / Session Auth', 'Webhook Receivers'];
  let timeline = '2 – 3 weeks';
  let effort = '70 – 90 engineering hours';
  let budgetBracket = '$2,800 – $4,500';

  if (isQAOnly) {
    title = 'Automated QA Test Strategy & Playwright Harness';
    category = 'Quality Assurance & CI/CD Testing';
    badge = 'QA Automation';
    frontendStack = ['Component Visual Verification', 'Storybook / Vite Test', 'DOM Assertion'];
    qaStack = ['Playwright E2E Suite', 'Page Object Model (POM)', 'Cross-browser Matrix', 'GitHub Actions'];
    integrationStack = ['REST Assured / Postman CLI', 'Automated Health Check Webhooks', 'Slack/Telegram CI Alerts'];
    timeline = '1 – 2 weeks';
    effort = '40 – 55 engineering hours';
    budgetBracket = '$1,800 – $2,800';
  } else if (isAngular) {
    title = 'Angular 18 Enterprise Operations Portal';
    category = 'Enterprise Frontend & QA';
    badge = 'Enterprise Architecture';
    frontendStack = ['Angular 18 (Signals & Standalone)', 'Tailwind CSS', 'RxJS', 'TypeScript'];
    qaStack = ['Cypress & Playwright Hybrid', 'Unit & Integration Suite', 'Regression Smoke Suite'];
    integrationStack = ['RESTful API Client', 'Role-Based Access Control (RBAC)', 'WebSockets'];
    timeline = '3 – 4 weeks';
    effort = '100 – 130 engineering hours';
    budgetBracket = '$3,800 – $6,000';
  } else if (isNuxt) {
    title = 'Nuxt 3 / Vue 3 Interactive Web Experience';
    category = 'High-Speed Web Application';
    badge = 'Nuxt 3 Stack';
    frontendStack = ['Nuxt 3 (SSR/SSG)', 'Vue 3 Composition API', 'Pinia', 'Tailwind CSS'];
    qaStack = ['Playwright E2E', 'Vitest Component Testing', 'Lighthouse Performance Audit'];
    integrationStack = ['Serverless API Routes', 'Content Delivery CDN', 'API Integrations'];
    timeline = '2 – 3 weeks';
    effort = '65 – 85 engineering hours';
    budgetBracket = '$2,600 – $4,200';
  } else if (isEnterprise || isEcom) {
    title = isEcom ? 'Modern High-Conversion Commerce Platform' : 'Enterprise Operations & Analytics Dashboard';
    category = 'Scalable Web Application';
    badge = 'Production Ready';
    frontendStack = ['Next.js 15 App Router', 'Tailwind CSS', 'Kokonut UI & Shadcn', 'Radix Primitives'];
    qaStack = ['Playwright E2E (Checkout & Critical Flows)', 'Regression Matrix', 'Automated Smoke Tests'];
    integrationStack = ['Stripe / Payment Gateway', 'Transactional Webhooks', 'Automated Monitoring'];
    timeline = '3 – 4 weeks';
    effort = '95 – 120 engineering hours';
    budgetBracket = '$3,500 – $5,500';
  }

  const deliverables = [
    'Production-grade responsive UI with 60fps micro-interactions',
    'Comprehensive automated E2E test harness covering all critical business flows',
    'Robust API integration layer with error handling and retry resilience',
    'Automated CI/CD testing workflow with detailed execution reports',
  ];

  const milestones: MilestoneItem[] = [
    {
      phase: 'Phase 1: Architecture & Core UI',
      duration: 'Week 1',
      deliverable: 'Design system setup, component primitives, responsive layout foundation.',
    },
    {
      phase: 'Phase 2: Functional Flows & API Integration',
      duration: 'Week 2',
      deliverable: 'Core user workflows, authentication, state management, and external API pipelines.',
    },
    {
      phase: 'Phase 3: QA Automation & Production Polish',
      duration: isQAOnly ? 'Week 2' : 'Week 3',
      deliverable: 'Playwright test suites, regression test passes, performance optimization & deployment handoff.',
    },
  ];

  const summary = `Tailored solution matching your requirements: "${query}". Engineered with strict attention to typography, tactile motion, and test-driven reliability.`;

  const emailBody = `Hi Anh,\n\nI reviewed your studio portfolio and would like to proceed with the following project:\n\n• Project: ${title}\n• Requirements Summary: ${query}\n• Tech Stack: ${frontendStack.slice(0, 2).join(', ')} + ${qaStack[0]}\n• Target Timeline: ${timeline}\n• Estimated Budget Bracket: ${budgetBracket}\n\nPlease let me know your availability for a kickoff call or technical review.\n\nBest regards,`;

  return {
    id: `blueprint-${Date.now()}`,
    query,
    title,
    badge,
    category,
    summary,
    skills: {
      frontend: {
        title: 'Frontend Engineering',
        stack: frontendStack,
        details: 'Type-safe reactive UI, responsive viewport optimization, fluid physics-based transitions.',
      },
      qa: {
        title: 'QA & Test Automation',
        stack: qaStack,
        details: 'Self-healing Playwright scripts, CI/CD pipeline triggers, regression coverage for core paths.',
      },
      integration: {
        title: 'API & System Architecture',
        stack: integrationStack,
        details: 'Deterministic request/response lifecycle, secure token handling, network resilience.',
      },
    },
    deliverables,
    milestones,
    estimate: {
      timeline,
      effort,
      budgetBracket,
    },
    emailDraft: {
      toName: 'Duc Anh Nguyen',
      toEmail: 'ngn.ducanhwork@gmail.com',
      from: 'client@example.com',
      subject: `[Project Inquiry] ${title}`,
      body: emailBody,
    },
  };
}
