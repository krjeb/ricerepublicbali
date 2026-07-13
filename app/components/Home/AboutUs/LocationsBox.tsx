import { useState, useEffect, useRef, act } from 'react';
import { motion, AnimatePresence } from '~/lib/motion';
import { cn } from '~/lib/utils';
import { MapPin } from 'lucide-react';

const LOCATIONS = [
  {
    id: 0,
    name: 'JL. CANGGU PADANG LINJONG',
    img: '/images/canggu-storefront.webp',
    srcSet:
      '/images/canggu-storefront-600w.webp 600w, /images/canggu-storefront-1000w.webp 1000w, /images/canggu-storefront.webp 1440w',
    alt: 'Rice Republic Canggu storefront exterior',
    position: 'center',
  },
  {
    id: 1,
    name: 'JL. DUKUH INDAH, UMALAS',
    img: '/images/umalas-storefront.webp',
    srcSet:
      '/images/umalas-storefront-600w.webp 600w, /images/umalas-storefront-1000w.webp 1000w, /images/umalas-storefront.webp 1440w',
    alt: 'Rice Republic Umalas storefront exterior',
    position: 'bottom',
  },
];

export function LocationsBox() {
  const [activeIndex, setActiveIndex] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startTimer = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev === LOCATIONS.length - 1 ? 0 : prev + 1));
    }, 5000);
  };

  useEffect(() => {
    startTimer();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const handleManualSelect = (id: number) => {
    if (activeIndex === id) return;
    setActiveIndex(id);
    startTimer();
  };

  return (
    <>
      {/* MOBILE */}
      <div className="relative mx-[6%] mt-12 md:hidden">
        {/* The 3D Shadow Layer */}
        <div className="absolute inset-0 h-[104%] w-[102%] -translate-y-1.5 rounded-2xl bg-black" />

        {/* The Main Content Box */}
        <div className="bg-rrb-yellow relative flex flex-col items-center rounded-xl border-3 border-black px-4 pt-5 pb-6">
          <h3 className="font-lazydog mb-2 text-3xl tracking-tight uppercase">
            Locations
          </h3>

          <ul className="space-y-0">
            {LOCATIONS.map((location) => (
              <li key={location.id} className="flex items-center gap-2">
                <MapPin
                  size={20}
                  strokeWidth={3}
                  className="mt-1.5 text-black"
                />
                <span className="font-lazydog pt-1 text-[clamp(0.75rem,4.5vw,1.125rem)] leading-none tracking-tight whitespace-nowrap">
                  {location.name}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* DESKTOP */}
      <div className="relative ml-auto hidden aspect-square max-h-120 w-full max-w-130 md:block">
        {/* HEADING (Locations) */}
        <div className="absolute -top-10 right-0 z-90 px-5 py-1">
          <span
            className={cn(
              'font-lazydog text-rrb-yellow text-[48px] tracking-wide uppercase',
              '[-webkit-text-stroke:4px_var(--color-black)] [paint-order:stroke_fill]',
              'filter-[drop-shadow(0_-4px_0_var(--color-black))]'
            )}
          >
            Locations
          </span>
        </div>

        {/* Black bar behind HEADING (Locations) */}
        <div className="absolute top-0.5 right-6 z-80 hidden h-3 w-[46%] bg-black md:block" />

        {/* BASE LAYER: The 3D shadow */}
        <div className="bg-rrb-yellow absolute inset-0 rounded-lg border-4 border-black" />

        {/* FOREGROUND: The main image */}
        <div
          className={cn(
            'bg-bg-white absolute bottom-0 left-0 overflow-hidden rounded-lg border-4 border-black',
            'h-[97.5%] w-[98%]'
          )}
        >
          <AnimatePresence mode="popLayout">
            <motion.img
              key={activeIndex}
              src={LOCATIONS[activeIndex].img}
              srcSet={LOCATIONS[activeIndex].srcSet}
              sizes="(min-width: 768px) 520px, 0px"
              alt={LOCATIONS[activeIndex].alt}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.6, ease: 'backOut' }}
              className="absolute inset-0 h-full w-full object-cover"
              style={{ objectPosition: LOCATIONS[activeIndex].position }}
            />
          </AnimatePresence>

          {/* BACKGROUND OVERLAY */}
          <div className="absolute inset-0 bg-black/30" />

          {/* INTERACTIVE INDIVIDUAL LOCATIONS (Canggu & Umalas) */}
          <div className="absolute bottom-2 left-2 flex flex-col gap-2">
            {LOCATIONS.map((loc) => {
              const isActive = activeIndex === loc.id;
              return (
                <button
                  key={loc.id}
                  onClick={() => handleManualSelect(loc.id)}
                  className={cn(
                    'w-fit cursor-pointer rounded-md border-3 border-black px-2 pt-2 pb-1.5 text-left transition-all duration-300',
                    'hover:scale-101 active:scale-95',
                    isActive
                      ? 'bg-rrb-yellow opacity-100 shadow-[4px_0px_0px_var(--color-black)]'
                      : 'bg-rrb-yellow opacity-90 hover:opacity-100'
                  )}
                >
                  <span className="font-lazydog text-[20px] leading-none tracking-tight text-black">
                    {loc.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}
