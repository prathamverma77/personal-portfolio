export interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  highlights?: string[];
  tags: string[];
  githubUrl?: string;
  liveUrl: string;
  featured?: boolean;
}

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'FlowBoard — Real-Time Project Management Platform',
    subtitle: 'Real-Time Systems & Full-Stack Engineering',
    description:
      'A collaborative project management platform built using a Turborepo monorepo architecture, with independently deployed frontend, REST API, and WebSocket services backed by a shared database package.',
    highlights: [
      'Monorepo architecture with three independently deployed applications.',
      'Real-time collaboration powered by WebSockets and Redis Pub/Sub.',
      'Shared database package using Prisma and PostgreSQL.',
      'JWT authentication and Google OAuth integration.',
      'Docker-based backend and WebSocket deployments.',
    ],
    tags: [
      'React.js',
      'TypeScript',
      'Vite',
      'Bun',
      'PostgreSQL',
      'Prisma',
      'Redis',
      'WebSockets',
      'Docker',
      'Turborepo',
    ],
    githubUrl: 'https://github.com/prathamverma77/Flowboard',
    liveUrl: 'https://flowboard-five-kappa.vercel.app/',
    featured: true,
  },
  {
    id: 2,
    title: 'MatchEngine — ATS Resume & Career Alignment Engine',
    subtitle: 'AI Integration & Document Processing',
    description:
      'An AI-assisted resume analysis platform that evaluates resume compatibility against job descriptions through structured document extraction, deterministic weighted scoring, and technical skill-gap analysis.',
    highlights: [
      'Hybrid AI-assisted extraction and deterministic scoring architecture.',
      'PDF and DOCX resume parsing.',
      'Weighted compatibility scoring and requirement matching.',
      'Technical skill-gap and experience alignment analysis.',
      'Groq and Gemini integration for structured data extraction.',
    ],
    tags: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'Groq SDK',
      'Google Gemini',
      'Mammoth',
      'PDF Parsing',
    ],
    liveUrl: 'https://resume-vs-jd-zeta.vercel.app/',
    githubUrl: 'https://github.com/prathamverma77/resume-vs-jd',
    featured: true,
  },
  {
    id: 3,
    title: 'AnonBox — Anonymous Messaging Platform',
    subtitle: 'Full-Stack · Security & AI',
    description:
      'Hardened anonymous messaging platform with email OTP verification, streamed AI message prompts, rate limiting, and brute-force protection across shareable user links.',
    tags: [
      'Next.js 16',
      'TypeScript',
      'MongoDB',
      'NextAuth',
      'Groq AI',
      'Tailwind CSS',
      'Zod',
    ],
    githubUrl: 'https://github.com/prathamverma77/anonbox',
    liveUrl: 'https://anonbox-ruby.vercel.app/',
    featured: true,
  },
];
