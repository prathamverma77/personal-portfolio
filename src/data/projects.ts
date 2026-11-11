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
    title: 'AnonBox — Anonymous Messaging App',
    subtitle: 'Full-Stack Application',
    description:
      'A full-stack web application that allows users to receive and send messages anonymously with secure backend API integration, message management, and database storage.',
    tags: ['Next.js', 'React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Vercel'],
    githubUrl: 'https://github.com/prathamverma77/anonbox',
    liveUrl: 'https://anonbox-ruby.vercel.app/',
  },
  {
    id: 2,
    title: 'MatchEngine — Deterministic ATS Alignment Engine',
    subtitle: 'Resume & Career Alignment',
    description:
      'A hybrid "Sensor vs. Governor" ATS engine pairing Groq LPU & Gemini Flash extraction (with local regex fallback) alongside a deterministic 3-tier scoring core, date-interval chronology parser, hardened APIs, and a <1ms "What-If" ROI simulator.',
    highlights: [
      'Architected a hybrid "Sensor vs. Governor" ATS pipeline using Groq LPU and Gemini Flash for structured JSON extraction alongside deterministic 3-tier skill weighting and dealbreaker gates.',
      'Eliminated single-provider downtime risks with a 3-tier cascade fallback (Groq → Gemini → Local Regex Taxonomy) for uninterrupted document analysis.',
      'Engineered date-interval chronology algorithms normalizing contiguous and overlapping job tenures month-by-month while isolating academic degree dates.',
      'Hardened production endpoints with a sliding-window IP rate limiter (10 req/min), multi-proxy IP resolution, and strict payload caps against PDF bombs.',
      'Built an interactive client-side "What-If" simulator computing marginal ROI scores in <1ms, backed by a 70-test verification suite.',
    ],
    tags: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind v4', 'Groq SDK', 'Google Gemini', 'Mammoth', 'Turbopack'],
    liveUrl: 'https://resume-vs-jd-zeta.vercel.app/',
    githubUrl: 'https://github.com/prathamverma77/resume-vs-jd',
    featured: true,
  },
  {
    id: 3,
    title: 'Personal Developer Portfolio',
    subtitle: 'Live Portfolio Website',
    description:
      'A modern, high-performance personal portfolio built with Next.js & Tailwind CSS to showcase developer experience, live client work, and engineering technical stack.',
    tags: ['Next.js', 'TypeScript', 'React.js', 'Tailwind CSS', 'Vercel'],
    githubUrl: 'https://github.com/prathamverma77/personal-portfolio',
    liveUrl: 'https://pratham-portfolio-sooty.vercel.app/',
  },
];

