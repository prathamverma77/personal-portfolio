'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  SiJavascript,
  SiTypescript,
  SiPython,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiRedux,
  SiHtml5,
  SiCss,
  SiNodedotjs,
  SiBun,
  SiExpress,
  SiFastapi,
  SiPostgresql,
  SiMongodb,
  SiMysql,
  SiRedis,
  SiPrisma,
  SiCloudflare,
  SiTurborepo,
  SiJsonwebtokens,
  SiDocker,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
  SiRender,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import { TbApi } from 'react-icons/tb';
import { FiActivity, FiLayers, FiLock, FiRadio, FiShield } from 'react-icons/fi';

const TechIcons: Record<string, React.JSX.Element> = {
  // Programming Languages
  JavaScript: <SiJavascript className="w-4 h-4" />,
  TypeScript: <SiTypescript className="w-4 h-4" />,
  Python: <SiPython className="w-4 h-4" />,
  Java: <FaJava className="w-4 h-4" />,

  // Frontend Engineering
  'React.js': <SiReact className="w-4 h-4" />,
  'Next.js': <SiNextdotjs className="w-4 h-4" />,
  'Tailwind CSS': <SiTailwindcss className="w-4 h-4" />,
  Redux: <SiRedux className="w-4 h-4" />,
  HTML5: <SiHtml5 className="w-4 h-4" />,
  CSS3: <SiCss className="w-4 h-4" />,

  // Backend Engineering
  'Node.js': <SiNodedotjs className="w-4 h-4" />,
  Bun: <SiBun className="w-4 h-4" />,
  'Express.js': <SiExpress className="w-4 h-4" />,
  FastAPI: <SiFastapi className="w-4 h-4" />,
  'REST APIs': <TbApi className="w-4 h-4" />,
  WebSockets: <FiRadio className="w-4 h-4" />,

  // Databases & Storage
  PostgreSQL: <SiPostgresql className="w-4 h-4" />,
  MongoDB: <SiMongodb className="w-4 h-4" />,
  MySQL: <SiMysql className="w-4 h-4" />,
  Redis: <SiRedis className="w-4 h-4" />,
  Prisma: <SiPrisma className="w-4 h-4" />,
  'Cloudflare R2': <SiCloudflare className="w-4 h-4" />,

  // Architecture & Authentication (neutral icons for architectural concepts)
  Monorepo: <FiLayers className="w-4 h-4" />,
  Turborepo: <SiTurborepo className="w-4 h-4" />,
  'Redis Pub/Sub': <FiActivity className="w-4 h-4" />,
  JWT: <SiJsonwebtokens className="w-4 h-4" />,
  'OAuth 2.0': <FiLock className="w-4 h-4" />,
  RBAC: <FiShield className="w-4 h-4" />,

  // Tools & Deployment
  Docker: <SiDocker className="w-4 h-4" />,
  Git: <SiGit className="w-4 h-4" />,
  GitHub: <SiGithub className="w-4 h-4" />,
  Postman: <SiPostman className="w-4 h-4" />,
  Vercel: <SiVercel className="w-4 h-4" />,
  Render: <SiRender className="w-4 h-4" />,
};

const STACK_CATEGORIES = [
  {
    category: 'Programming Languages',
    description: 'Languages used for application development, backend services, and problem-solving.',
    skills: ['JavaScript', 'TypeScript', 'Python', 'Java'],
  },
  {
    category: 'Frontend Engineering',
    description: 'Responsive, component-driven web interfaces and modern frontend applications.',
    skills: ['React.js', 'Next.js', 'Tailwind CSS', 'Redux', 'HTML5', 'CSS3'],
  },
  {
    category: 'Backend Engineering',
    description: 'API development, business logic, authentication, and real-time backend services.',
    skills: ['Node.js', 'Bun', 'Express.js', 'FastAPI', 'REST APIs', 'WebSockets'],
  },
  {
    category: 'Databases & Storage',
    description: 'Relational and document databases, caching, schema design, and object storage.',
    skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Prisma', 'Cloudflare R2'],
  },
  {
    category: 'Architecture & Authentication',
    description: 'Application architecture, inter-service communication, authentication, and access control.',
    skills: ['Monorepo', 'Turborepo', 'Redis Pub/Sub', 'JWT', 'OAuth 2.0', 'RBAC'],
  },
  {
    category: 'Tools & Deployment',
    description: 'Containerization, version control, API testing, and application deployment.',
    skills: ['Docker', 'Git', 'GitHub', 'Postman', 'Vercel', 'Render'],
  },
];

const MyStack = () => {
  return (
    <section id="stack" className="scroll-mt-16 w-full py-16 md:py-24 bg-[var(--background)] text-[var(--foreground)] border-t border-[var(--border)] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="flex flex-col items-center md:items-start text-center md:text-left mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-sm font-semibold tracking-wider uppercase text-[var(--muted-foreground)] mb-2">
            Technologies &amp; Ecosystem
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[var(--foreground)]">
            Tech Stack
          </h2>
        </motion.div>

        {/* Grouped Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {STACK_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.category}
              className="bg-[var(--card)] text-[var(--card-foreground)] border border-[var(--border)] rounded-[var(--radius)] p-6 md:p-8 flex flex-col justify-between shadow-2xs hover:border-[var(--ring)] transition-colors duration-200 relative group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.5, delay: idx * 0.08 },
              }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              whileHover={{ y: -6 }}
            >
              <div>
                <h3 className="text-xl sm:text-2xl font-bold mb-2 text-[var(--foreground)] text-center md:text-left flex items-center justify-center md:justify-start gap-2">
                  <span>{cat.category}</span>
                </h3>
                <p className="text-sm text-[var(--body-text)] mb-6 leading-relaxed text-center md:text-left">
                  {cat.description}
                </p>

                {/* Skill Cards with micro-interactions */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {cat.skills.map((skillName, sIdx) => (
                    <motion.div
                      key={skillName}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{
                        opacity: 1,
                        scale: 1,
                        transition: { duration: 0.3, delay: idx * 0.05 + sIdx * 0.03 },
                      }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.15, ease: 'easeOut' }}
                      whileHover={{ scale: 1.04, y: -2 }}
                      className="group/item relative p-3 rounded-[var(--radius)] bg-[var(--secondary)] border border-[var(--border)] hover:border-[var(--ring)] hover:bg-[var(--accent)] transition-colors duration-150 flex items-center gap-2.5 cursor-default"
                    >
                      <span className="text-[var(--secondary-foreground)] group-hover/item:scale-110 transition-transform duration-200 flex-shrink-0">
                        {TechIcons[skillName] || (
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
                          </svg>
                        )}
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-[var(--secondary-foreground)] truncate" title={skillName}>
                        {skillName}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MyStack;
