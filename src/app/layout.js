import './globals.css';
import { ModalsProvider } from '@/components/Modals';
import ScrollToTop from '@/components/ScrollToTop';

export const metadata = {
  description: 'cafe',
  icons: {
    icon: '/images/logo-no-bg.png',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

// Runs before first paint so a saved dark theme never flashes light.
const themeScript = `(function(){try{if(localStorage.getItem('theme')==='dark'){document.documentElement.classList.add('dark')}}catch(e){}})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="fa-ir" dir="rtl" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="max-w-screen-sm mx-auto p-2 bg-white dark:bg-night-950 dark:text-night-300 transition-colors duration-300">
        <ModalsProvider>
          {children}
          <ScrollToTop />
        </ModalsProvider>
      </body>
    </html>
  );
}
