'use client';

// Global overlay state + the three overlays that exist on every page of the
// original site: the search panel, the side drawer and the category bottom sheet.

import { createContext, useContext, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { categoryIcons, categoryOrder } from '@/data/categoryIcons';
import { menuData } from '@/data/menuData';
import { toPersianDigits } from '@/lib/format';
import {
  BookFilledIcon,
  CategoryIcon,
  CloseIcon,
  HomeIcon,
} from './Icons';

const ModalsContext = createContext();

export const useModals = () => useContext(ModalsContext);

// Category pills, shared by the sticky nav row and the bottom sheet.
// Idle: soft zinc pill with dark label and wine icon.
// Active (light): solid wine fill with white label + icon.
// Active (dark): warm maroon pill with coral border/label/icon.

const categoryButtonClass = 'cursor-pointer z-20 shadow-md dark:shadow-black/40 border min-w-fit p-2 rounded-lg flex gap-2 items-center text-sm';
const categoryIdleClass = 'bg-zinc-50 border-zinc-200 text-neutral-700 dark:bg-night-800 dark:border-night-700 dark:text-night-300';
const categoryActiveClass = 'bg-wine border-wine text-white dark:bg-night-750 dark:border-coral dark:text-coral';
const categoryIconIdleClass = 'text-wine dark:text-coral';
const categoryIconActiveClass = 'text-white dark:text-coral';

const searchResultImageClass =
  'z-10 sm:size-32 size-28 rounded-xl grid place-content-center relative overflow-hidden';

const searchResultFallbackClass =
  'border-2 border-red-900/10 dark:border-night-600 rounded-xl sm:size-32 size-28 grid place-content-center shadow-xl shadow-red-950/15 dark:shadow-black/40 dark:bg-night-800';

// Larger picture used inside the item detail modal.
const itemModalImageClass =
  'z-10 size-38 sm:size-44 shrink-0 rounded-xl grid place-content-center relative overflow-hidden';
const itemModalFallbackClass =
  'border-2 border-red-900/10 dark:border-night-600 size-38 sm:size-44 shrink-0 rounded-xl grid place-content-center shadow-xl shadow-red-950/15 dark:shadow-black/40 dark:bg-night-800';

// Single search result card (figure). Used only inside the search overlay.
// Clicking a result closes the search panel and opens the item detail modal.
function SearchResult({ img, name, desc, price, options }) {
  const { openItem } = useModals();

  const open = () => openItem({ img, name, desc, price, options });
  const onKeyDown = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      open();
    }
  };

  return (
    <figure
      role="button"
      tabIndex={0}
      onClick={open}
      onKeyDown={onKeyDown}
      aria-label={`مشاهده جزئیات ${name}`}
      className="p-2 border border-zinc-200 dark:border-night-700 dark:bg-night-900 rounded-xl flex gap-3 relative overflow-hidden cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wine dark:focus-visible:outline-coral"
    >
      {img ? (
        <div className={searchResultImageClass}>
          <img
            className="w-full h-full absolute top-0 left-0 object-cover z-10"
            width="500"
            height="500"
            src={img}
            alt={name + 'pic'}
          />
          {/* Same flat low dark layer as the menu pictures, only in dark mode. */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 dark:bg-black/20"
          />
        </div>
      ) : (
        <div className={searchResultFallbackClass}>
          <img
            className="w-13 max-sm:w-11 dark:invert"
            width="500"
            height="500"
            src="/images/logo-no-bg.png"
            alt="cafe-logo"
          />
        </div>
      )}
      <figcaption className="flex-1 flex flex-col gap-1">
        <span className="flex justify-between items-center">
          <p className="text-neutral-800 dark:text-night-300 max-sm:text-sm flex items-center gap-1">
            <span className="size-2.5 bg-red-800 dark:bg-coral"></span>
            {name}
          </p>
          {price && (
            <b className="sm:text-lg text-red-800 dark:text-coral">{toPersianDigits(price)}</b>
          )}
        </span>
        <p className="text-sm text text-neutral-600 dark:text-night-400 max-sm:text-xs h-full">{desc}</p>
        {/* Multi-price items have no single price: list every variant + price
            with the same dashed leader used on the menu cards. */}
        {options && (
          <div className="w-full mt-2 space-y-1 text-sm">
            {options.map((option) => (
              <div key={option.id} className="flex gap-2 items-center">
                <p className="dark:text-night-300">{option.key}</p>
                <span className="flex-1 border-t border-zinc-200 dark:border-night-400/40 border-dashed"></span>
                <b className="sm:text-base text-red-800 dark:text-coral">
                  {toPersianDigits(option.value)}
                </b>
              </div>
            ))}
          </div>
        )}
      </figcaption>
    </figure>
  );
}

// Slide-in search panel (always mounted; slides in from the left).
function SearchOverlay() {
  const { displaySearch, setDisplaySearch } = useModals();
  const [results, setResults] = useState(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (displaySearch === true) {
      setResults(null);
      inputRef.current.value = '';
      inputRef.current.focus();
      return;
    }
    inputRef.current.blur();
  }, [displaySearch]);

  const handleInput = () => {
    const value = inputRef.current.value;
    if (value.length > 2) {
      setResults(menuData.filter((item) => !item.isCategory && item.name.includes(value)));
    } else {
      setResults(null);
    }
  };

  return (
    <section
      className={`bg-white dark:bg-night-950 z-40 h-screen w-screen fixed top-0 transition-[right] duration-300 ${
        displaySearch ? 'right-0' : 'right-[100%]'
      }`}
    >
      <div className="max-w-screen-sm mx-auto p-4 space-y-4">
        <span className="flex justify-between items-center text-neutral-800 dark:text-night-300">
          <p>جست و جو</p>
          <button onClick={() => setDisplaySearch(false)} className="text-3xl">
            <CloseIcon />
          </button>
        </span>
        <input
          onInput={handleInput}
          ref={inputRef}
          type="text"
          placeholder="جست و جو"
          className="w-full p-3 bg-zinc-100 dark:bg-night-900 dark:text-night-300 dark:placeholder-night-400 rounded-xl border border-zinc-200 dark:border-night-700 focus:bg-white dark:focus:bg-night-850 focus:shadow-lg transition-shadow outline-none"
        />
        <div className="h-full overflow-y-scroll pb-6 space-y-3">
          {results === null && (
            <p className="text-center mt-12">برای جست و جو حداقل ۳ کاراکتر وارد کنید</p>
          )}
          {results && results.length === 0 && (
            <p className="text-center mt-12">محصولی یافت نشد</p>
          )}
          {results &&
            results.map((item, index) => <SearchResult key={index} {...item} />)}
        </div>
      </div>
    </section>
  );
}

// Side drawer (hamburger menu) that slides in from the right.
function Sidebar() {
  const { displaySidebar, setDisplaySidebar } = useModals();

  return (
    <>
      <div
        onClick={() => setDisplaySidebar(false)}
        className={`fixed top-0 left-0 w-screen h-screen z-40 bg-black/30 dark:bg-black/60 ${
          !displaySidebar && 'hidden'
        }`}
      ></div>
      <section
        className={`h-screen w-56 fixed top-0 z-40 bg-white dark:bg-night-950 transition-[right] duration-300 ${
          displaySidebar ? 'right-0' : '-right-56'
        }`}
      >
        <div className="w-full h-24 px-2 py-3 flex items-center justify-between relative">
          <img
            className="w-12"
            width="150"
            height="150"
            src="/images/rab-red.webp"
            alt="cafe-logo"
          />
          <button onClick={() => setDisplaySidebar(false)} className="cursor-pointer">
            <CloseIcon className="text-3xl " />
          </button>
        </div>
        <ul
          onClick={() => setDisplaySidebar(false)}
          className="text-sm text-neutral-900 dark:text-night-300"
        >
          <li>
            <Link
              href="/"
              className="p-3 flex justify-between items-center cursor-pointer hover:bg-zinc-100 dark:hover:bg-night-900"
            >
              <p>صفحه اصلی</p>
              <HomeIcon className="text-xl" />
            </Link>
          </li>
          <li>
            <Link
              href="/menu"
              className="p-3 flex justify-between items-center cursor-pointer hover:bg-zinc-100 dark:hover:bg-night-900"
            >
              <p>منو</p>
              <BookFilledIcon className="text-xl" />
            </Link>
          </li>
        </ul>
      </section>
    </>
  );
}

// Bottom sheet listing all categories (opened from the grid icon on /menu).
function CategorySheet() {
  const { displayCategory, setDisplayCategory, selectCategory, activeCategory } = useModals();
  const router = useRouter();

  const goToCategory = (id) => {
    setDisplayCategory(false);
    // Also highlight + slide the nav pill row to this category.
    selectCategory(id);
    router.push(`/menu#${id}`);
  };

  return (
    <>
      <div
        onClick={() => setDisplayCategory(false)}
        className={`w-screen h-screen fixed top-0 left-0 bg-neutral-800/40 dark:bg-black/60 z-50 ${
          displayCategory ? 'scale-100' : 'scale-0'
        }`}
      ></div>
      <div
        className={`w-full sm:w-[630px] space-y-3 bg-white dark:bg-night-950 z-50 fixed left-1/2 transform -translate-x-1/2 max-sm:max-h-[70%] rounded-t-3xl text-sm transition-[bottom] duration-300 overflow-auto ${
          displayCategory ? 'bottom-0' : '-bottom-full'
        }`}
      >
        <div className="w-full py-4 sm:px-4 px-3 text-base flex justify-between items-center rounded-t-3xl border-b border-zinc-300 dark:border-night-700 sticky top-0 left-0 bg-white/90 dark:bg-night-950/90 backdrop-blur-xl z-40">
          <p>دسته بندی ها</p>
          <CloseIcon
            onClick={() => setDisplayCategory(false)}
            className="text-3xl cursor-pointer"
          />
        </div>
        <div className="sm:px-4 sm:py-3 max-sm:p-2 grid grid-cols-2 gap-2">
          {categoryOrder.map((id) => {
            const isActive = activeCategory === id;
            return (
              <button
                key={id}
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
      </div>
    </>
  );
}

// Item detail bottom sheet, opened by clicking/tapping any menu card or search
// result. Shows a bigger picture next to the name, price, description and any
// variant list, in the same bottom-sheet style as the category sheet.
function ItemModal() {
  const { selectedItem, displayItem, closeItem } = useModals();
  const sheetRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!displayItem) return;
    // Always open scrolled to the top, even if the previous item was scrolled.
    if (sheetRef.current) sheetRef.current.scrollTop = 0;
    closeRef.current?.focus({ preventScroll: true });

    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeItem();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // closeItem is recreated on every provider render; opening/closing is
    // driven by displayItem / selectedItem, so those are the real deps.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [displayItem, selectedItem]);

  const item = selectedItem;

  return (
    <>
      <div
        onClick={closeItem}
        aria-hidden="true"
        className={`w-screen h-screen fixed top-0 left-0 bg-neutral-800/40 dark:bg-black/60 z-50 ${
          displayItem ? 'scale-100' : 'scale-0'
        }`}
      ></div>
      <section
        ref={sheetRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={item ? 'item-modal-title' : undefined}
        aria-hidden={!displayItem}
        inert={displayItem ? undefined : true}
        className={`w-full sm:w-[630px] bg-white dark:bg-night-950 z-50 fixed left-1/2 transform -translate-x-1/2 rounded-t-3xl text-sm transition-[bottom] duration-300 max-h-[85vh] overflow-auto ${
          displayItem ? 'bottom-0' : '-bottom-full'
        }`}
      >
        {item && (
          <>
            <div className="w-full py-4 sm:px-6 px-4 text-base sm:text-lg flex justify-between items-center rounded-t-3xl border-b border-zinc-300 dark:border-night-700 sticky top-0 left-0 bg-white/90 dark:bg-night-950/90 backdrop-blur-xl z-40">
              <p id="item-modal-title" className="font-bold text-neutral-800 dark:text-night-300">
                {item.name}
              </p>
              <button
                ref={closeRef}
                type="button"
                onClick={closeItem}
                aria-label="بستن"
                title="بستن"
                className="cursor-pointer text-3xl leading-none grid place-content-center"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="p-4 sm:p-6">
              <div className="flex gap-3 sm:gap-4">
                {/* In RTL the first child sits on the right, like the reference. */}
                {item.img ? (
                  <div className={itemModalImageClass}>
                    <img
                      className="w-full h-full absolute top-0 left-0 object-cover z-10"
                      width="500"
                      height="500"
                      src={item.img}
                      alt={item.name + 'pic'}
                    />
                    {/* Same flat low dark layer over menu photos, dark mode only. */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-20 dark:bg-black/20"
                    />
                  </div>
                ) : (
                  <div className={itemModalFallbackClass}>
                    <img
                      className="w-16 sm:w-20 dark:invert"
                      width="500"
                      height="500"
                      src="/images/logo-no-bg.png"
                      alt="cafe-logo"
                    />
                  </div>
                )}

                <div className="flex-1 min-w-0 flex flex-col gap-2">
                  <div className="flex justify-between items-start gap-2">
                    <h2 className="font-bold text-neutral-800 dark:text-night-300 sm:text-lg">
                      {item.name}
                    </h2>
                    {item.price && (
                      <b className="sm:text-xl text-base text-red-800 dark:text-coral whitespace-nowrap">
                        {toPersianDigits(item.price)}
                      </b>
                    )}
                  </div>

                  {item.desc && (
                    <p className="text-sm leading-7 text-neutral-600 dark:text-night-400 max-sm:text-xs">
                      {item.desc}
                    </p>
                  )}

                  {item.options && (
                    <div className="w-full mt-1 space-y-2 text-sm">
                      {item.options.map((option) => (
                        <div key={option.id} className="flex gap-2 items-center">
                          <p className="dark:text-night-300">{option.key}</p>
                          <span className="flex-1 border-t border-zinc-200 dark:border-night-400/40 border-dashed"></span>
                          <b className="sm:text-base text-red-800 dark:text-coral">
                            {toPersianDigits(option.value)}
                          </b>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </section>
    </>
  );
}

export function ModalsProvider({ children }) {
  const [displaySearch, setDisplaySearch] = useState(false);
  const [displaySidebar, setDisplaySidebar] = useState(false);
  const [displayCategory, setDisplayCategory] = useState(false);
  // Item detail modal: `selectedItem` stays set while the sheet slides out so
  // its content does not disappear mid-animation.
  const [displayItem, setDisplayItem] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  // Element that opened the modal; focus returns to it on close if it is still
  // on screen (e.g. not a search result hidden behind the search overlay).
  const itemTriggerRef = useRef(null);
  // Currently active category (scroll spy / last selected). Shared with the
  // bottom sheet so its matching button gets the active pill style too.
  const [activeCategory, setActiveCategory] = useState(categoryOrder[0]);
  // Last category picked from the nav row or the bottom sheet. A new object is
  // stored on every pick so repeated clicks on the same category still notify
  // the menu nav (to reveal its pill).
  const [categoryTarget, setCategoryTarget] = useState(null);

  const selectCategory = (id) => {
    setActiveCategory(id);
    setCategoryTarget((prev) => ({ id, nonce: (prev?.nonce ?? 0) + 1 }));
  };

  const openItem = (item) => {
    itemTriggerRef.current = typeof document !== 'undefined' ? document.activeElement : null;
    setSelectedItem(item);
    setDisplayItem(true);
    // The detail modal is topmost: close the other overlays first.
    setDisplaySearch(false);
    setDisplaySidebar(false);
    setDisplayCategory(false);
  };

  const closeItem = () => {
    setDisplayItem(false);
    const trigger = itemTriggerRef.current;
    itemTriggerRef.current = null;
    if (!trigger || !document.contains(trigger) || typeof trigger.focus !== 'function') return;
    // Only restore focus if the trigger is still visible in the viewport.
    const rect = trigger.getBoundingClientRect();
    const inView =
      rect.bottom > 0 && rect.top < window.innerHeight && rect.right > 0 && rect.left < window.innerWidth;
    if (inView) trigger.focus({ preventScroll: true });
  };

  useEffect(() => {
    if (displaySearch || displaySidebar || displayCategory || displayItem) {
      document.body.classList.add('hidden-overflow');
    } else {
      document.body.classList.remove('hidden-overflow');
    }
  }, [displaySearch, displaySidebar, displayCategory, displayItem]);

  return (
    <ModalsContext.Provider
      value={{
        displaySearch,
        setDisplaySearch,
        displaySidebar,
        setDisplaySidebar,
        displayCategory,
        setDisplayCategory,
        categoryTarget,
        selectCategory,
        activeCategory,
        setActiveCategory,
        displayItem,
        selectedItem,
        openItem,
        closeItem,
      }}
    >
      {children}
      <SearchOverlay />
      <Sidebar />
      <CategorySheet />
      <ItemModal />
    </ModalsContext.Provider>
  );
}

// Shared category pill classes (used by both CategorySheet and MenuNav).
export {
  categoryButtonClass,
  categoryIdleClass,
  categoryActiveClass,
  categoryIconIdleClass,
  categoryIconActiveClass,
};
