'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen, FiCalendar } from 'react-icons/fi';

interface EducationItem {
  id: number;
  institution: string;
  degree: string;
  period: string;
  status: string;
}

const EDUCATION_LIST: EducationItem[] = [
  {
    id: 1,
    institution: 'Manipal University Jaipur',
    degree: 'Master of Computer Applications (MCA)',
    period: '2026 – 2028 (Expected)',
    status: 'Currently Pursuing',
  },
  {
    id: 2,
    institution: 'Guru Gobind Singh Indraprastha University, Delhi',
    degree: 'Bachelor of Computer Applications (BCA)',
    period: '2021 – 2024',
    status: 'Completed',
  },
];

const Education = () => {
  return (
    <section
      id="education"
      className="scroll-mt-16 w-full py-16 md:py-24 bg-[var(--section-alt)] text-[var(--foreground)] border-t border-[var(--border)] overflow-hidden"
    >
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
            Academic Background
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[var(--foreground)]">
            Education
          </h2>
        </motion.div>

        {/* Compact 2-Column Education Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EDUCATION_LIST.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.45, delay: idx * 0.1 },
              }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              whileHover={{ y: -4 }}
              className="bg-[var(--card)] text-[var(--card-foreground)] border border-[var(--border)] rounded-[var(--radius)] p-6 shadow-2xs hover:border-[var(--ring)] transition-colors duration-200 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5 text-center sm:text-left">
                <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-2">
                  <div className="p-2.5 rounded-lg bg-[var(--secondary)] text-[var(--foreground)] border border-[var(--border)] w-fit">
                    <FiBookOpen className="text-lg" />
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--secondary)] text-[var(--secondary-foreground)] border border-[var(--border)] text-xs font-semibold">
                    <FiCalendar className="text-xs text-[var(--muted-foreground)]" />
                    <span>{edu.period}</span>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-[var(--foreground)] pt-1">
                  {edu.institution}
                </h3>
                <p className="text-sm font-medium text-[var(--body-text)]">
                  {edu.degree}
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--border)] flex items-center justify-center sm:justify-start">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[var(--secondary)] border border-[var(--border)] text-xs font-semibold text-[var(--secondary-foreground)]">
                  {edu.status}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
