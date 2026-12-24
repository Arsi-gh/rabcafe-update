'use client';

import Link from 'next/link';
import { useModals } from './Modals';
import { BarsIcon } from './Icons';
import ThemeToggle from './ThemeToggle';

// Page header: hamburger (opens drawer), logo link to home, theme toggle.
export default function Header() {
  const { setDisplaySidebar } = useModals();

  return (
    <header className="flex gap-3 items-center justify-between pt-3 pb-4 mb-4">
      <button className="cursor-pointer" onClick={() => setDisplaySidebar(true)}>
        <BarsIcon className="text-2xl" />
      </button>
      <Link href="/">
        <img
          alt="web-logo"
          width="400"
          height="400"
          className="size-10 dark:invert"
          src="/images/logo-no-bg.png"
        />
      </Link>
      <ThemeToggle />
    </header>
  );
}
