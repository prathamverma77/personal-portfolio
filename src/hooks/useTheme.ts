'use client';

import { useSyncExternalStore } from 'react';

function subscribeTheme(callback: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === 'theme') {
      const nextDark = e.newValue !== 'light';
      document.documentElement.classList.toggle('dark', nextDark);
      callback();
    }
  };

  window.addEventListener('theme-change', callback);
  window.addEventListener('storage', onStorage);

  return () => {
    window.removeEventListener('theme-change', callback);
    window.removeEventListener('storage', onStorage);
  };
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains('dark');
}

// Default to dark mode for first-time visitors on initial render
function getThemeServerSnapshot() {
  return true;
}

/**
 * Subscribes to the document's active dark/light theme and exposes a toggle helper.
 */
export function useTheme() {
  const isDark = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getThemeServerSnapshot);

  const toggleTheme = () => {
    const nextDark = !isDark;
    document.documentElement.classList.toggle('dark', nextDark);
    localStorage.setItem('theme', nextDark ? 'dark' : 'light');
    window.dispatchEvent(new Event('theme-change'));
  };

  return { isDark, toggleTheme };
}
