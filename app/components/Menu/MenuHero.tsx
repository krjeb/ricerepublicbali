// Menu page Hero

import { useState, useEffect } from 'react';
import { cn } from '../../lib/utils';
import hero1 from '~/assets/images/background/hero-1.webp';
import hero2 from '~/assets/images/background/hero-2.webp';
import hero3 from '~/assets/images/background/hero-3.webp';

const bgImages = [hero1, hero2, hero3];

export function MenuHero() {
  const [currentImgIdx, setCurrentImgIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImgIdx((prevIndex) => (prevIndex + 1) % bgImages.length);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-[45vh] w-full overflow-hidden md:mb-14 md:h-[60dvh] md:border-y-3">
      {/* DESKTOP & MOBILE VIEW */}
      <div className="absolute inset-0 z-0 h-full w-full md:flex">
        {/* BACKGROUND IMAGES */}
        <div className="absolute inset-0 z-0 flex items-start justify-center md:mt-32">
          {bgImages.map((image, index) => (
            <img
              key={image}
              src={image}
              style={{ opacity: index === currentImgIdx ? 1 : 0 }}
              className="absolute top-[34.5%] h-[66%] w-full border-t-3 border-black object-cover transition-opacity duration-1000 ease-in-out md:top-0 md:h-full"
              alt="Rice Republic Bali menu images"
            />
          ))}

          <div className="absolute top-[34.5%] z-10 h-[66%] w-full bg-black/40 md:top-0 md:h-full" />
        </div>

        {/* MENU HEADLINE */}
        <div className="absolute inset-x-0 top-[60%] z-20 flex w-full justify-center md:top-[56%]">
          <h1
            className={cn(
              'font-lazydog text-rrb-white text-[56px] leading-none tracking-tight',
              'md:text-[64px]',
              '[-webkit-text-stroke:4px_black] [paint-order:stroke_fill]',
              'filter-[drop-shadow(0_4px_0_var(--color-black))]'
            )}
          >
            MENU
          </h1>
        </div>
      </div>
    </section>
  );
}
