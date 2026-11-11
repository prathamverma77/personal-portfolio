'use client';

import React from 'react';
import { FiFolder, FiPlus, FiExternalLink, FiGithub } from 'react-icons/fi';
import { PROJECTS } from '@/data/projects';

export default function ProjectsDashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[var(--border)]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--foreground)] flex items-center gap-2.5">
            <FiFolder className="text-xl" /> Projects
          </h1>
          <p className="text-xs sm:text-sm text-[var(--muted-foreground)] mt-1">
            Manage your featured portfolio projects and repositories
          </p>
        </div>

        <button className="px-4 py-2 rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] text-xs font-bold inline-flex items-center gap-2 hover:opacity-90 transition-all shadow-xs cursor-pointer">
          <FiPlus className="text-sm" /> Add New Project
        </button>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.map((proj) => (
          <div
            key={proj.id}
            className={`bg-[var(--card)] rounded-xl p-5 flex flex-col justify-between ${
              proj.featured
                ? 'border border-[var(--foreground)]/40 ring-1 ring-[var(--foreground)]/10 shadow-md'
                : 'border border-[var(--border)] shadow-xs'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-1">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
                  {proj.subtitle}
                </span>
                {proj.featured && (
                  <span className="px-2 py-0.5 rounded-full bg-[var(--foreground)] text-[var(--background)] text-[9px] font-bold uppercase tracking-wider">
                    Featured
                  </span>
                )}
              </div>
              <h3 className="text-base font-bold text-[var(--foreground)] mb-2">
                {proj.title}
              </h3>
              <p className="text-xs text-[var(--muted-foreground)] leading-relaxed mb-4">
                {proj.description}
              </p>
            </div>

            <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between">
              {proj.githubUrl ? (
                <a
                  href={proj.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[var(--muted-foreground)] hover:text-[var(--foreground)] inline-flex items-center gap-1"
                >
                  <FiGithub /> Repository
                </a>
              ) : (
                <span className="text-xs font-medium text-[var(--muted-foreground)]/70">
                  Live Deployment
                </span>
              )}
              <a
                href={proj.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-[var(--foreground)] hover:underline inline-flex items-center gap-1"
              >
                Live <FiExternalLink className="text-[10px]" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
