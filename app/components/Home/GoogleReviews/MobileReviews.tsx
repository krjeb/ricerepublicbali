import { useState } from 'react';
import { motion, AnimatePresence, type PanInfo } from 'framer-motion';
import { MoveLeft, Star } from 'lucide-react';
import { REVIEWS } from './reviews.data';
import { cn } from '~/lib/utils';

export const MobileReviews = () => {
  // INDEX 0: Cover Card; INDICES 1–5 = Review Cards
  const [index, setIndex] = useState(0);
  const totalCards = REVIEWS.length + 1;

  // Drag Logic
  const handleDragEnd = (_: any, info: PanInfo) => {
    if (info.offset.x < -50) {
      // Swipe Left: Next card
      setIndex((prev) => (prev + 1) % totalCards);
    } else if (info.offset.x > 50) {
      // Swipe Right: Next card
      setIndex((prev) => (prev + 1) % totalCards);
    }
  };

  return (
    <div className="bg-bg-white relative flex h-200 w-full items-center justify-center overflow-hidden">
      {/* BACKGROUND COUNTER */}
      <div className="font-inter pointer-events-none absolute top-16 left-6 flex text-[108px] font-black text-black">
        <span>{index === 0 ? '0' : index}</span>
      </div>
      <div className="font-inter pointer-events-none absolute right-4 bottom-14 flex text-[108px] font-black text-black">
        <span>5</span>
      </div>

      <div className="relative h-full max-h-115 w-full max-w-70">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={index}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={handleDragEnd}
            // Entering cards scale up from behind
            initial={{ scale: 0.8, opacity: 0.8, zIndex: 0 }}
            animate={{ scale: 1, opacity: 1, zIndex: 10 }}
            // Exiting cards fly off and "loop" back
            exit={{ x: -5, opacity: 0, rotate: -15, scale: 0.9, zIndex: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className={cn(
              'absolute inset-0 flex flex-col rounded-3xl border-2 border-[#000000] p-8 shadow-[0px_8px_0px_#000000]',
              index === 0
                ? 'bg-rrb-white items-center justify-center'
                : index % 2 === 0
                  ? 'bg-rrb-white items-start'
                  : 'items-start bg-[#fe731e]'
            )}
          >
            {index === 0 ? (
              /* --- COVER CARD (Index 0) --- */
              <>
                <img
                  src="/google.svg"
                  alt="Google"
                  className="mb-6 h-20 w-20"
                />
                <h3 className="font-inter mb-2 text-center text-3xl leading-[1.15] font-extrabold">
                  Wok
                  <span className="font-lazydog bg-rrb-yellow ml-2 inline-flex h-[1.1em] items-center justify-center rounded-full px-1 pt-1 leading-none font-normal">
                    PEOPLE
                  </span>
                  <br /> Are Saying
                </h3>
                <div className="absolute bottom-2 left-4 flex items-center gap-2">
                  <div className="flex items-center gap-2">
                    <MoveLeft strokeWidth={2.25} size={28} />
                    <p className="text-lg font-extrabold tracking-[-0.05em]">
                      Swipe left
                    </p>
                  </div>
                </div>
              </>
            ) : (
              /* --- REVIEW CARDS (Indices 1–5) --- */
              <>
                <div className="mb-6 flex w-full items-start justify-between">
                  <img
                    src="/google.svg"
                    alt="Google"
                    className="-mx-1 h-11 w-11"
                  />
                  <div className="flex gap-px pt-3 drop-shadow-[1.5px_1.5px_0px_black]">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        fill="var(--color-rrb-yellow)"
                        color="black"
                        strokeWidth={0}
                      />
                    ))}
                  </div>
                </div>

                <div className="grow">
                  {REVIEWS[index - 1].mobileReview.map((line, i) => (
                    <p
                      key={i}
                      className="font-inter text-[20.5px] leading-[1.15] font-bold tracking-tight text-black"
                    >
                      {line}
                    </p>
                  ))}
                </div>

                <div className="-mb-4 -ml-4 flex items-center gap-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full border-[2.5px] border-black text-[18px] font-extrabold">
                    {index}
                  </div>
                  <p className="font-inter text-[20px] font-extrabold tracking-tight">
                    {REVIEWS[index - 1].name}
                  </p>
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>

        {/* VISUAL DECORATION: The static cards behind */}
        <div className="absolute inset-0 z-0 translate-x-3.5 translate-y-2 rotate-4 rounded-3xl border-2 border-[#000000] bg-[#fe731e] shadow-[0px_8px_0px_0px_#000000]" />
        <div className="absolute inset-0 z-0 -translate-x-3.5 -rotate-3 rounded-3xl border-2 border-[#000000] bg-[#fe731e] shadow-[0px_8px_0px_0px_#000000]" />
      </div>
    </div>
  );
};
