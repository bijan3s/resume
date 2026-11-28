export interface StarSkill {
  name: string;
  category: string;
  rating: number; // 1 to 5 stars
}

export const starSkillsData: StarSkill[] = [
  {
    name: 'Claude Code (agents, subagents, skills, hooks, MCP)',
    category: 'AI Engineering',
    rating: 5,
  },
  { name: 'Rapid Prototyping & MVP Delivery', category: 'Delivery', rating: 5 },
  { name: 'TypeScript, Node.js & NestJS', category: 'Backend', rating: 5 },
  {
    name: 'Real-Time Systems (Socket.IO, NATS, WebSockets)',
    category: 'Real-Time Systems',
    rating: 5,
  },
  {
    name: 'Automated Testing (Playwright, Jest, Vitest, bot fleets)',
    category: 'Quality Assurance',
    rating: 5,
  },
  { name: 'Android (Kotlin, Jetpack Compose) & React Native', category: 'Mobile', rating: 4 },
  { name: 'Voice & Media Streaming (mediasoup)', category: 'Media', rating: 4 },
  { name: 'React, Next.js & Admin Panels', category: 'Web Apps', rating: 4 },
  { name: 'Databases (MongoDB, PostgreSQL, Redis)', category: 'Databases', rating: 4 },
  { name: 'Docker, Grafana & Observability', category: 'DevOps & Tooling', rating: 4 },
];
