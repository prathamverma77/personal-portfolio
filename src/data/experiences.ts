export interface Experience {
  id: number;
  role: string;
  employmentType: 'Full-time' | 'Internship';
  company: string;
  period: string;
  responsibilities: string[];
  skills: string[];
}

export const EXPERIENCES: Experience[] = [
  {
    id: 1,
    role: 'Full-Stack Developer',
    employmentType: 'Full-time',
    company: 'Aronix Web Technology',
    period: 'May 2026 – Present',
    responsibilities: [
      'Engineered full-stack applications using Next.js, TypeScript, and FastAPI, translating complex business requirements into frontend and backend modules.',
      'Developed a multi-role platform with interconnected user workflows, role-based access control, approval mechanisms, and order management.',
      'Consolidated 5 client websites into a unified backend architecture with company-specific data isolation and centralized administration.',
      'Designed database schemas, implemented RESTful APIs, integrated third-party services, and resolved production-level issues.',
    ],
    skills: [
      'Next.js',
      'TypeScript',
      'Python',
      'FastAPI',
      'MongoDB',
      'REST APIs',
      'RBAC',
      'Backend Architecture',
    ],
  },
  {
    id: 2,
    role: 'Full-Stack Developer',
    employmentType: 'Internship',
    company: 'Concept Power',
    period: 'February 2026 – April 2026',
    responsibilities: [
      'Developed and delivered responsive, component-driven web applications using React.js for diverse client requirements.',
      'Implemented backend modules and RESTful APIs using Node.js, Express.js, and MongoDB to support e-commerce functionalities.',
      'Integrated frontend interfaces with backend services and contributed to application testing, debugging, and deployment workflows.',
    ],
    skills: [
      'React.js',
      'JavaScript',
      'Node.js',
      'Express.js',
      'MongoDB',
      'REST APIs',
      'Git',
    ],
  },
  {
    id: 3,
    role: 'Full-Stack Developer',
    employmentType: 'Internship',
    company: 'VSIT Coding Institute',
    period: 'October 2025 – January 2026',
    responsibilities: [
      'Translated client requirements into responsive, multi-page websites using React.js and WordPress, ensuring consistent layouts across devices.',
      'Managed website customization, frontend debugging, and deployment of client-facing web applications.',
    ],
    skills: [
      'React.js',
      'JavaScript',
      'WordPress',
      'HTML',
      'CSS',
      'Deployment',
    ],
  },
];
