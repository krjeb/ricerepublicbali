import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, type PanInfo } from '~/lib/motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DISHES } from './dishes.data';
import { cn } from '~/lib/utils';
import { Star } from 'lucide-react';

const AUTOPLAY_INTERVAL = 10000; // 10 seconds

export const MobileFavorites = () => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  // Navigation Logic
  const paginate = useCallback(
    (newDirection: number) => {
      setDirection(newDirection);
      setIndex(
        (prevIndex) =>
          (prevIndex + newDirection + DISHES.length) % DISHES.length
      );
    },
    [DISHES.length]
  );

  // Timer Logic
  useEffect(() => {
    const timer = setInterval(() => {
      paginate(1);
    }, AUTOPLAY_INTERVAL);

    return () => clearInterval(timer);
  }, [paginate, index]); // Reset timer whenever index changes (user interaction)

  // Swipe Handler
  const handleDrag = (e: any, { offset, velocity }: PanInfo) => {
    const swipe = offset.x;
    if (swipe < -50) paginate(1);
    else if (swipe > 50) paginate(-1);
  };

  const currentDish = DISHES[index];

  return (
    <div className="bg-rrb-orange relative flex h-125 w-full flex-col items-center justify-center overflow-hidden border-y-4 border-black px-2">
      {/* SECTION TITLE */}
      <div className="absolute top-14 flex flex-col">
        <h3 className="font-inter text-5xl leading-5.5 font-extrabold tracking-tight text-white uppercase [-webkit-text-stroke:3px_black] [paint-order:stroke_fill]">
          <span className="relative -left-2 flex items-center gap-2">
            <span className="drop-shadow-[0px_-2px_0_black]">Fan Faves</span>
            {/* STARS */}
            <span className="relative -bottom-2 flex [-webkit-text-stroke:0px]">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={12}
                  fill="var(--color-rrb-yellow)"
                  color="var(--color-rrb-yellow)"
                  className=""
                />
              ))}
            </span>
          </span>
          <br />
          <span className="relative -right-[28%] drop-shadow-[0px_-2px_0_black]">
            Wok Hot
          </span>
        </h3>
      </div>

      {/* CAROUSEL CONTENT */}
      <div className="relative flex h-full w-full items-center justify-center">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={index}
            custom={direction}
            initial="enter"
            animate="center"
            exit="exit"
            variants={{
              enter: (direction: number) => ({
                x: direction > 0 ? 300 : -300,
                opacity: 0,
              }),
              center: {
                x: 0,
                opacity: 1,
              },
              exit: (direction: number) => ({
                x: direction < 0 ? 300 : -300,
                opacity: 0,
              }),
            }}
            transition={{ type: 'tween', stiffness: 200, damping: 25 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={handleDrag}
            className="relative top-10 flex h-full w-full flex-col items-center justify-center"
          >
            {/* TOP NAME */}
            <h4
              className={cn(
                'font-inter absolute top-[25%] z-10 text-[clamp(20px,8vw,36px)] font-extrabold text-white uppercase drop-shadow-[3px_3px_0_var(--color-rrb-orange)]',
                currentDish.bottomName == 'Fried Noodles'
                  ? 'left-[29%]'
                  : 'left-[16%]'
              )}
            >
              {currentDish.topName}
            </h4>

            {/* THE DISH IMAGE */}
            <div className="h-60 w-60 overflow-hidden rounded-full bg-[#000000]">
              <img
                src={currentDish.img}
                srcSet={currentDish.srcSet}
                sizes="240px"
                alt={currentDish.alt}
                className="h-full w-full scale-138 object-cover"
                style={{
                  transform: `translate(${currentDish.translateX}, ${currentDish.translateY})`,
                }}
              />
            </div>

            {/* BOTTOM NAME */}
            <h4
              className={cn(
                'font-inter absolute bottom-[25%] z-10 text-[clamp(20px,8vw,36px)] font-extrabold text-white uppercase drop-shadow-[-3px_-3px_0_var(--color-rrb-orange)]',
                currentDish.bottomName == 'Fried Noodles'
                  ? 'right-[16%]'
                  : 'right-[14%]'
              )}
            >
              {currentDish.bottomName}
            </h4>
          </motion.div>
        </AnimatePresence>

        {/* ARROWS */}
        <button
          onClick={() => paginate(-1)}
          aria-label="Previous dish"
          className="absolute top-1/2 left-2 translate-y-[25%] rounded-full"
        >
          <ChevronLeft size={48} strokeWidth={1.75} />
        </button>
        <button
          onClick={() => paginate(1)}
          aria-label="Next dish"
          className="absolute top-1/2 right-2 translate-y-[25%] rounded-full"
        >
          <ChevronRight size={48} strokeWidth={1.75} />
        </button>
      </div>

      {/* DOTS INDICATOR */}
      <div className="absolute bottom-8 flex gap-2">
        {DISHES.map((_, i) => (
          <div
            key={i}
            className={`h-2.5 w-2.5 rounded-full border-[1.75px] border-black transition-colors ${
              i === index ? 'bg-black' : 'bg-white'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
