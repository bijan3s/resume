import { AboutInfo } from '../types/portfolio';

export const aboutData: AboutInfo = {
  bio: [
    'I build software with Claude Code as my engineering team. Instead of typing every line, I set up the project rules, skills, subagents, and test loops so Claude Code can plan, build, and verify features in parallel while I make the architecture and product decisions.',
    'The result: products that normally need a team and months, delivered by one engineer in days or weeks, with tests included. 3+ years of production experience across real-time platforms, cybersecurity dashboards, voice, and mobile. Based in London, UK, and working with clients worldwide through Upwork and Contra.',
  ],
  education: {
    degree: 'Bachelor of Science in Mechanical Engineering',
    institution: 'Ferdowsi University of Mashhad',
    period: '2016 – 2021',
    highlights: [
      'Ranked 578 in the national university entrance exam (Konkur).',
      'Completed computational engineering and programming coursework.',
    ],
  },
  languages: [
    { name: 'English', proficiency: 'Professional working proficiency' },
    { name: 'Persian', proficiency: 'Native' },
  ],
};
