'use client';

import { useEffect, useState } from 'react';
import { ArrowUpIcon } from './Icons';

// How far the page must be scrolled down before the button appears.
const SHOW_AFTER_PX = 320;

// Floating "back to top" button pinned to the bottom of the centered page
// column. It stays mounted so it can fade/slide in and out, and only becomes
// visible, clickable and focusable once the page has been scrolled down.
// Sits at z-30 so the overlays (z-40/z-50) always cover it.
export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setVisible(window.scrollY > SHOW_AFTER_PX);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // 'instant' (not 'auto') so the global `scroll-behavior: smooth` on <html>
    // does not animate the jump for reduced-motion users.
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-30">
      {/* Aligned to the end (left in RTL) edge of the page column on desktop. */}
      <div className="max-w-screen-sm mx-auto px-3 flex justify-end">
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="بازگشت به بالا"
          title="بازگشت به بالا"
          aria-hidden={!visible}
          tabIndex={visible ? 0 : -1}
          className={`size-10 rounded-full grid place-content-center cursor-pointer border shadow-lg shadow-wine/25 dark:shadow-black/50 transition-[opacity,translate,scale] duration-300 ease-out motion-reduce:transition-none ${
            visible
              ? 'pointer-events-auto opacity-100 translate-y-0 scale-100'
              : 'pointer-events-none opacity-0 translate-y-3 scale-90'
          } ${
            // Light: solid wine button with a white arrow (like the active pill).
            // Dark: warm maroon with coral border + arrow.
            'bg-wine border-wine text-white hover:brightness-110 active:scale-95 dark:bg-night-750 dark:border-coral dark:text-coral dark:hover:brightness-125'
          }`}
        >
          <ArrowUpIcon className="text-xl" />
        </button>
      </div>
    </div>
  );
}
