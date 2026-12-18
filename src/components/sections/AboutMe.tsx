'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FiCode, FiServer, FiDatabase } from 'react-icons/fi';

const HIGHLIGHT_POINTS = [
  {
    icon: <FiCode className="text-base text-sky-700 dark:text-sky-400" />,
    title: 'Full-Stack Engineering',
    desc: 'Next.js, React, TypeScript',
  },
  {
    icon: <FiServer className="text-base text-emerald-700 dark:text-emerald-400" />,
    title: 'Backend & Real-Time Systems',
    desc: 'Node.js, FastAPI, WebSockets, Redis',
  },
  {
    icon: <FiDatabase className="text-base text-amber-700 dark:text-amber-400" />,
    title: 'Databases & Infrastructure',
    desc: 'PostgreSQL, MongoDB, Docker',
  },
];

const AboutMe = () => {
  return (
    <section id="about" className="scroll-mt-16 w-full py-16 md:py-24 bg-[var(--section-alt)] text-[var(--foreground)] border-t border-[var(--border)] overflow-hidden">
      {/* 2-Column Responsive Layout Grid */}
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1fr_1.12fr] gap-10 lg:gap-12 items-center">
        {/* Left Column: Developer Overview & Technical Scope */}
        <motion.div
          className="flex flex-col items-center md:items-start text-center md:text-left space-y-4"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <span className="text-sm font-semibold tracking-wider uppercase text-[var(--muted-foreground)]">
            Background &amp; Mindset
          </span>

          {/* Section Heading */}
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-2 text-[var(--foreground)]">
            About Me
          </h2>

          {/* Paragraph 1 */}
          <p className="text-base md:text-lg text-[var(--body-text)] leading-relaxed">
            I am a <span className="text-[var(--foreground)] font-semibold">Software Engineer</span> specializing in full-stack development, with professional experience building and deploying web applications across frontend and backend systems.
          </p>

          {/* Paragraph 2 */}
          <p className="text-base md:text-lg text-[var(--body-text)] leading-relaxed">
            My work involves developing REST APIs, designing database schemas, implementing authentication and authorization, integrating third-party services, and translating complex business requirements into functional applications.
          </p>

          {/* Paragraph 3 */}
          <p className="text-base md:text-lg text-[var(--body-text)] leading-relaxed">
            I have worked on multi-role platforms, centralized backend architectures, and real-time collaborative systems using technologies such as{' '}
            <span className="text-[var(--foreground)] font-medium">Next.js, TypeScript, FastAPI, Node.js, PostgreSQL, MongoDB, Redis,</span> and{' '}
            <span className="text-[var(--foreground)] font-medium">Docker</span>.
          </p>

          {/* Paragraph 4 */}
          <p className="text-base md:text-lg text-[var(--body-text)] leading-relaxed">
            I am particularly interested in <span className="text-[var(--foreground)] font-semibold underline decoration-[var(--border)] underline-offset-4">backend engineering, system design, database architecture</span>, and building reliable software systems. I continuously strengthen my engineering fundamentals while developing practical applications.
          </p>

          {/* Interactive Feature Highlight Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full pt-4">
            {HIGHLIGHT_POINTS.map((point, idx) => (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.4, delay: 0.2 + idx * 0.1 },
                }}
                viewport={{ once: true }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="p-3.5 rounded-[var(--radius)] bg-[var(--card)] border border-[var(--border)] shadow-2xs hover:border-[var(--ring)] transition-colors duration-200 text-left flex flex-col gap-1 cursor-default group"
              >
                <div className="p-2 w-fit rounded-md bg-[var(--secondary)] border border-[var(--border)]/60 group-hover:scale-110 transition-transform">
                  {point.icon}
                </div>
                <h4 className="text-xs font-bold text-[var(--foreground)] mt-1">{point.title}</h4>
                <p className="text-[11px] text-[var(--body-text)] leading-snug">{point.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Visual Workspace IDE Code Panel */}
        <motion.div
          className="flex justify-center items-center relative w-full"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
        >
          {/* Subtle Ambient Glow behind the IDE (dark mode only) */}
          <div className="hidden dark:block absolute -inset-4 rounded-2xl bg-[radial-gradient(circle_at_center,var(--primary)/0.08_0%,transparent_70%)] blur-2xl pointer-events-none" />

          <motion.div
            whileHover={{ y: -6 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="w-full rounded-[var(--radius)] bg-[var(--card)] border border-[var(--border)] shadow-sm dark:shadow-2xl overflow-hidden font-mono text-sm group hover:border-[var(--ring)] transition-colors duration-200 relative z-10 flex flex-col md:min-h-[440px] lg:min-h-[480px]"
          >
            {/* IDE Window Titlebar with Mac-style controls & active tab */}
            <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 bg-[var(--secondary)] border-b border-[var(--border)] text-xs">
              {/* Window Action Dots */}
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              </div>
              {/* Active Tab Badge */}
              <div className="flex items-center gap-2 px-3 py-1 rounded bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)] font-medium text-xs shadow-2xs">
                <span className="text-sky-700 dark:text-sky-400 font-bold">TS</span> pratham.ts
              </div>
              {/* File Encoding / Live Status Dot */}
              <div className="flex items-center gap-1.5 text-[11px] text-[var(--muted-foreground)] font-sans font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                UTF-8
              </div>
            </div>

            {/* Code Body Container with Line Numbers & High-Contrast Syntax */}
            <div className="flex-1 flex items-center p-5 sm:p-7 md:p-8 overflow-x-auto leading-7 sm:leading-8 text-xs sm:text-[13px] md:text-sm">
              <div className="flex gap-4 sm:gap-5 min-w-max">
                {/* Line Numbers Sidebar */}
                <div className="select-none text-[var(--muted-foreground)]/75 text-right space-y-1.5 font-mono">
                  <div>1</div>
                  <div>2</div>
                  <div>3</div>
                  <div>4</div>
                  <div>5</div>
                  <div>6</div>
                  <div>7</div>
                  <div>8</div>
                  <div>9</div>
                </div>

                {/* TypeScript Code Representation */}
                <div className="space-y-1.5 font-mono whitespace-nowrap">
                  <div>
                    <span className="text-indigo-700 dark:text-indigo-400 font-semibold">const</span>{' '}
                    <span className="text-[var(--foreground)] font-semibold">developer</span>{' '}
                    <span className="text-[var(--muted-foreground)]">=</span>{' '}
                    <span className="text-amber-700 dark:text-amber-400">&#123;</span>
                  </div>
                  <div className="pl-4">
                    <span className="text-sky-700 dark:text-sky-400 font-medium">role:</span>{' '}
                    <span className="text-emerald-700 dark:text-emerald-400 font-medium">&quot;Software Engineer&quot;</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-sky-700 dark:text-sky-400 font-medium">specialization:</span>{' '}
                    <span className="text-emerald-700 dark:text-emerald-400 font-medium">&quot;Full-Stack Development&quot;</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-sky-700 dark:text-sky-400 font-medium">frontend:</span>{' '}
                    <span className="text-amber-700 dark:text-amber-400">[</span>
                    <span className="text-emerald-700 dark:text-emerald-400 font-medium">&quot;Next.js&quot;</span>,{' '}
                    <span className="text-emerald-700 dark:text-emerald-400 font-medium">&quot;React&quot;</span>,{' '}
                    <span className="text-emerald-700 dark:text-emerald-400 font-medium">&quot;TypeScript&quot;</span>
                    <span className="text-amber-700 dark:text-amber-400">]</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-sky-700 dark:text-sky-400 font-medium">backend:</span>{' '}
                    <span className="text-amber-700 dark:text-amber-400">[</span>
                    <span className="text-emerald-700 dark:text-emerald-400 font-medium">&quot;Node.js&quot;</span>,{' '}
                    <span className="text-emerald-700 dark:text-emerald-400 font-medium">&quot;FastAPI&quot;</span>,{' '}
                    <span className="text-emerald-700 dark:text-emerald-400 font-medium">&quot;Bun&quot;</span>
                    <span className="text-amber-700 dark:text-amber-400">]</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-sky-700 dark:text-sky-400 font-medium">databases:</span>{' '}
                    <span className="text-amber-700 dark:text-amber-400">[</span>
                    <span className="text-emerald-700 dark:text-emerald-400 font-medium">&quot;PostgreSQL&quot;</span>,{' '}
                    <span className="text-emerald-700 dark:text-emerald-400 font-medium">&quot;MongoDB&quot;</span>,{' '}
                    <span className="text-emerald-700 dark:text-emerald-400 font-medium">&quot;Redis&quot;</span>
                    <span className="text-amber-700 dark:text-amber-400">]</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-sky-700 dark:text-sky-400 font-medium">tools:</span>{' '}
                    <span className="text-amber-700 dark:text-amber-400">[</span>
                    <span className="text-emerald-700 dark:text-emerald-400 font-medium">&quot;Docker&quot;</span>,{' '}
                    <span className="text-emerald-700 dark:text-emerald-400 font-medium">&quot;Turborepo&quot;</span>,{' '}
                    <span className="text-emerald-700 dark:text-emerald-400 font-medium">&quot;Git&quot;</span>
                    <span className="text-amber-700 dark:text-amber-400">]</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-sky-700 dark:text-sky-400 font-medium">interests:</span>{' '}
                    <span className="text-amber-700 dark:text-amber-400">[</span>
                    <span className="text-emerald-700 dark:text-emerald-400 font-medium">&quot;Backend Engineering&quot;</span>,{' '}
                    <span className="text-emerald-700 dark:text-emerald-400 font-medium">&quot;System Design&quot;</span>
                    <span className="text-amber-700 dark:text-amber-400">]</span>
                  </div>
                  <div>
                    <span className="text-amber-700 dark:text-amber-400">&#125;</span>;
                    {/* Animated Blinking Cursor */}
                    <span className="inline-block w-2 h-4 ml-1.5 bg-indigo-700 dark:bg-indigo-400 animate-pulse align-middle" />
                  </div>
                </div>
              </div>
            </div>

            {/* IDE Status Footer */}
            <div className="flex items-center justify-between px-4 sm:px-5 py-2.5 bg-[var(--secondary)] border-t border-[var(--border)] text-[11px] text-[var(--muted-foreground)] font-sans">
              <span>TypeScript • Strict</span>
              <span>Ln 9, Col 3</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutMe;
