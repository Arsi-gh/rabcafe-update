import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import {
  ArrowBackCircleIcon,
  ChevronLeftIcon,
  InstagramIcon,
  MenuBookIcon,
  PhoneIcon,
  SofaIcon,
} from '@/components/Icons';

export const metadata = {
  title: 'RÁB CAFÉ | رَّب کافه',
};

const salonImages = ['salon-1', 'salon-2', 'salon-3', 'salon-4', 'salon-5'];

// Scrapbook tiles of the instagram block (same images, same offsets).
const instaTiles = [
  { src: 'insta-1', position: 'left-0 -top-2' },
  { src: 'insta-2', position: 'left-0 top-21' },
  { src: 'insta-3', position: 'left-15 -top-14' },
  { src: 'insta-4', position: 'left-15 top-8' },
  { src: 'insta-5', position: 'left-15 top-30' },
  { src: 'insta-6', position: 'left-30 top-2' },
  { src: 'insta-7', position: 'left-30 top-24' },
  { src: 'insta-7', position: 'left-30 -top-19' },
];

const firstShots = [
  { src: '1', className: 'rounded-sm max-h-20 object-cover max-w-18 sm:max-w-24' },
  { src: '2', className: 'rounded-sm max-h-20 object-cover min-w-52 sm:min-w-90' },
  { src: '3', className: 'rounded-sm max-h-20 object-cover' },
];

const secondShots = ['4', '5', '6'];

const addressText =
  'خیابان محتشم کاشانی ، خیابان جمالزاده ، قبل از خیابان حسین آباد ، پلاک ۷۹';

export default function HomePage() {
  return (
    <>
      <Header />

      <main className="h-100 grid place-content-center relative overflow-hidden mb-10">
        <div className="flex flex-col items-center w-fit h-fit absolute inset-0 m-auto">
          <img
            alt="cafe-logo"
            width="600"
            height="600"
            className="z-20 w-46 h-auto drop-shadow-2xl"
            src="/images/rab-red.webp"
          />
          <Link
            className="-mt-2 sm:w-50 w-44 p-3 bg-neutral-800 border-white/70 dark:border-white/10 dark:bg-night-900 backdrop-blur-xl text-zinc-200 dark:text-night-300 flex items-center gap-2 justify-between rounded-full shadow-2xl shadow-neutral-500 dark:shadow-black/60 cursor-pointer"
            href="/menu"
          >
            <MenuBookIcon className="text-2xl" />
            <p>مشاهده منو</p>
            <ArrowBackCircleIcon className="text-xl" />
          </Link>
        </div>
      </main>

      <p className="mt-3 max-sm:text-sm">
        <SofaIcon className="inline-block text-2xl text-primary-500 dark:text-zinc-200 ml-1" />
        بخش های سالن
      </p>
      <section className="py-3 flex sm:gap-2.5 gap-2 overflow-auto [&>div]:p-2 [&>div]:min-w-28 [&>div]:h-48 [&>div]:sm:min-w-30 [&>div]:sm:h-52 [&>div]:rounded-xl [&>div]:bg-zinc-100 dark:[&>div]:bg-night-900 [&>div]:relative [&>div]:grid [&>div]:place-content-center [&>div]:overflow-hidden [&>div]:border [&>div]:border-zinc-200 dark:[&>div]:border-night-700">
        {salonImages.map((name) => (
          <div key={name}>
            <img
              alt="cafe-salon"
              width="300"
              height="300"
              className="top-0 left-0 absolute w-full h-full z-20 object-cover"
              src={`/images/salon/${name}.webp`}
            />
          </div>
        ))}
      </section>

      <section className="my-12 flex flex-col gap-y-2">
        <div className="flex justify-between items-center">
          <b className="max-sm:text-sm">آدرس</b>
          <a
            href="https://maps.app.goo.gl/1U7A9EfpXRJZqLAN7"
            target="_blank"
            className="w-full text-left flex gap-1 items-center justify-end text-sm cursor-pointer"
          >
            <p>مشاهده در نقشه</p>
            <ChevronLeftIcon className="text-xl" />
          </a>
        </div>
        <div className="rounded-xl overflow-hidden w-full text-zinc-200 dark:text-night-300 bg-neutral-800 dark:bg-night-900 border border-zinc-200 dark:border-night-700">
          <iframe
            className="w-full dark:invert dark:hue-rotate-180"
            src="https://www.google.com/maps/embed?pb=!1m13!1m8!1m3!1d1680.1380329267458!2d51.64518!3d32.625471!3m2!1i1024!2i768!4f13.1!3m3!1m1!2zMzLCsDM3JzMxLjkiTiA1McKwMzgnNDEuOCJF!5e0!3m2!1sen!2sca!4v1759048541509!5m2!1sen!2sca"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
          <p className="text-sm p-2">{addressText}</p>
        </div>
      </section>

      <div className="my-14 flex justify-between items-center overflow-hidden h-40 relative">
        <div className="flex flex-col gap-2">
          <b className="flex items-center gap-1">
            <InstagramIcon className="text-lg" />
            اینستاگرام رَّب
          </b>
          <p className="text-sm">همراه لحظات رَّب باشید</p>
          <a
            href="https://www.instagram.com/rab__cafe/"
            target="_blank"
            className="w-fit py-2 pl-1 pr-2 flex items-center rounded-full bg-neutral-800 dark:bg-night-800 text-zinc-100 dark:text-night-300 text-xs"
          >
            <p>مشاهده صفحه</p>
            <ChevronLeftIcon className="text-lg" />
          </a>
        </div>
        {instaTiles.map((tile, index) => (
          <div
            key={index}
            className={`rounded-lg bg-zinc-200 dark:bg-night-800 w-13 h-20 absolute overflow-hidden ${tile.position}`}
          >
            <img
              alt="cafe-instagram-pic"
              width="200"
              height="200"
              className="w-full h-full object-cover"
              src={`/images/insta/${tile.src}.webp`}
            />
          </div>
        ))}
      </div>

      <div className="flex gap-2 mb-2 overflow-hidden">
        {firstShots.map((shot) => (
          <img
            key={shot.src}
            alt="cafe-salon-picture"
            width="300"
            height="100"
            className={shot.className}
            src={`/images/cafe-shots/${shot.src}.webp`}
          />
        ))}
      </div>
      <div className="flex gap-2 overflow-hidden mb-8">
        {secondShots.map((shot) => (
          <img
            key={shot}
            alt="cafe-salon-picture"
            width="300"
            height="100"
            className="rounded-sm max-h-20 object-cover"
            src={`/images/cafe-shots/${shot}.webp`}
          />
        ))}
      </div>

      <div className="my-6 flex rounded-xl border border-zinc-200 dark:border-night-700 overflow-hidden bg-zinc-50 dark:bg-night-900">
        <img
          alt="cafe-light-pic"
          width="300"
          height="300"
          className="w-28"
          src="/images/light.webp"
        />
        <div className="w-full rounded-xl p-3 flex flex-col gap-2 text-sm max-sm:text-xs">
          <img
            alt="web-logo"
            width="200"
            height="200"
            className="w-6 dark:invert"
            src="/images/logo-no-bg.png"
          />
          <span className="flex-1"></span>
          <div className="flex gap-2 items-center">
            <b>شماره تماس</b>
            <span className="border-t border-zinc-200 dark:border-night-700 flex-1"></span>
            <p>09133889917</p>
            <a
              href="tel:09133889917"
              className="p-1.5 rounded-lg bg-neutral-800 dark:bg-night-800 text-zinc-200 dark:text-night-300 cursor-pointer"
            >
              <PhoneIcon className="text-base" />
            </a>
          </div>
          <div className="flex flex-wrap gap-2 items-center">
            <b>ساعات کاری</b>
            <span className="border-t border-zinc-200 dark:border-night-700 flex-1"></span>
            <p>همه روزه  ۹ صبح الی ۱۱ شب</p>
          </div>
        </div>
      </div>

      <img
        alt="rab-cafe-pic"
        width="500"
        height="300"
        className="my-6 w-full obj rounded-xl"
        src="/images/rab-photography.webp"
      />

      <Footer />
    </>
  );
}
