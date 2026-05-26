import { useState } from 'react';
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MenuProvider } from './context/MenuContext';
import { MenuOverlay } from './components/Home/QuickMenu';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import '@fontsource-variable/inter';

import './app.css';

export const links = () => [
  {
    rel: 'preload',
    as: 'font',
    type: 'font/woff2',
    crossOrigin: 'anonymous',
    href: '/assets/inter-latin-wght-normal-Dx4kXJAl.woff2',
  },
  {
    rel: 'preload',
    as: 'font',
    type: 'font/woff2',
    crossOrigin: 'anonymous',
    href: '/assets/lazydog-BoNHUU02.woff2',
  },
];

export default function App() {
  const [navVariant, setNavVariant] = useState<'yellow' | 'orange' | 'white'>(
    'yellow'
  );
  const [footerVariant, setFooterVariant] = useState<
    'yellow' | 'orange' | 'white' | 'menuPage'
  >('yellow');

  // Background color based on current footer variant
  const getBodyBackground = () => {
    switch (footerVariant) {
      case 'yellow':
        return 'bg-bg-white';
      case 'orange':
        return 'bg-rrb-orange';
      case 'white':
        return 'bg-rrb-orange';
      case 'menuPage':
        return 'bg-[#fe6305]';
      default:
        return 'bg-bg-white';
    }
  };

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0, viewport-fit=cover"
        />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <Meta />
        <Links />
      </head>
      <body className={`font-inter ${getBodyBackground()}`}>
        <MenuProvider>
          <Navbar variant={navVariant} />
          <MenuOverlay />
          <Outlet context={{ setNavVariant, setFooterVariant }} />
          <ScrollRestoration />
          <Scripts />
          <Footer footerVariant={footerVariant} />
        </MenuProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
