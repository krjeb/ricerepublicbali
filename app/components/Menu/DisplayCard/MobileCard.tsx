import { useLayoutEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { type MenuItem } from '../menu.data';
import { Icons } from './Icons';
import { PriceTag } from './PriceTag';
import { cn } from '~/lib/utils';
import { AnimatePresence, motion } from '~/lib/motion';

interface MobileCardProps {
  item: MenuItem;
  allItems: MenuItem[];
  onClose: () => void;
  onNavigate: (item: MenuItem) => void;
}

export const MobileCard = ({
  item,
  allItems,
  onClose,
  onNavigate,
}: MobileCardProps) => {
  const innerCardRef = useRef<HTMLDivElement>(null);
  const namePillRef = useRef<HTMLDivElement>(null);
  const priceTagRef = useRef<HTMLDivElement>(null);
  const swipeStateRef = useRef({
    startX: 0,
    startY: 0,
    handled: false,
  });
  const [direction, setDirection] = useState(0);
  const descriptionRef = useRef<HTMLDivElement>(null);

  const clampValue = (value: number, min: number, max: number) =>
    Math.min(Math.max(value, min), max);

  const getFilledNameSize = (name: string) => {
    const estimatedFontSize = 34 - Math.max(name.length, 1) * 0.6;
    const noodleFontOffset = item.category === 'Noodles' ? -20 : 0;

    return clampValue(estimatedFontSize + noodleFontOffset, 26, 40);
  };

  const currentIndex = allItems.findIndex((i) => i.id === item.id);
  const prevItem = currentIndex > 0 ? allItems[currentIndex - 1] : null;
  const nextItem =
    currentIndex >= 0 && currentIndex < allItems.length - 1
      ? allItems[currentIndex + 1]
      : null;

  const minSwipeDistance = 30;
  const maxSwipeAngleRatio = 0.7;

  const handleNavigate = (
    targetItem: MenuItem | null,
    nextDirection: number
  ) => {
    if (!targetItem) {
      return;
    }

    setDirection(nextDirection);
    onNavigate(targetItem);
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];

    if (!touch) {
      return;
    }

    swipeStateRef.current = {
      startX: touch.clientX,
      startY: touch.clientY,
      handled: false,
    };
  };

  const handleTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    if (swipeStateRef.current.handled) {
      return;
    }

    const touch = event.touches[0];

    if (!touch) {
      return;
    }

    const deltaX = touch.clientX - swipeStateRef.current.startX;
    const deltaY = touch.clientY - swipeStateRef.current.startY;
    const absDeltaX = Math.abs(deltaX);
    const absDeltaY = Math.abs(deltaY);

    if (absDeltaX < minSwipeDistance) {
      return;
    }

    if (absDeltaY > absDeltaX * maxSwipeAngleRatio) {
      return;
    }

    if (deltaX > 0 && prevItem) {
      swipeStateRef.current.handled = true;
      handleNavigate(prevItem, -1);
      return;
    }

    if (deltaX < 0 && nextItem) {
      swipeStateRef.current.handled = true;
      handleNavigate(nextItem, 1);
    }
  };

  const handleTouchEnd = () => {
    swipeStateRef.current.handled = false;
  };

  useLayoutEffect(() => {
    const updateDescriptionPosition = () => {
      if (
        !innerCardRef.current ||
        !namePillRef.current ||
        !priceTagRef.current ||
        !descriptionRef.current
      )
        return;

      const innerRect = innerCardRef.current.getBoundingClientRect();
      const pillRect = namePillRef.current.getBoundingClientRect();

      const gapTop = pillRect.bottom - innerRect.top;
      const gapBottom = innerRect.height - 137.5;
      const centerY = (gapTop + gapBottom) / 2;

      descriptionRef.current.style.top = `${centerY - descriptionRef.current.offsetHeight / 2}px`;
    };

    updateDescriptionPosition();
    const rafId = window.requestAnimationFrame(updateDescriptionPosition);
    const resizeObserver = new ResizeObserver(updateDescriptionPosition);

    resizeObserver.observe(innerCardRef.current);
    resizeObserver.observe(namePillRef.current);
    resizeObserver.observe(descriptionRef.current);
    window.addEventListener('resize', updateDescriptionPosition);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateDescriptionPosition);
    };
  }, [item.id]);

  return (
    <button
      type="button"
      className="fixed inset-0 z-120 flex h-dvh w-full items-center justify-center bg-black/75 px-8 py-6"
      onClick={onClose}
      aria-label="Close dish display card"
    >
      <div className="pointer-events-none absolute inset-x-8 top-[12.5%] z-110 flex items-start justify-between bg-red-500/0">
        <span className="font-inter text-rrb-white text-[34px] leading-none font-extrabold drop-shadow-[0px_3px_0px_var(--color-black)] [-webkit-text-stroke:2px_black] [paint-order:stroke_fill]">
          {String(currentIndex + 1).padStart(2, '0')}/
          {String(allItems.length).padStart(2, '0')}
        </span>

        <span className="text-white">
          <X size={36} strokeWidth={2.5} />
        </span>
      </div>

      <div
        className="relative h-[64dvh] w-full max-w-[87.5dvw]"
        onClick={(event) => event.stopPropagation()}
      >
        <div
          className="bg-rrb-yellow relative h-full border-3 border-black p-3"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
          style={{ touchAction: 'pan-y' }}
        >
          <div
            ref={innerCardRef}
            className="relative h-full border-3 border-black bg-[#fe6305] px-3 pt-12 pb-24"
          >
            <div className="relative flex h-full flex-col overflow-visible">
              <button
                type="button"
                onClick={() => handleNavigate(prevItem, -1)}
                disabled={!prevItem}
                className="absolute top-1/2 -left-2 z-30 -translate-y-1/2 text-white"
                aria-label="Previous dish"
              >
                <ChevronLeft size={38} strokeWidth={2.5} />
              </button>

              <button
                type="button"
                onClick={() => handleNavigate(nextItem, 1)}
                disabled={!nextItem}
                className="absolute top-1/2 -right-2 z-30 -translate-y-1/2 text-white"
                aria-label="Next dish"
              >
                <ChevronRight size={38} strokeWidth={2.5} />
              </button>

              <div className="relative mx-auto -mb-14 h-60 w-60">
                <AnimatePresence initial={false} custom={direction} mode="wait">
                  <motion.div
                    key={item.id}
                    custom={direction}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    variants={{
                      enter: (nextDirection: number) => ({
                        x: nextDirection > 0 ? 30 : -30,
                        opacity: 0,
                      }),
                      center: { x: 0, opacity: 1 },
                      exit: (nextDirection: number) => ({
                        x: nextDirection < 0 ? 30 : -30,
                        opacity: 0,
                      }),
                    }}
                    transition={{
                      type: 'tween',
                      duration: 0.3,
                      ease: 'easeOut',
                    }}
                    className="absolute inset-0"
                  >
                    <div className="absolute inset-0 animate-spin rounded-full bg-black [animation-duration:10s] [animation-timing-function:linear]">
                      <img
                        src={item.img}
                        alt={item.alt}
                        className="h-full w-full object-cover"
                        style={{
                          transform: `translate(${item.translateX}, ${item.translateY}) scale(1.36)`,
                        }}
                      />
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <AnimatePresence initial={false} mode="wait">
                <motion.div
                  key={`name-${item.id}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ type: 'tween', duration: 0.2, ease: 'easeOut' }}
                  className="bg-rrb-yellow relative mx-auto w-56 rounded-3xl border-2 border-black py-2 shadow-[0px_6px_0px_var(--color-black)]"
                  ref={namePillRef}
                >
                  <h3 className="font-inter text-rrb-white w-full text-center leading-tight font-extrabold tracking-tight uppercase drop-shadow-[0px_2px_black] [-webkit-text-stroke:3px_black] [paint-order:stroke_fill]">
                    <span
                      className="block text-center"
                      style={{
                        fontSize: `${getFilledNameSize(item.topName)}px`,
                      }}
                    >
                      {item.topName}
                    </span>
                    <span
                      className="block text-center"
                      style={{
                        fontSize: `${getFilledNameSize(item.bottomName)}px`,
                      }}
                    >
                      {item.bottomName}
                    </span>
                  </h3>
                </motion.div>
              </AnimatePresence>

              <AnimatePresence initial={false} mode="wait">
                <motion.div
                  key={`description-${item.id}`}
                  ref={descriptionRef}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ type: 'tween', duration: 0.2, ease: 'easeOut' }}
                  className="absolute left-1/2 z-10 w-[90%] -translate-x-1/2"
                >
                  <p className="font-inter text-rrb-white mx-auto max-w-[90%] text-center text-[14.5px] leading-tight font-semibold italic drop-shadow-[0px_1.5px_0px_var(--color-black)] [-webkit-text-stroke:1px_black] [paint-order:stroke_fill]">
                    {item.description}
                  </p>
                </motion.div>
              </AnimatePresence>

              <AnimatePresence initial={false} mode="wait">
                <motion.div
                  key={`icons-${item.id}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ type: 'tween', duration: 0.2, ease: 'easeOut' }}
                  className="absolute -top-8 right-1"
                >
                  <Icons item={item} className="gap-3" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <AnimatePresence initial={false} mode="wait">
            <motion.div
              key={`price-${item.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'tween', duration: 0.2, ease: 'easeOut' }}
              ref={priceTagRef}
              className="absolute inset-x-0 bottom-4 z-20 flex translate-y-[62%] justify-center"
            >
              <PriceTag
                variants={item.variants}
                className={cn(
                  'shadow-[6px_0px_0px_var(--color-black)]',
                  item.variants.length > 1 && 'w-fit'
                )}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </button>
  );
};
