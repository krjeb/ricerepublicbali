import { useLayoutEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { type MenuItem } from '../menu.data';
import { Icons } from './Icons';
import { PriceTag } from './PriceTag';
import { cn } from '~/lib/utils';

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
  const [descriptionCenterY, setDescriptionCenterY] = useState<number | null>(
    null
  );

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

  useLayoutEffect(() => {
    const updateDescriptionPosition = () => {
      if (
        !innerCardRef.current ||
        !namePillRef.current ||
        !priceTagRef.current
      ) {
        return;
      }

      const innerRect = innerCardRef.current.getBoundingClientRect();
      const pillRect = namePillRef.current.getBoundingClientRect();
      const priceRect = priceTagRef.current.getBoundingClientRect();

      const centerY = (pillRect.bottom + priceRect.top) / 2 - innerRect.top;
      setDescriptionCenterY(centerY);
    };

    updateDescriptionPosition();
    window.addEventListener('resize', updateDescriptionPosition);

    return () => {
      window.removeEventListener('resize', updateDescriptionPosition);
    };
  }, [item.id, allItems.length]);

  return (
    <button
      type="button"
      className="fixed inset-0 z-120 flex h-full w-full items-center justify-center bg-black/75 px-8 py-6"
      onClick={onClose}
      aria-label="Close dish display card"
    >
      <div className="pointer-events-none absolute inset-x-8 top-26 z-110 flex items-start justify-between">
        <span className="font-inter text-rrb-white text-[34px] leading-none font-extrabold drop-shadow-[0px_3px_0px_var(--color-black)] [-webkit-text-stroke:2px_black] [paint-order:stroke_fill]">
          {String(currentIndex + 1).padStart(2, '0')}/
          {String(allItems.length).padStart(2, '0')}
        </span>

        <span className="pt-0.5 text-white">
          <X size={36} strokeWidth={2.5} />
        </span>
      </div>

      <div
        className="relative h-[64dvh] w-full max-w-[87.5dvw]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="bg-rrb-yellow relative h-full border-3 border-black p-3">
          <div
            ref={innerCardRef}
            className="relative flex h-full flex-col overflow-visible border-3 border-black bg-[#fe6305] px-3 pt-12 pb-24"
          >
            <button
              type="button"
              onClick={() => prevItem && onNavigate(prevItem)}
              disabled={!prevItem}
              className="absolute top-1/2 left-2 z-30 -translate-y-1/2 text-white"
              aria-label="Previous dish"
            >
              <ChevronLeft size={38} strokeWidth={2} />
            </button>

            <button
              type="button"
              onClick={() => nextItem && onNavigate(nextItem)}
              disabled={!nextItem}
              className="absolute top-1/2 right-2 z-30 -translate-y-1/2 text-white"
              aria-label="Next dish"
            >
              <ChevronRight size={38} strokeWidth={2} />
            </button>

            <div className="relative mx-auto -mb-14 h-60 w-60">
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
            </div>

            <div
              ref={namePillRef}
              className="bg-rrb-yellow relative mx-auto w-56 rounded-3xl border-2 border-black py-2 shadow-[0px_6px_0px_var(--color-black)]"
            >
              <h3 className="font-inter text-rrb-white w-full text-center leading-tight font-extrabold tracking-tight uppercase drop-shadow-[0px_2px_black] [-webkit-text-stroke:3px_black] [paint-order:stroke_fill]">
                <span
                  className="block text-center"
                  style={{ fontSize: `${getFilledNameSize(item.topName)}px` }}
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
            </div>

            <div
              className="absolute left-1/2 z-10 w-[90%]"
              style={{
                top:
                  descriptionCenterY != null
                    ? `${descriptionCenterY}px`
                    : 'calc(50% + 6dvh)',
                transform: 'translate(-50%, -50%)',
              }}
            >
              <p className="font-inter text-rrb-white mx-auto max-w-[90%] text-center text-[14.5px] leading-tight font-semibold italic drop-shadow-[0px_1.5px_0px_var(--color-black)] [-webkit-text-stroke:1px_black] [paint-order:stroke_fill]">
                {item.description}
              </p>
            </div>

            <Icons item={item} className="absolute top-2 -right-8 gap-2" />
          </div>

          <div
            ref={priceTagRef}
            className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 translate-y-[62%]"
          >
            <PriceTag
              variants={item.variants}
              className={cn('shadow-[6px_0px_0px_var(--color-black)]')}
            />
          </div>
        </div>
      </div>
    </button>
  );
};
