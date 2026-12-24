'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { categoryIcons, categoryOrder } from '@/data/categoryIcons';
import {
  useModals,
  categoryButtonClass,
  categoryIdleClass,
  categoryActiveClass,
  categoryIconIdleClass,
  categoryIconActiveClass,
} from './Modals';
import { ArrowBackUpIcon, CategoryIcon, LayoutGridFilledIcon, SearchIcon } from './Icons';

// Sticky top navigation of the menu page: back-to-home link, search button,
// category bottom-sheet button and a horizontally scrollable category row.
export default function MenuNav() {
  const {
    setDisplayCategory,
    setDisplaySearch,
    categoryTarget,
    selectCategory,
    activeCategory,
    setActiveCategory,
  } = useModals();
  const router = useRouter();
  const scrollerRef = useRef(null);
  const pillRefs = useRef({});
  // Category the page is currently gliding to after a click. While pinned, the
  // scroll spy keeps that pill active instead of flickering through sections.
  const pinnedRef = useRef(null);

  // Slide the horizontal category row so a pill is visible. Uses the viewport
  // delta (works with RTL scroll models) and does nothing when the pill is
  // already fully inside the row, so it never fights normal scrolling.
  const revealCategory = (id, behavior = 'smooth') => {
    const scroller = scrollerRef.current;
    const pill = pillRefs.current[id];
    if (!scroller || !pill) return;

    const view = scroller.getBoundingClientRect();
    const rect = pill.getBoundingClientRect();
    const edgePad = 12;
    if (rect.left >= view.left + edgePad && rect.right <= view.right - edgePad) return;

    const delta = (rect.left + rect.right) / 2 - (view.left + view.right) / 2;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    scroller.scrollBy({ left: delta, behavior: reduceMotion ? 'auto' : behavior });
  };

  // A category was picked from the nav row or the bottom sheet: highlight its
  // pill straight away and slide the row to it (the page scrolls via the hash).
  useEffect(() => {
    if (!categoryTarget) return;
    pinnedRef.current = categoryTarget.id;
    setActiveCategory(categoryTarget.id);
    revealCategory(categoryTarget.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categoryTarget]);

  // Whenever the active category changes (scroll spy or click), make sure its
  // pill is visible in the horizontal row.
  useEffect(() => {
    if (pinnedRef.current === activeCategory) return;
    revealCategory(activeCategory);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCategory]);

  // Scroll spy: highlight the category whose heading is currently in view and
  // keep the horizontal row in sync with it. rAF-throttled and only re-renders
  // when the active category actually changes.
  useEffect(() => {
    let frame = 0;
    let settleTimer = 0;

    const update = () => {
      frame = 0;
      const threshold = 200;
      let current = categoryOrder[0];

      for (const id of categoryOrder) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = id;
        }
      }

      const doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 2) {
        current = categoryOrder[categoryOrder.length - 1];
      }

      // While a clicked category is pinned, stay on it until the page reaches
      // it. Once reached, release the pin so the spy takes over again.
      const pinned = pinnedRef.current;
      if (pinned !== null) {
        if (pinned === current) pinnedRef.current = null;
        return;
      }

      setActiveCategory((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
      // If the jump stopped short (or could not reach the section), release
      // the pin shortly after scrolling settles and let the spy take over.
      clearTimeout(settleTimer);
      settleTimer = setTimeout(() => {
        if (pinnedRef.current !== null) {
          pinnedRef.current = null;
          update();
        }
      }, 180);
    };

    // Manual scrolling always cancels a pending click jump.
    const releasePin = () => {
      pinnedRef.current = null;
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('wheel', releasePin, { passive: true });
    window.addEventListener('touchstart', releasePin, { passive: true });
    window.addEventListener('keydown', releasePin);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      clearTimeout(settleTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('wheel', releasePin);
      window.removeEventListener('touchstart', releasePin);
      window.removeEventListener('keydown', releasePin);
    };
  }, []);

  const goToCategory = (id) => {
    selectCategory(id);
    router.push(`/menu#${id}`);
  };

  return (
    <nav className="py-3 space-y-2 items-center sticky top-2 right-0 transition-all duration-300 rounded-xl shadow-lg dark:shadow-black/40 bg-slate-50/90 dark:bg-night-850 border border-zinc-200 dark:border-night-700 backdrop-blur-2xl z-40">
      <div className="px-3 pb-2 flex gap-1.5 items-center text-2xl">
        <Link href="/">
          <ArrowBackUpIcon className="-scale-x-100" />
        </Link>
        <span className="flex-1"></span>
        <button className="cursor-pointer" onClick={() => setDisplaySearch(true)}>
          <SearchIcon />
        </button>
        <span className="w-[1px] h-5 mx-2 bg-zinc-400/80 dark:bg-night-700"></span>
        <button className="cursor-pointer">
          <LayoutGridFilledIcon onClick={() => setDisplayCategory(true)} />
        </button>
      </div>
      <div
        ref={scrollerRef}
        className="px-3 gap-2 max-sm:gap-2 items-start pt-2 md:h-16 h-13 max-h-16 flex flex-nowrap overflow-x-scroll overflow-y-hidden"
      >
        {categoryOrder.map((id) => {
          const isActive = activeCategory === id;
          return (
            <button
              key={id}
              ref={(el) => {
                pillRefs.current[id] = el;
              }}
              onClick={() => goToCategory(id)}
              aria-current={isActive ? 'true' : undefined}
              className={`${categoryButtonClass} ${
                isActive ? categoryActiveClass : categoryIdleClass
              }`}
            >
              <CategoryIcon
                id={id}
                className={`${
                  isActive ? categoryIconActiveClass : categoryIconIdleClass
                } sm:text-2xl text-xl`}
              />
              <p>{categoryIcons[id].label}</p>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
