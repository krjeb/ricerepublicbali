import { useState } from 'react';
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MenuProvider } from './context/MenuContext';
import { MenuOverlay } from './components/Home/QuickMenu';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import interStyles from '@fontsource-variable/inter?inline';

import appStyles from './app.css?inline';

const restaurantSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Rice Republic Bali',
  url: 'https://www.ricerepublicbali.com',
  sameAs: [
    'https://www.instagram.com/ricerepublicbali/',
    'https://www.tiktok.com/@ricerepublicbali',
  ],
  department: [
    {
      '@type': 'Restaurant',
      name: 'Rice Republic Canggu',
      image:
        'https://www.ricerepublicbali.com/assets/hero-center-Hb3cqDAp.webp',
      url: 'https://www.ricerepublicbali.com',
      telephone: '+62 813-3760-0955',
      priceRange: 'Rp 25,000–50,000',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Jl. Canggu Padang Linjong No.65A',
        addressLocality: 'Canggu',
        addressRegion: 'Bali',
        postalCode: '80363',
        addressCountry: 'ID',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: -8.6457512,
        longitude: 115.1348536,
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '00:00',
        closes: '23:59',
      },
      servesCuisine: ['Asian', 'Indonesian', 'Chinese'],
      menu: 'https://www.ricerepublicbali.com/menu',
    },
    {
      '@type': 'Restaurant',
      name: 'Rice Republic Umalas',
      image:
        'https://www.ricerepublicbali.com/assets/umalas-storefront-QfR26Ko1.webp',
      url: 'https://www.ricerepublicbali.com',
      telephone: '+62 821-3573-8614',
      priceRange: 'Rp 50,000–75,000',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Jl. Dukuh Indah No.41',
        addressLocality: 'Kerobokan',
        addressRegion: 'Bali',
        postalCode: '80361',
        addressCountry: 'ID',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: -8.6650902,
        longitude: 115.1638956,
      },
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '14:00',
        closes: '00:00',
      },
      servesCuisine: ['Asian', 'Indonesian', 'Chinese'],
      menu: 'https://www.ricerepublicbali.com/menu',
    },
  ],
};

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
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link
          rel="icon"
          type="image/png"
          sizes="192x192"
          href="/favicon-192x192.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="144x144"
          href="/favicon-144x144.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="96x96"
          href="/favicon-96x96.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="48x48"
          href="/favicon-48x48.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <Meta />
        <style dangerouslySetInnerHTML={{ __html: interStyles + appStyles }} />
        <Links />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
        />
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
