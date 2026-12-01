export interface GraveyardProject {
  id: string;
  title: string;
  era: string;
  category: 'Archived' | 'Platform Ban' | 'Architecture Pivot';
  vision: string;
  failReason: string;
  lessons: string;
  stack: string[];
  epitaph: string;
}

export const GRAVEYARD_PROJECTS: GraveyardProject[] = [
  {
    id: 'it-jobs-web',
    title: 'IT Jobs Hub',
    era: '2024 †',
    category: 'Archived',
    vision: 'A curated job board and aggregator for software engineers, filtering listings by verified tech stack and transparent salary ranges.',
    failReason: 'Archived due to crawling overhead. Aggregating listings from external job portals required continuous updates as third-party sites frequently modified DOM structures and added anti-scraping checks. Once tech hiring slowed down, maintaining custom parsers without direct employer integrations took too much maintenance time.',
    lessons: 'Job boards succeed on employer distribution and sales, not web crawling. Without direct API feeds or hiring partnerships, maintaining scraper infrastructure is an endless maintenance sink.',
    stack: ['Next.js', 'TypeScript', 'Cheerio', 'Tailwind CSS', 'PostgreSQL'],
    epitaph: '“Archived when scraper maintenance outpaced daily job listing volume.”',
  },
  {
    id: 'telegram-ops-daemon',
    title: 'Telegram Ops Daemon',
    era: '2024 †',
    category: 'Archived',
    vision: 'A background daemon and Telegram bot designed to trigger deployment scripts, relay CI pipeline alerts, and deliver server health snapshots into team chat channels.',
    failReason: 'Archived due to execution and daemon media constraints. Several legacy operational scripts produced non-standard terminal outputs incompatible with quiet execution. More critically, the background daemon process struggled with reliable multi-part media uploads—streaming image previews and screenshot captures through Telegram’s bot API frequently timed out or blocked the single-threaded event loop.',
    lessons: 'Chat bots are great for brief status notifications and interactive toggles, but poor candidates for media-heavy asset pipelines. Isolate artifact storage on external object stores and keep chat bots strictly for text alerts and status links.',
    stack: ['Python', 'python-telegram-bot', 'FastAPI', 'AsyncIO', 'Shell'],
    epitaph: '“Archived when daemon media uploads repeatedly blocked status dispatches.”',
  },
  {
    id: 'auto-video-uploader',
    title: 'Video Auto-Publisher',
    era: '2025 †',
    category: 'Platform Ban',
    vision: 'An automated scheduling and publishing pipeline designed to render, tag, and publish short-form video assets across video platforms via browser automation.',
    failReason: 'Killed by platform account bans. Video platforms actively inspect browser runtime fingerprints (Canvas noise, WebGL vendor strings, automation flags) and flag non-human interaction timings. Test accounts suffered repeated CAPTCHA challenges, shadowbans, and permanent suspensions within days of scheduled publishing.',
    lessons: 'Building on platforms without public upload APIs is a fragile, losing game against anti-bot heuristics. Reverse-engineering web upload endpoints inevitably results in wholesale account termination.',
    stack: ['Node.js', 'Puppeteer', 'FFmpeg', 'Docker', 'Fingerprint-Suite'],
    epitaph: '“Terminated by platform anti-automation heuristics and device shadowbans.”',
  },
  {
    id: 'instant-whiteboard-canvas',
    title: 'Instant Whiteboard Canvas',
    era: '2025 †',
    category: 'Architecture Pivot',
    vision: 'A zero-login, link-shareable infinite whiteboard for developers to sketch architecture layouts in real time at 60fps.',
    failReason: 'The prototype relied on naive path broadcasting over WebSockets. Once more than three users panned and drew simultaneously, concurrent stroke ordering collapsed without a proper CRDT implementation, and rendering 10,000 unindexed vector points pegged the client CPU at 100%.',
    lessons: 'Drawing paths on Canvas takes an afternoon; synchronizing thousands of simultaneous vector strokes across network latency requires dedicated spatial data structures (QuadTree) from day one.',
    stack: ['Canvas API', 'TypeScript', 'WebSockets', 'Framer Motion', 'CRDT'],
    epitaph: '“Smooth on localhost; collapsed the moment three connections shared the room.”',
  },
];
