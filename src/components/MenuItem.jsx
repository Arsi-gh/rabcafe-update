'use client';

import { toPersianDigits } from '@/lib/format';
import { useModals } from './Modals';

const itemImageClass =
  'z-10 sm:size-32 size-28 rounded-xl grid place-content-center relative overflow-hidden';

const itemFallbackClass =
  'border-2 border-red-900/10 dark:border-night-600 rounded-xl sm:size-32 size-28 grid place-content-center shadow-xl shadow-red-950/15 dark:shadow-black/40 dark:bg-night-800';

// Square thumbnail of a menu item: photo when available, otherwise the café
// logo inside a bordered tile (exactly like the original).
function ItemImage({ img, name }) {
  if (img) {
    return (
      <div className={itemImageClass}>
        <img
          className="w-full h-full absolute top-0 left-0 object-cover z-10"
          width="500"
          height="500"
          src={img}
          alt={name + 'pic'}
        />
        {/* Flat low dark layer over the photo, only in dark mode. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 dark:bg-black/20"
        />
      </div>
    );
  }

  return (
    <div className={itemFallbackClass}>
      <img
        className="w-13 max-sm:w-11 dark:invert"
        width="500"
        height="500"
        src="/images/logo-no-bg.png"
        alt="cafe-logo"
      />
    </div>
  );
}

// Category heading (red slashes, English name, logo, Persian name in Azar).
export function CategoryHeading({ headerId, name, engName }) {
  return (
    <div
      id={headerId}
      className="scroll-tag p-3 my-6 text-center relative flex gap-3 items-end justify-center"
    >
      <div className="flex gap-3 items-end flex-1 justify-end">
        <p className="font-bold text-primary-500 text-base h-[20px] uppercase">{engName}</p>
        <span className="w-[4px] h-4 bg-red-800 dark:bg-coral -skew-16 rotate-16"></span>
      </div>
      <img
        alt="web-logo"
        width="400"
        height="400"
        className="size-10 dark:invert"
        src="/images/logo-no-bg.png"
      />
      <div className="flex gap-3 items-end flex-1">
        <span className="w-[4px] h-4 bg-red-800 dark:bg-coral -skew-16 rotate-16"></span>
        <p className="text-primary-500 h-[24px] font-azar text-xl sm:text-2xl">{name}</p>
      </div>
    </div>
  );
}

// One menu card. Either a single price or a list of options (variant — price).
// Clicking/tapping the card opens the item detail modal (see Modals.jsx).
export function MenuItem({ img, name, desc, price, options }) {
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
      <ItemImage img={img} name={name} />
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
        <p className="text-sm text text-neutral-600 dark:text-night-400 max-sm:text-xs h-full">
          {desc}
        </p>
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
