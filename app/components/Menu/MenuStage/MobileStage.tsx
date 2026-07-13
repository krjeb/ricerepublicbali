import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type WheelEvent,
} from 'react';
import {
  motion,
  AnimatePresence,
  LayoutGroup,
  type PanInfo,
} from '~/lib/motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { type MenuItem } from '../menu.data';
import { ThumbnailCard } from './ThumbnailCard';
import { cn } from '~/lib/utils';
import { DisplayCard } from '../DisplayCard';

interface MobileStageProps {
  items: MenuItem[];
  selectedCategory: string;
  onPositionChange?: (position: string) => void;
}

const VISIBLE_OFFSET = 2;
const RENDER_OFFSET = 2;
const DRAG_OFFSET_THRESHOLD = 34;
const DRAG_VELOCITY_THRESHOLD = 240;
const DRAG_PROGRESS_DISTANCE = 240;

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const getCardYOffset = (distance: number) => {
  const absDistance = Math.abs(distance);
  if (absDistance === 0) return 0;

  const sign = distance > 0 ? 1 : -1;

  if (absDistance <= 1) return sign * 225 * absDistance;
  if (absDistance <= 2) return sign * (225 + (absDistance - 1) * 80);

  return sign * (225 + (absDistance - 2) * 100);
};

const getCardScale = (distance: number) => {
  const absDistance = Math.abs(distance);

  if (absDistance <= 1) return 1 - absDistance * 0;
  if (absDistance <= 2) return 0.85 - (absDistance - 1) * 0;

  return 0.68;
};

export const MobileStage = ({
  items,
  selectedCategory,
  onPositionChange,
}: MobileStageProps) => {
  const lastWheelTsRef = useRef(0);

  const filteredItems = useMemo(
    () =>
      items.filter(
        (item) => item.category.toLowerCase() === selectedCategory.toLowerCase()
      ),
    [items, selectedCategory]
  );

  const [focusedIndex, setFocusedIndex] = useState(0);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [dragProgress, setDragProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const handleStageScroll = useCallback((direction: 1 | -1) => {
    if (typeof window === 'undefined') {
      return;
    }

    window.scrollBy({ top: direction * 400, left: 0, behavior: 'smooth' });
  }, []);

  const canMoveFocus = useCallback(
    (direction: 1 | -1) => {
      if (filteredItems.length === 0) return false;

      if (direction === -1) {
        return focusedIndex > 0;
      }

      return focusedIndex < filteredItems.length - 1;
    },
    [filteredItems.length, focusedIndex]
  );

  useEffect(() => {
    setFocusedIndex(0);
  }, [selectedCategory]);

  useEffect(() => {
    if (filteredItems.length === 0) {
      setFocusedIndex(0);
      return;
    }

    setFocusedIndex((prev) => Math.min(prev, filteredItems.length - 1));
  }, [filteredItems.length]);

  useEffect(() => {
    if (!onPositionChange) return;

    const current = filteredItems.length === 0 ? 0 : focusedIndex + 1;
    const total = filteredItems.length;

    onPositionChange(
      `${String(current).padStart(2, '0')}/${String(total).padStart(2, '0')}`
    );
  }, [focusedIndex, filteredItems.length, onPositionChange]);

  const moveFocus = useCallback(
    (direction: 1 | -1) => {
      if (!canMoveFocus(direction)) return;

      setFocusedIndex((prev) =>
        clamp(prev + direction, 0, filteredItems.length - 1)
      );
    },
    [canMoveFocus, filteredItems.length]
  );

  const handleWheel = useCallback(
    (event: WheelEvent<HTMLDivElement>) => {
      const now = Date.now();
      if (now - lastWheelTsRef.current < 110) return;

      if (Math.abs(event.deltaY) < 10) return;

      const direction = event.deltaY > 0 ? 1 : -1;

      if (!canMoveFocus(direction)) {
        return;
      }

      event.preventDefault();
      moveFocus(direction);
      lastWheelTsRef.current = now;
    },
    [canMoveFocus, moveFocus]
  );

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    setIsDragging(false);
    setDragProgress(0);

    const dragOffset = info.offset.y;
    const velocity = info.velocity.y;

    if (
      Math.abs(dragOffset) < DRAG_OFFSET_THRESHOLD &&
      Math.abs(velocity) < DRAG_VELOCITY_THRESHOLD
    ) {
      return;
    }

    moveFocus(dragOffset > 0 ? -1 : 1);
  };

  const handleDrag = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    setDragProgress(clamp(info.offset.y / DRAG_PROGRESS_DISTANCE, -1, 1));
  };

  if (filteredItems.length === 0) {
    return null;
  }

  const renderedCardCount = Math.min(
    filteredItems.length,
    RENDER_OFFSET * 2 + 1
  );

  const startOffset = -Math.floor(renderedCardCount / 2);
  const renderOffsets = Array.from(
    { length: renderedCardCount },
    (_, idx) => startOffset + idx
  );
  const visualFocusedIndex = focusedIndex - dragProgress;

  return (
    <>
      <div className="@container-[size] relative mx-auto h-[90svh] w-full overflow-hidden bg-[#fe6305]">
        <button
          type="button"
          onClick={() => handleStageScroll(-1)}
          className="absolute right-3 bottom-4 z-100 flex h-13 w-13 items-center justify-center rounded-full border-[2.75px] border-black bg-white pb-0.5 text-black"
          aria-label="Scroll menu up"
        >
          <ChevronUp size={40} strokeWidth={2.25} />
        </button>
        <button
          type="button"
          onClick={() => handleStageScroll(1)}
          className="absolute top-4 right-3 z-100 flex h-13 w-13 items-center justify-center rounded-full border-[2.75px] border-black bg-white pt-1 text-black"
          aria-label="Scroll menu down"
        >
          <ChevronDown size={40} strokeWidth={2.25} />
        </button>

        <div className="pointer-events-none absolute top-[25.5%] right-2 z-110">
          <span
            className={cn(
              'font-lazydog text-rrb-yellow text-[clamp(16px,6vw,20px)] leading-tight',
              '[-webkit-text-stroke:3px_black] [paint-order:stroke_fill]',
              'filter-[drop-shadow(0_-2px_0_var(--color-black))]'
            )}
          >
            SCROLL ME
          </span>
        </div>

        <div className="pointer-events-none absolute top-[65%] -left-4 z-40 -rotate-90">
          <span
            className={cn(
              'font-lazydog text-rrb-yellow text-[clamp(16px,6vw,20px)] leading-tight',
              '[-webkit-text-stroke:3px_black] [paint-order:stroke_fill]',
              'filter-[drop-shadow(0_-2px_0_var(--color-black))]'
            )}
          >
            CLICK ME
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="relative h-full w-full cursor-grab touch-pan-y px-4 active:cursor-grabbing"
            onWheel={handleWheel}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={0.14}
            dragMomentum={false}
            onDragStart={() => setIsDragging(true)}
            onDrag={handleDrag}
            onDragEnd={handleDragEnd}
          >
            <LayoutGroup id={`mobile-menu-${selectedCategory}`}>
              {renderOffsets.map((offset) => {
                const cardIndex = focusedIndex + offset;
                if (cardIndex < 0 || cardIndex >= filteredItems.length) {
                  return null;
                }

                const item = filteredItems[cardIndex];
                const displayDistance = cardIndex - visualFocusedIndex;
                const absDistance = Math.abs(displayDistance);
                const isFocused = absDistance < 0.35;
                const isVisible = absDistance <= VISIBLE_OFFSET;
                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={false}
                    animate={{
                      y: getCardYOffset(displayDistance),
                      scale: getCardScale(displayDistance),
                      opacity: isVisible ? 1 : 0,
                    }}
                    transition={{
                      y: isDragging
                        ? { type: 'tween', duration: 0.12 }
                        : {
                            type: 'spring',
                            stiffness: 190,
                            damping: 28,
                            mass: 0.95,
                          },
                      scale: {
                        type: 'spring',
                        stiffness: 210,
                        damping: 30,
                        mass: 0.9,
                      },
                      opacity: { duration: 0.2 },
                    }}
                    className={cn(
                      'absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2',
                      isVisible ? 'pointer-events-auto' : 'pointer-events-none'
                    )}
                    style={{ zIndex: 100 - absDistance }}
                  >
                    {isFocused ? (
                      <ThumbnailCard
                        layoutId={`menu-card-${item.id}`}
                        item={item}
                        onClick={() => setSelectedItem(item)}
                        sizeStyle={{ width: '41.67svh', height: '41.67svh' }}
                      />
                    ) : (
                      <motion.button
                        type="button"
                        layoutId={`menu-card-${item.id}`}
                        onClick={() => setFocusedIndex(cardIndex)}
                        className={cn(
                          'font-inter text-rrb-yellow relative mx-auto flex h-[7svh] w-[72dvw] overflow-hidden',
                          'bg-rrb-white items-center justify-center border-[1.5px] border-black',
                          'rounded-xs px-4 text-[clamp(14px,3vw,16px)] font-extrabold tracking-[1.5px] uppercase',
                          '[-webkit-text-stroke:2.5px_black] [paint-order:stroke_fill]'
                        )}
                        aria-label={`Focus ${item.topName} ${item.bottomName}`}
                      >
                        <img
                          src={item.img}
                          alt=""
                          aria-hidden="true"
                          className={cn(
                            'pointer-events-none absolute top-1/2 left-1/2 z-0 object-cover',
                            '-translate-x-1/2 -translate-y-1/2',
                            absDistance <= 1
                              ? 'h-[180%] w-[180%]'
                              : 'h-[160%] w-[160%]'
                          )}
                        />

                        <span className="relative z-10">
                          {item.topName} {item.bottomName}
                        </span>
                      </motion.button>
                    )}
                  </motion.div>
                );
              })}
            </LayoutGroup>
          </motion.div>
        </AnimatePresence>
      </div>

      {selectedItem && (
        <DisplayCard
          item={selectedItem}
          allItems={filteredItems}
          onClose={() => setSelectedItem(null)}
        />
      )}
    </>
  );
};
