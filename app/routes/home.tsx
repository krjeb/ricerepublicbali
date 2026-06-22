import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router';
import type { Route } from './+types/home';
import { handleContactAction } from './contact';
import {
  Hero,
  OnlineDelivery,
  MarqueeRibbon,
  AboutUs,
  FavoriteDishes,
  GoogleReviews,
  SectionTracker,
  ContactUs,
} from '~/components/Home';
import { type MetaFunction } from 'react-router';

export const meta: MetaFunction = () => {
  return [
    { title: 'Rice Republic Bali | Fried Rice in Canggu & Umalas' },
    {
      name: 'description',
      content:
        'Fresh wok-cooked fried rice and noodles in Bali. Visit Rice Republic in Canggu or Umalas, or order through GrabFood and GoFood.',
    },
  ];
};

export async function action(args: Parameters<typeof handleContactAction>[0]) {
  return handleContactAction(args);
}

export default function Home() {
  const { setNavVariant } = useOutletContext<{
    setNavVariant: (variant: 'yellow' | 'orange' | 'white') => void;
  }>();

  useEffect(() => {
    setNavVariant('yellow');
  }, [setNavVariant]);

  const [showDelivery, setShowDelivery] = useState(false);
  const deliveryPopupStorageKey = 'rice-republic-online-delivery-seen';

  useEffect(() => {
    if (window.sessionStorage.getItem(deliveryPopupStorageKey) === 'true')
      return;

    const show = () => {
      window.sessionStorage.setItem(deliveryPopupStorageKey, 'true');
      setTimeout(() => setShowDelivery(true), 300);
    };

    if (document.readyState === 'complete') {
      show();
    } else {
      window.addEventListener('load', show, { once: true });
    }

    return () => window.removeEventListener('load', show);
  }, []);

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    /* THE VIEWPORT: Controls the full-page background color */
    <main className="bg-bg-white min-h-screen">
      {/* THE SKELETON: Centers content and sets the horizontal "Safe Zone" */}
      <div className="mx-auto">
        {/* SECTION SPACING: Standardized vertical gap for all homepage blocks */}
        <div>
          <Hero />
          {showDelivery && (
            <OnlineDelivery
              onClose={() => {
                setShowDelivery(false);
              }}
            />
          )}
          <MarqueeRibbon />
          <AboutUs />
          <SectionTracker sectionName="dishes">
            <FavoriteDishes />
          </SectionTracker>
          <GoogleReviews />
          <ContactUs />
        </div>
      </div>
    </main>
  );
}
