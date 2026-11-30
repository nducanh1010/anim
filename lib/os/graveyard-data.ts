export interface GraveyardProject {
  id: string;
  title: string;
  era: string;
  category: 'No PMF' | 'Scope Creep' | 'Overengineering' | 'Economic Death';
  vision: string;
  failReason: string;
  lessons: string;
  stack: string[];
  epitaph: string;
}

export const GRAVEYARD_PROJECTS: GraveyardProject[] = [
  {
    id: 'crypto-arbitrage-bot',
    title: 'FlashSwap Arbitrage Bot',
    era: '2023 †',
    category: 'Economic Death',
    vision: 'A flashloan bot scanning Uniswap and Sushiswap to capture micro price discrepancies with zero upfront collateral.',
    failReason: 'MEV searchers and bots frontran every transaction in the public mempool. Spent 0.35 ETH (~$750) purely on failed gas fees in one night.',
    lessons: 'Without private RPC relays, public mempool transactions always get frontrun by MEV bots.',
    stack: ['Solidity', 'Ethers.js', 'Flashloans', 'Hardhat', 'Alchemy'],
    epitaph: '“Burned on gas fees before completing a single trade.”',
  },
  {
    id: 'omnitask-ai',
    title: 'OmniTask AI Life OS',
    era: '2024 †',
    category: 'No PMF',
    vision: 'An AI assistant that reads calendar events, emails, and Apple Health data to schedule a daily routine.',
    failReason: 'OpenAI GPT-4 token costs exceeded $85/month for 6 test users. Users also found typing daily prompts much slower than using a calendar or paper notebook.',
    lessons: 'A chat interface was the wrong UX for daily planning; simple toggles and lists work much faster.',
    stack: ['Next.js 14', 'LangChain', 'OpenAI API', 'Supabase', 'Tailwind'],
    epitaph: '“High API costs, zero paying users.”',
  },
  {
    id: 'voxel-world-3d',
    title: 'VoxelCraft WebGL Sandbox',
    era: '2024 †',
    category: 'Overengineering',
    vision: 'A browser-based multiplayer voxel world with dynamic lighting, procedural cave generation, and WebRTC peer sync.',
    failReason: 'Naive meshing caused heavy memory leaks. Exploring past 16 render distance hit 4.2GB of client RAM and crashed browser tabs.',
    lessons: 'Per-frame mesh allocations trigger frequent garbage collection pauses. Large browser scenes need InstancedBufferGeometry and off-thread meshing in Web Workers.',
    stack: ['Three.js', 'WebAudio API', 'WebRTC', 'TypeScript', 'GLSL'],
    epitaph: '“Crashed tabs on memory leaks.”',
  },
  {
    id: 'devsnippet-social',
    title: 'CodePoetry Social',
    era: '2025 †',
    category: 'Scope Creep',
    vision: 'A minimalist social platform where developers share self-contained code snippets under 10 lines of syntax-highlighted code.',
    failReason: 'Spent 4 months tweaking micro-interactions, syntax parsers, and like-button animations. When launched, visitors read or copied snippets without creating accounts or interacting.',
    lessons: 'Micro-interactions don’t create distribution. Developers wanted quick code lookups, not another feed to comment on.',
    stack: ['React 19', 'Framer Motion', 'PrismJS', 'PostgreSQL', 'WebSockets'],
    epitaph: '“Polished animations for an empty feed.”',
  },
];
