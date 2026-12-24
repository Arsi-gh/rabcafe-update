'use client';

import { useEffect, useRef } from 'react';
import { MoonIcon, SunIcon } from './Icons';

const STORAGE_KEY = 'theme';
// Matches the transition duration in globals.css.
const TRANSITION_MS = 320;

// Single header button that switches between light and dark themes.
// The visible icon always reflects the current theme: sun = light, moon = dark.
export default function ThemeToggle() {
  const timerRef = useRef(null);

  // Keep other open tabs in sync when the theme is toggled somewhere else.
  useEffect(() => {
    const onStorage = (event) => {
      if (event.key !== STORAGE_KEY) return;
      applyTheme(event.newValue === 'dark', false);
    };
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('storage', onStorage);
      clearTimeout(timerRef.current);
    };
  }, []);

  const applyTheme = (isDark, persist) => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Enable color transitions only for the duration of the switch, so normal
    // interactions stay instant and only elements that actually change color
    // are repainted/animated. Removed afterwards to avoid global transition cost.
    if (!reduceMotion) {
      root.classList.add('theme-transition');
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        root.classList.remove('theme-transition');
        timerRef.current = null;
      }, TRANSITION_MS);
    }

    root.classList.toggle('dark', isDark);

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
      <SunIcon className="col-start-1 row-start-1 text-2xl transition-all duration-300 ease-out dark:rotate-90 dark:scale-0 dark:opacity-0 motion-reduce:transition-none" />
      <MoonIcon className="col-start-1 row-start-1 text-2xl -rotate-90 scale-0 opacity-0 transition-all duration-300 ease-out dark:rotate-0 dark:scale-100 dark:opacity-100 motion-reduce:transition-none" />
    </button>
  );
}
