'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiFolder, FiChevronDown } from 'react-icons/fi';
import { PROJECTS } from '@/data/projects';

const Projects = () => {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const toggleHighlights = (id: number) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };
  return (
    <section id="projects" className="w-full py-16 md:py-24 bg-transparent text-[var(--foreground)] border-t border-[var(--border)]/50 overflow-hidden">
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
            Featured Work
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[var(--foreground)]">
            Projects
          </h2>
        </motion.div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, idx) => {
            const isExpanded = expandedId === project.id;
            const isFeatured = Boolean(project.featured);

            return (
              <motion.div
                key={project.id}
                className={`bg-[var(--card)] text-[var(--card-foreground)] rounded-[var(--radius)] p-6 flex flex-col justify-between transition-all duration-300 group relative overflow-hidden ${
                  isFeatured
                    ? 'border border-[var(--foreground)]/45 ring-1 ring-[var(--foreground)]/15 shadow-xl hover:border-[var(--foreground)]/70 lg:-mt-2 lg:mb-2'
                    : 'border border-[var(--border)] shadow-sm hover:border-[var(--foreground)]/40'
                }`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -8, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
              >
                {isFeatured && (
                  <>
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--foreground)]/80 to-transparent" />
                    <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-64 h-40 bg-[radial-gradient(ellipse_at_center,var(--foreground)/0.08_0%,transparent_70%)] blur-2xl" />
                  </>
                )}

                <div className="relative z-10">
                  {/* Top Card Icon, Featured Badge & Quick Links */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-2.5">
                      <motion.div 
                        whileHover={{ rotate: 10, scale: 1.1 }}
                        className={`p-2.5 rounded-lg border transition-transform cursor-pointer ${
                          isFeatured
                            ? 'bg-[var(--foreground)] text-[var(--background)] border-transparent shadow-sm'
                            : 'bg-[var(--accent)] text-[var(--foreground)] border-[var(--border)]'
                        }`}
                      >
                        <FiFolder className="text-xl" />
                      </motion.div>

                      {isFeatured && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--foreground)] text-[var(--background)] text-[10px] font-bold uppercase tracking-wider shadow-xs">
                          <span className="relative flex h-1.5 w-1.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                          </span>
                          Featured
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {project.githubUrl && (
                        <motion.a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.15, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          className="p-2 rounded-md hover:bg-[var(--accent)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors cursor-pointer"
                          aria-label="GitHub Repository"
                        >
                          <FiGithub className="text-lg" />
                        </motion.a>
                      )}
                      {project.liveUrl && (
                        <motion.a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.15, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          className="p-2 rounded-md hover:bg-[var(--accent)] text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors cursor-pointer"
                          aria-label="Live Demo Link"
                        >
                          <FiExternalLink className="text-lg" />
                        </motion.a>
                      )}
                    </div>
                  </div>

                  {/* Subtitle Badge */}
                  <span className="text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)] block mb-2 text-center sm:text-left">
                    {project.subtitle}
                  </span>

                  {/* Project Title */}
                  <h3 className="text-xl font-bold mb-3 text-[var(--foreground)] group-hover:text-[var(--foreground)] transition-colors text-center sm:text-left">
                    {project.title}
                  </h3>

                  {/* Project Description */}
                  <p className="text-sm text-[var(--muted-foreground)] mb-4 leading-relaxed text-center sm:text-left">
                    {project.description}
                  </p>

                  {/* Optional Expandable Architecture Highlights */}
                  {project.highlights && project.highlights.length > 0 && (
                    <div className="mb-5">
                      <div className="flex justify-center sm:justify-start">
                        <button
                          type="button"
                          onClick={() => toggleHighlights(project.id)}
                          aria-expanded={isExpanded}
                          className="text-xs font-semibold text-[var(--foreground)]/85 hover:text-[var(--foreground)] inline-flex items-center gap-1.5 py-1 transition-colors cursor-pointer"
                        >
                          <span>{isExpanded ? 'Hide Architecture Details' : 'Architecture Highlights'}</span>
                          <FiChevronDown
                            className={`text-sm transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                          />
                        </button>
                      </div>

                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.ul
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22, ease: 'easeOut' }}
                            className="overflow-hidden mt-2 pt-3 border-t border-[var(--border)]/50 space-y-2 text-xs text-[var(--muted-foreground)] leading-relaxed list-disc list-outside pl-4 text-left"
                          >
                            {project.highlights.map((item, hIdx) => (
                              <li key={hIdx}>{item}</li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </div>
                  )}
                </div>

                <div className="relative z-10">
                  {/* Tech Tags */}
                  <div className="flex flex-wrap justify-center sm:justify-start gap-2 mb-6 pt-4 border-t border-[var(--border)]/60">
                    {project.tags.map((tag) => (
                      <motion.span
                        key={tag}
                        whileHover={{ scale: 1.06, y: -1 }}
                        className={`px-2.5 py-1 text-xs font-medium rounded-[var(--radius)] bg-[var(--background)] border cursor-default transition-colors hover:text-[var(--foreground)] ${
                          isFeatured
                            ? 'text-[var(--foreground)]/85 border-[var(--foreground)]/20'
                            : 'text-[var(--muted-foreground)] border-[var(--border)]'
                        }`}
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>

                  {/* Direct Full-Width Highlighted Action Button */}
                  <div className="pt-2">
                    <motion.a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className={`w-full py-2.5 px-4 rounded-[var(--radius)] bg-[var(--primary)] text-[var(--primary-foreground)] font-bold text-xs inline-flex items-center justify-center gap-2 hover:opacity-90 transition-all group/btn cursor-pointer ${
                        isFeatured ? 'shadow-md' : 'shadow-xs'
                      }`}
                    >
                      Live Demo 
                      <FiExternalLink className="text-xs group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;