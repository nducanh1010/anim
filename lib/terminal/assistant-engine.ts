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
    badge: 'Core',
    desc: 'Web applications built with React/Next.js, Vue/Nuxt, or Angular. Focused on clean layouts, speed, and smooth UI transitions.',
    skills: ['React 19 / Next.js 15', 'Vue 3 / Nuxt 3', 'Angular 18', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    id: 'qa',
    name: '2. QA & Test Automation',
    badge: 'Testing',
    desc: 'End-to-end automation with Playwright and Cypress. Reliable test suites that catch bugs before deploy and run clean in CI.',
    skills: ['Playwright', 'Cypress', 'Postman / REST Assured', 'CI/CD Pipelines', 'Regression Testing'],
  },
  {
    id: 'integration',
    name: '3. API & Systems',
    badge: 'Integration',
    desc: 'Connecting frontends to REST, GraphQL, or WebSocket backends, with auth and error recovery that keep the user session intact.',
    skills: ['REST & GraphQL', 'WebSockets', 'OAuth / Auth0', 'Performance Profiling', 'Webhooks'],
  },
];

export const FEATURED_PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'spatial-os',
    title: 'Spatial Studio OS',
    category: 'Interactive Desktop Interface',
    problem: 'Single-page portfolio websites often feel repetitive and give visitors little reason to stick around.',
    solution: 'Built a browser desktop environment with draggable windows, a dock, and concurrent multitasking.',
    result: 'Visitors stay three times longer and explore projects directly inside window previews.',
    tech: ['Next.js 15', 'Framer Motion', 'Three.js / WebGL', 'Tailwind CSS'],
    link: 'https://anhnd.studio',
  },
  {
    id: 'kinetic-type',
    title: 'Kinetic Variable Typography',
    category: 'Typography & Motion Engine',
    problem: 'Web text rarely reacts to pointer movement or speed in an expressive way.',
    solution: 'Built a motion engine that interpolates variable font weight and optical size using physics-based spring easing.',
    result: 'Runs at 60fps across viewports with zero noticeable input delay.',
    tech: ['Variable Fonts', 'Canvas API', 'Spring Physics', 'TypeScript'],
  },
  {
    id: 'qa-automation-framework',
    title: 'Fintech Test Suite & Regression Matrix',
    category: 'QA Automation',
    problem: 'Manual testing across payment flows took four days before every production release.',
    solution: 'Built automated Playwright test suites covering checkout, payment fallbacks, and webhook responses in GitHub Actions.',
    result: 'Cut regression runs to 45 minutes and caught broken flows before they reached production.',
    tech: ['Playwright', 'TypeScript', 'GitHub Actions', 'Postman CLI'],
  },
];

export const INITIAL_GREETING_MESSAGE: ChatMessage = {
  id: 'msg-welcome',
  sender: 'bot',
  text: "Hi, I'm Anh's assistant.",
  type: 'quick-pills',
  timestamp: Date.now(),
};

export const PRESET_PROMPTS = [
  {
    label: 'Next.js App + Playwright Testing',
    prompt: 'Build a Next.js dashboard with automated Playwright end-to-end tests.',
    category: 'Fullstack App',
  },
  {
    label: 'Angular App + API Integration',
    prompt: 'Build an Angular portal with REST API integration and role-based permissions.',
    category: 'Enterprise App',
  },
  {
    label: 'Test Automation for Existing App',
    prompt: 'Set up an automated testing suite with Playwright and GitHub Actions for our current web app.',
    category: 'QA Testing',
  },
];

/**
 * Intelligent Blueprint & Skills Generator:
 * Breaks down project requirements and prepares an actionable proposal.
 */
export function generateProjectBlueprint(query: string): ProjectBlueprint {
  const q = query.toLowerCase();

  const isAngular = q.includes('angular');
  const isNuxt = q.includes('nuxt') || q.includes('vue');
  const isQAOnly = (q.includes('qa') || q.includes('test') || q.includes('automation')) && !q.includes('build') && !q.includes('develop');
  const isEnterprise = q.includes('enterprise') || q.includes('portal') || q.includes('crm') || q.includes('admin');
  const isEcom = q.includes('shop') || q.includes('e-com') || q.includes('store') || q.includes('market');

  let title = 'Web Application with Automated Testing';
  let category = 'Frontend & QA Engineering';
  let badge = 'Full Scope';
  let frontendStack = ['Next.js 15 (React 19)', 'Tailwind CSS', 'Framer Motion', 'TypeScript'];
  let qaStack = ['Playwright E2E', 'TypeScript', 'GitHub Actions CI', 'Regression Suite'];
  let integrationStack = ['REST / GraphQL APIs', 'OAuth / Session Auth', 'Webhooks'];
  let timeline = '2 to 3 weeks';
  let effort = '70 to 90 engineering hours';
  let budgetBracket = '$2,800 – $4,500';

  if (isQAOnly) {
    title = 'Automated Test Suite with Playwright';
    category = 'QA Testing & CI';
    badge = 'QA Automation';
    frontendStack = ['Component Visual Checks', 'Storybook / Vite Test', 'DOM Assertions'];
    qaStack = ['Playwright E2E Suite', 'Page Object Model', 'Cross-browser Matrix', 'GitHub Actions'];
    integrationStack = ['Postman / Newman CLI', 'API Health Check Webhooks', 'Slack / Discord Alerts'];
    timeline = '1 to 2 weeks';
    effort = '40 to 55 engineering hours';
    budgetBracket = '$1,800 – $2,800';
  } else if (isAngular) {
    title = 'Angular 18 Enterprise Portal';
    category = 'Angular & QA';
    badge = 'Enterprise UI';
    frontendStack = ['Angular 18 (Signals & Standalone)', 'Tailwind CSS', 'RxJS', 'TypeScript'];
    qaStack = ['Playwright & Cypress Suite', 'Integration Tests', 'Smoke Regression'];
    integrationStack = ['REST API Client', 'Role-Based Access Control', 'WebSockets'];
    timeline = '3 to 4 weeks';
    effort = '100 to 130 engineering hours';
    budgetBracket = '$3,800 – $6,000';
  } else if (isNuxt) {
    title = 'Nuxt 3 Web Application';
    category = 'Vue / Nuxt Engineering';
    badge = 'Nuxt 3';
    frontendStack = ['Nuxt 3 (SSR/SSG)', 'Vue 3 Composition API', 'Pinia', 'Tailwind CSS'];
    qaStack = ['Playwright E2E', 'Vitest Component Tests', 'Lighthouse Audits'];
    integrationStack = ['Serverless API Routes', 'Edge Caching', 'Third-party APIs'];
    timeline = '2 to 3 weeks';
    effort = '65 to 85 engineering hours';
    budgetBracket = '$2,600 – $4,200';
  } else if (isEnterprise || isEcom) {
    title = isEcom ? 'E-Commerce Platform' : 'Operations & Analytics Dashboard';
    category = 'Web Application';
    badge = 'Full Scope';
    frontendStack = ['Next.js 15 App Router', 'Tailwind CSS', 'Kokonut UI', 'Radix Primitives'];
    qaStack = ['Playwright E2E (Checkout & Critical Flows)', 'Regression Matrix', 'Automated Smoke Tests'];
    integrationStack = ['Payment Gateway / Stripe', 'Transactional Webhooks', 'Error Monitoring'];
    timeline = '3 to 4 weeks';
    effort = '95 to 120 engineering hours';
    budgetBracket = '$3,500 – $5,500';
  }

  const deliverables = [
    'Responsive, accessible web UI with fast load times and clean motion',
    'Automated Playwright test suite covering all core user flows',
    'API integration layer with clear error handling and retry logic',
    'GitHub Actions CI workflow running tests on every pull request',
  ];

  const milestones: MilestoneItem[] = [
    {
      phase: 'Phase 1: Architecture & UI Foundation',
      duration: 'Week 1',
      deliverable: 'Layout, core components, and navigation structure.',
    },
    {
      phase: 'Phase 2: User Flows & API Integration',
      duration: 'Week 2',
      deliverable: 'Authentication, main workflows, and backend API connections.',
    },
    {
      phase: 'Phase 3: QA Automation & Polish',
      duration: isQAOnly ? 'Week 2' : 'Week 3',
      deliverable: 'End-to-end test suites, regression check, and deployment setup.',
    },
  ];

  const summary = `Proposal based on your requirements: "${query}". Built with a focus on code clarity, responsive design, and test coverage.`;

  const emailBody = `Hi Anh,\n\nI'd like to discuss a project:\n\n• Project: ${title}\n• What I need: ${query}\n• Suggested Stack: ${frontendStack.slice(0, 2).join(', ')} + ${qaStack[0]}\n• Timeline: ${timeline}\n• Budget Range: ${budgetBracket}\n\nLet me know if you're open for this and when we can talk.\n\nThanks,`;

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
        details: 'Type-safe UI components, responsive layouts, and smooth micro-interactions.',
      },
      qa: {
        title: 'QA & Test Automation',
        stack: qaStack,
        details: 'Automated Playwright suites, CI integration, and regression checks on key user paths.',
      },
      integration: {
        title: 'API & Systems',
        stack: integrationStack,
        details: 'Clean request handling, token management, and resilient network fallbacks.',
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
      toName: 'Nguyễn Đức Anh',
      toEmail: 'ngn.ducanhwork@gmail.com',
      from: 'client@example.com',
      subject: `[Project Inquiry] ${title}`,
      body: emailBody,
    },
  };
}
