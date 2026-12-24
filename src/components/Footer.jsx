// Footer shared by the home page and the menu page. Text, hrefs and the two
// original quirks (the Persian comma in target="، blanck") are kept verbatim.
export default function Footer() {
  return (
    <footer className="my-8 p-3 border rounded-xl border-zinc-200 dark:border-night-700 flex flex-col gap-2 items-center text-center">
      <img
        alt="logo"
        width="300"
        height="300"
        className="size-12 dark:invert"
        src="/images/logo-no-bg.png"
      />
      <p className="max-sm:text-xs mt-3">
        خیابان محتشم کاشانی ، خیابان جمالزاده ، قبل از خیابان حسین آباد ، پلاک ۷۹
      </p>
      <p className="max-sm:text-xs">هر روز از ساعت ۹ الی ۲۳</p>
      <a href="tel:09133889917" className="max-sm:text-xs">
        ۰۹۱۳۳۸۸۹۹۱۷
      </a>
      <div className="w-full p-5 rounded-xl flex flex-col gap-2 items-center text-center text-zinc-200 dark:text-night-300 bg-neutral-800 dark:bg-night-900 shadow-xl dark:shadow-black/40">
        <p className="text-xs text-left">All rights reserved</p>
        <p className="text-xs text-left">
          Design and development :{' '}
          <a
            className="font-semibold text-zinc-300 dark:text-night-300 underline"
            href="https://arsigh.ir/"
            target="، blanck"
          >
            Arsalan ghoochani
          </a>
        </p>
      </div>
    </footer>
  );
}
