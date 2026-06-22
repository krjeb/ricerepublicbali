// Homepage Hero

import { useState, useEffect } from 'react';
import { cn } from '../../lib/utils';
import { QuickMenu } from './QuickMenu';
import { motion, type Variants } from '~/lib/motion';
const heroLeft   = '/images/hero-left.webp';
const heroCenter = '/images/hero-center.webp';
const heroRight  = '/images/hero-right.webp';

const containerVariants: Variants = {
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const wordVariants: Variants = {
  hidden: (direction: 'tl' | 'tr' | 'bl' | 'br') => ({
    x: direction.includes('l') ? '-100vw' : '100vw',
    y: direction.includes('t') ? '-60vh' : '60vh',
    opacity: 0,
    rotate: direction.includes('l') ? -75 : 75,
    scale: 0,
  }),
  visible: {
    x: 0,
    y: 0,
    opacity: 1,
    rotate: 0,
    scale: 1,
    transition: {
      type: 'spring',
      damping: 16, // The bounce effect
      stiffness: 100, // The spring "tension"
      duration: 1,
    },
  },
};

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false);

  const h1Classes = cn(
    'font-lazydog text-rrb-yellow text-6xl leading-[1.15] tracking-tight',
    'md:text-7xl md:leading-20',
    '[-webkit-text-stroke:6px_black] [paint-order:stroke_fill]',
    'filter-[drop-shadow(0_4px_0_var(--color-black))]',
    'md:[-webkit-text-stroke:4px_black] md:[paint-order:stroke_fill]',
    'md:filter-[drop-shadow(0_4px_0_var(--color-black))]',
    ''
  );

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* MOBILE VIEW */}
      <div className="absolute inset-0 z-0 md:hidden">
        {isLoaded && (
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 z-0 h-full w-full object-cover"
          >
            <source src="/hero-video.webm" type="video/webm" />
            <source src="/hero-video-optimized-v2.mp4" type="video/mp4" />
          </video>
        )}
        <div className="absolute inset-0 z-10 bg-[#000000]/40" />
      </div>

      {/* DESKTOP VIEW */}
      <div className="absolute inset-0 z-0 hidden h-full w-full md:flex">
        <div className="h-full w-1/3 overflow-hidden border-r-2 border-black">
          <img
            src={heroLeft}
            srcSet="/images/hero-left-600w.webp 600w, /images/hero-left-1000w.webp 1000w, /images/hero-left.webp 1440w"
            sizes="33vw"
            className="h-full w-full scale-105 object-cover transition-transform duration-700 ease-in-out will-change-transform hover:scale-125"
            alt="Rice Republic vibe 1"
          />
        </div>
        <div className="h-full w-1/3 overflow-hidden border-r-2 border-black">
          <img
            src={heroCenter}
            srcSet="/images/hero-center-600w.webp 600w, /images/hero-center-1000w.webp 1000w, /images/hero-center.webp 1440w"
            sizes="33vw"
            className="h-full w-full scale-110 object-cover object-[65%_center] transition-transform duration-700 will-change-transform hover:scale-125"
            alt="Rice Republic vibe 2"
          />
        </div>
        <div className="h-full w-1/3 overflow-hidden">
          <img
            src={heroRight}
            srcSet="/images/hero-right-600w.webp 600w, /images/hero-right-1000w.webp 1000w, /images/hero-right.webp 1440w"
            sizes="33vw"
            className="h-full w-full scale-110 object-cover object-[48%_center] transition-transform duration-700 will-change-transform hover:scale-125"
            alt="Rice Republic vibe 3"
          />
        </div>

        <div className="absolute inset-0 bg-black/45" />
      </div>

      {/* SHARED CONTENT: Heading & Menu */}
      <div className="pointer-events-auto relative z-20 flex h-full flex-col items-center justify-center px-4 text-center">
        <motion.h1
          variants={containerVariants}
          initial="hidden"
          animate={isLoaded ? 'visible' : 'hidden'}
          className={h1Classes}
        >
          {/* FRIED RICE */}
          <div className="flex justify-center gap-x-4 md:gap-x-6">
            <motion.span
              custom="tl"
              variants={wordVariants}
              className="inline-block"
            >
              FRIED
            </motion.span>
            <motion.span
              custom="tr"
              variants={wordVariants}
              className="inline-block"
            >
              RICE
            </motion.span>
          </div>

          {/* DONE RIGHT */}
          <div className="text-rrb-yellow flex justify-center gap-x-4 md:gap-x-6">
            <motion.span
              custom="bl"
              variants={wordVariants}
              className="inline-block"
            >
              DONE
            </motion.span>
            <motion.span
              custom="br"
              variants={wordVariants}
              className="inline-block"
            >
              RIGHT
            </motion.span>
          </div>
        </motion.h1>
      </div>

      <QuickMenu />
    </section>
  );
}
