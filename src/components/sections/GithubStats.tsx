'use client';

import React, { useSyncExternalStore } from 'react';
import { GitHubCalendar } from 'react-github-calendar';
import { useTheme } from '@/hooks/useTheme';

const explicitGreenTheme = {
  light: [
    '#E3E3DC', // Level 0 (warm neutral matching badge/secondary token)
    '#9be9a8', // Level 1 (soft green)
    '#40c463', // Level 2 (medium green)
    '#30a14e', // Level 3 (rich green)
    '#216e39', // Level 4 (deep green)
  ],
  dark: [
    '#27272a', // Level 0 (zinc gray)
    '#15803d', // Level 1 (deep green)
    '#16a34a', // Level 2 (rich green)
    '#22c55e', // Level 3 (vibrant green)
    '#4ade80', // Level 4 (glowing light green)
  ],
};

const emptySubscribe = () => () => {};

const GithubStats = () => {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const { isDark } = useTheme();

  return (
    <section className="w-full py-16 md:py-24 bg-[var(--background)] text-[var(--foreground)] border-t border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left mb-12">
          <span className="text-sm font-semibold tracking-wider uppercase text-[var(--muted-foreground)] mb-2">
            Open Source &amp; Code
          </span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[var(--foreground)]">
            Development Activity
          </h2>
          <p className="text-sm md:text-base text-[var(--body-text)] mt-2">
            GitHub contributions and ongoing development activity.
          </p>
        </div>

        {/* Calendar Card Container */}
        <div className="bg-[var(--card)] text-[var(--card-foreground)] border border-[var(--border)] rounded-[var(--radius)] p-6 md:p-8 flex flex-col items-center justify-center overflow-x-auto shadow-2xs min-h-[160px]">
          {mounted ? (
            <GitHubCalendar
              username="prathamverma77"
              blockSize={13}
              blockMargin={4}
              fontSize={13}
              colorScheme={isDark ? 'dark' : 'light'}
              theme={explicitGreenTheme}
            />
          ) : (
            <div className="text-sm text-[var(--muted-foreground)] animate-pulse">
              Loading contribution graph...
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default GithubStats;
