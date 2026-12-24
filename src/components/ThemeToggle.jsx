'use client';

import { useEffect } from 'react';
import { MoonIcon, SunIcon } from './Icons';

const STORAGE_KEY = 'theme';

// Single header button that switches between light and dark themes.
// The visible icon always reflects the current theme: sun = light, moon = dark.
// The switch is intentionally instant (no color transition or icon animation).
export default function ThemeToggle() {
  // Keep other open tabs in sync when the theme is toggled somewhere else.
  useEffect(() => {
    const onStorage = (event) => {
      if (event.key !== STORAGE_KEY) return;
      applyTheme(event.newValue === 'dark', false);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const applyTheme = (isDark, persist) => {
    document.documentElement.classList.toggle('dark', isDark);

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, isDark ? 'dark' : 'light');
      } catch (e) {
        // Storage can be unavailable in private mode; the toggle still works.
      }
    }
  };

  const toggleTheme = () => {
    const isDark = !document.documentElement.classList.contains('dark');
    applyTheme(isDark, true);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="cursor-pointer relative grid size-6 place-content-center"
      aria-label="تغییر حالت تاریک و روشن"
      title="تغییر حالت تاریک و روشن"
    >
      <SunIcon className="col-start-1 row-start-1 text-2xl dark:hidden" />
      <MoonIcon className="col-start-1 row-start-1 hidden text-2xl dark:block" />
    </button>
  );
}
