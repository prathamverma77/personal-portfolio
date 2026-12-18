'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FiCalendar, FiBriefcase } from 'react-icons/fi';
import { EXPERIENCES } from '@/data/experiences';

const ExpTimeline = () => {
  return (
    <section id="experience" className="scroll-mt-16 w-full py-16 md:py-24 bg-[var(--section-alt)] text-[var(--foreground)] border-t border-[var(--border)] overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <motion.div
          className="flex flex-col items-center md:items-start text-center md:text-left mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-sm font-semibold tracking-wider uppercase text-[var(--muted-foreground)] mb-2">
            Career &amp; Journey
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[var(--foreground)]">
            Work Experience
          </h2>
        </motion.div>

        {/* Timeline Structure */}
        <div className="relative border-l-2 border-[var(--border)] ml-3 space-y-10">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.id}
              className="relative pl-6 md:pl-10 group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
            >
              {/* Timeline Dot Indicator */}
              <div className="absolute -left-[8px] top-1.5 flex items-center justify-center">
                <div className="w-3.5 h-3.5 rounded-full bg-[var(--primary)] border-2 border-[var(--background)] group-hover:scale-125 transition-transform duration-200" />
              </div>

              {/* Experience Content Card */}
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="bg-[var(--card)] text-[var(--card-foreground)] border border-[var(--border)] rounded-[var(--radius)] p-6 md:p-8 shadow-2xs hover:border-[var(--ring)] transition-colors duration-200"
              >
                {/* Header: Role, Organisation, Employment Type & Time Period */}
                <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left justify-between gap-3 mb-5 pb-4 border-b border-[var(--border)]">
                  <div className="flex flex-col items-center sm:items-start gap-2">
                    <h3 className="text-xl font-extrabold text-[var(--foreground)] tracking-tight">
                      {exp.role}
                    </h3>
                    {/* Organisation & Employment Type Badges */}
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[var(--primary)] text-[var(--primary-foreground)] font-bold text-xs shadow-2xs tracking-wide">
                        <FiBriefcase className="text-xs" /> {exp.company}
                      </span>
                      <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-[var(--secondary)] text-[var(--secondary-foreground)] border border-[var(--border)] font-semibold text-xs">
                        {exp.employmentType}
                      </span>
                    </div>
                  </div>

                  {/* Single Duration / Time Period Pill */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--secondary)] text-[var(--secondary-foreground)] border border-[var(--border)] text-xs font-bold self-center sm:self-auto shrink-0">
                    <FiCalendar className="text-xs text-[var(--muted-foreground)]" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Responsibilities List */}
                <ul className="list-disc list-outside space-y-2 text-sm text-[var(--body-text)] leading-relaxed mb-6 pl-4 text-left">
                  {exp.responsibilities.map((resp, rIdx) => (
                    <li key={rIdx}>{resp}</li>
                  ))}
                </ul>

                {/* Tech Skills Badges */}
                <div className="flex flex-wrap justify-center sm:justify-start gap-2 pt-2">
                  {exp.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ scale: 1.06, y: -1 }}
                      className="px-2.5 py-1 text-xs font-medium rounded-[var(--radius)] bg-[var(--secondary)] text-[var(--secondary-foreground)] border border-[var(--border)] cursor-default transition-colors hover:border-[var(--ring)] hover:bg-[var(--accent)]"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExpTimeline;
