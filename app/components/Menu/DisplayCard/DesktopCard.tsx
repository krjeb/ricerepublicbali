import { useState, useEffect, useRef, type KeyboardEvent } from 'react';
import { cn } from '~/lib/utils';
import { type MenuItem } from '../menu.data';
import { CloseCursor, PrevCursor, NextCursor } from './Cursors';
import { CircularText } from './CircularText';
import { Icons } from './Icons';
import { PriceTag } from './PriceTag';

interface DesktopCardProps {
  item: MenuItem;
  allItems: MenuItem[];
  onClose: () => void;
  onNavigate: (item: MenuItem) => void;
}

export const DesktopCard = ({
  item,
  allItems,
  onClose,
  onNavigate,
}: DesktopCardProps) => {
  // Index logic
  const overlayRef = useRef<HTMLDivElement>(null);
  const [currentItem, setCurrentItem] = useState<MenuItem>(item);
  const currentIndex = allItems.findIndex((i) => i.id === item.id);
  const prevIndex = (currentIndex - 1 + allItems.length) % allItems.length;
  const nextIndex = (currentIndex + 1) % allItems.length;
  const prevItem = allItems[prevIndex];
  const nextItem = allItems[nextIndex];

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hoverTarget, setHoverTarget] = useState<
    'prev' | 'next' | 'close' | null
  >('close');

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  useEffect(() => {
    setHoverTarget('close');
    setCurrentItem(item);
    overlayRef.current?.focus();
  }, [item]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }

    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      onNavigate(prevItem);
      setHoverTarget('prev');
      return;
    }

    if (event.key === 'ArrowRight') {
      event.preventDefault();
      onNavigate(nextItem);
      setHoverTarget('next');
    }
  };

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-100 flex h-full w-full cursor-none items-center justify-center"
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setHoverTarget(null)}
      tabIndex={0}
      role="dialog"
      aria-modal="true"
      aria-label="Dish details"
    >
      <div
        className="absolute inset-0 bg-black/80"
        onPointerDown={(event) => {
          if (event.button === 0) {
            onClose();
          }
        }}
      />

      <div className="pointer-events-none fixed inset-0 z-110">
        <CloseCursor isVisible={hoverTarget === 'close'} position={mousePos} />
        <PrevCursor isVisible={hoverTarget === 'prev'} position={mousePos} />
        <NextCursor isVisible={hoverTarget === 'next'} position={mousePos} />
      </div>

      <div
        className="pointer-events-none relative z-10 flex w-full cursor-none items-center justify-center"
        onMouseEnter={() => setHoverTarget('close')}
      >
        {/* PREV DISH */}
        <CircularText
          onClick={() => onNavigate(prevItem)}
          onMouseEnter={() => setHoverTarget('prev')}
          onMouseLeave={() => setHoverTarget('close')}
          text={`${prevItem.topName} ${prevItem.bottomName}`}
          imgSrc={prevItem.img}
          imgAlt={prevItem.alt}
          className="group border-rrb-yellow translation-all pointer-events-auto absolute top-1/2 left-0 h-90 w-90 shrink-0 -translate-x-[50%] -translate-y-1/2 cursor-none rounded-full border-2 duration-200 hover:-translate-x-[45%]"
        />

        {/* WRAPPER FOR CARD AND ICONS */}
        <div className="pointer-events-auto relative flex w-3xl items-center">
          {/* MAIN DISPLAY CARD */}
          <div className="bg-rrb-yellow relative h-fit w-full max-w-3xl border-2 border-black p-2">
            {/* Dish Count */}
            <div className="font-inter text-rrb-white absolute top-0 left-0 z-10 -translate-x-1 -translate-y-10 text-4xl font-extrabold drop-shadow-[0px_2px_black] [-webkit-text-stroke:1px_black] [paint-order:stroke_fill]">
              {String(currentIndex + 1).padStart(2, '0')}/
              {String(allItems.length).padStart(2, '0')}
            </div>

            <div
              className="relative w-full cursor-auto overflow-hidden border-2 border-black bg-[#fe6305]"
              onMouseEnter={() => setHoverTarget(null)}
              onMouseLeave={() => setHoverTarget('close')}
            >
              {/* Dish Image */}
              <div className="relative -mb-80 flex -translate-y-[50%] justify-center">
                <div className="linear relative h-160 w-160 animate-spin rounded-full bg-black [animation-duration:10s]">
                  <img
                    src={item.img}
                    alt={item.alt}
                    className="h-full w-full object-cover"
                    style={{
                      transform: `translate(${item.translateX}, ${item.translateY}) scale(1.38)`,
                    }}
                  />
                </div>
              </div>

              {/* Dish Description */}
              <p className="font-inter text-rrb-white flex h-36 items-center justify-center px-42.5 text-center text-lg font-semibold italic drop-shadow-[0px_2px_black] [-webkit-text-stroke:2px_black] [paint-order:stroke_fill]">
                {item.description}
              </p>

              {/* Dish Name */}
              <div className="font-inter bottom-0 -mb-1 -ml-0.5 text-left leading-none">
                <h3 className="text-rrb-white text-5xl font-extrabold uppercase drop-shadow-[0px_4px_black] [-webkit-text-stroke:2px_black] [paint-order:stroke_fill]">
                  {item.topName}
                </h3>
                <h3 className="text-rrb-white text-5xl font-extrabold uppercase drop-shadow-[0px_4px_black] [-webkit-text-stroke:2px_black] [paint-order:stroke_fill]">
                  {item.bottomName}
                </h3>
              </div>
            </div>
          </div>

          {/* Dish Price */}
          <div
            className={cn(
              'absolute',
              item.variants.length > 1
                ? '-right-8 -bottom-12'
                : '-right-4 -bottom-6'
            )}
          >
            <PriceTag variants={item.variants} />
          </div>

          {/* Dish Icons */}
          <Icons item={item} className="absolute top-8 -right-4" />
        </div>

        {/* NEXT DISH */}
        <CircularText
          onClick={() => onNavigate(nextItem)}
          onMouseEnter={() => setHoverTarget('next')}
          onMouseLeave={() => setHoverTarget('close')}
          text={`${nextItem.topName} ${nextItem.bottomName}`}
          imgSrc={nextItem.img}
          imgAlt={nextItem.alt}
          className="group border-rrb-yellow translation-all pointer-events-auto absolute top-1/2 right-0 h-90 w-90 shrink-0 translate-x-[50%] -translate-y-1/2 cursor-none rounded-full border-2 duration-200 hover:translate-x-[45%]"
        />
      </div>
    </div>
  );
};
