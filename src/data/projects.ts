import { Project } from '../types/portfolio';

export const projectsData: Project[] = [
  {
    id: 'mafia-game',
    title: 'NightCrawler: Live Multiplayer Voice Game',
    subtitle:
      'Online Mafia game with live voice, built and launched solo with Claude Code. Live on Android.',
    status: 'Live in production',
    context:
      'A full product, not a demo: Android client, real-time game server, voice channels, in-game shop, admin panel, and an automated bot fleet that plays full games for testing. One person delivered what is usually a multi-team product, with 3,000+ commits landed through reviewed pull requests.',
    role: 'Founder & solo engineer, using Claude Code as the engineering team across four repositories.',
    technologies: [
      'Claude Code',
      'Kotlin',
      'Jetpack Compose',
      'NestJS',
      'Socket.IO',
      'mediasoup',
      'Redis',
      'MongoDB',
    ],
    links: [
      {
        label: 'Visit NightCrawler (mafia-nightcrawler.cam)',
        url: 'https://mafia-nightcrawler.cam',
        isPrimary: true,
      },
    ],
    media: [
      {
        type: 'image',
        src: './nightcrawler.webp',
        alt: 'NightCrawler gameplay screenshots: day talk, voting, and night actions',
        caption: 'NightCrawler on Android: day discussion, voting, and night actions.',
      },
    ],
  },
  {
    id: 'amnet',
    title: 'AMNET Zero-Trust Network Platform',
    subtitle:
      'Real-time control and monitoring panel for the AMNET zero-trust cybersecurity product (amnet.ir) at Amnesh.',
    context:
      'AMNET (amnet.ir) is an enterprise zero-trust networking platform enabling network administrators to monitor device relationships, security policies, and infrastructure state in real time.',
    role: 'Engineer on real-time state streaming, device monitoring, and the control panel.',
    technologies: ['React', 'Material UI', 'NATS', 'JetStream', 'Docker', 'Playwright'],
    links: [
      {
        label: 'View AMNET Product Website (amnet.ir)',
        url: 'https://amnet.ir',
        isPrimary: true,
      },
    ],
    media: [
      {
        type: 'image',
        src: './amnet.webp',
        alt: 'AMNET Dashboard Screenshot',
        caption: 'Sanitized AMNET zero-trust dashboard preview.',
      },
    ],
  },
  {
    id: 'react-highlight-within',
    title: 'react-highlight-within',
    subtitle: 'Open-source React package published on npm for dynamic text highlighting.',
    context:
      'Lightweight React component published on npm that overlays dynamic text highlights over input and textarea fields with zero dependencies and custom regex rule support.',
    role: 'Author & Maintainer',
    technologies: ['React', 'TypeScript', 'npm', 'Vite', 'Vitest'],
    links: [
      {
        label: 'View on npm',
        url: 'https://www.npmjs.com/package/react-highlight-within',
        isPrimary: true,
      },
    ],
    hasInteractiveDemo: true,
    codeSnippet: `npm install react-highlight-within`,
  },
  {
    id: 'faraz-sms',
    title: 'Faraz SMS Panel',
    subtitle: 'React operational interface for managing high-volume SMS gateway services.',
    context:
      'Management interface for dispatching, filtering, and scheduling high-volume SMS gateway services.',
    role: 'Frontend Engineer modernizing operational workflows and API components.',
    technologies: ['React', 'TypeScript', 'Material UI', 'REST APIs', 'PostgreSQL'],
    links: [
      {
        label: 'View Faraz SMS Website (farazsms.com)',
        url: 'https://farazsms.com/',
        isPrimary: true,
      },
    ],
  },
];
