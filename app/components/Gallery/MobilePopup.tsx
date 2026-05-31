import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type TouchEvent,
} from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

type PopupImage = Readonly<{
  src: string;
  alt: string;
  imgClassName?: string;
}>;

interface MobilePopupProps {
  images: ReadonlyArray<PopupImage>;
  isOpen: boolean;
  startIndex: number;
  onClose: () => void;
}

const swipeThreshold = 50;

export function MobilePopup({
  images,
  isOpen,
  startIndex,
  onClose,
}: MobilePopupProps) {
  const [currentIndex, setCurrentIndex] = useState(startIndex);
  const [direction, setDirection] = useState<1 | -1 | 0>(0);
  const touchStartX = useRef<number | null>(null);
  const touchDeltaX = useRef(0);

  const hasImages = images.length > 0;
  const hasMultiple = images.length > 1;

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    setCurrentIndex(startIndex);
    setDirection(0);
  }, [isOpen, startIndex]);

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;

    if (isOpen) {
      root.classList.add('no-scroll');
      body.classList.add('no-scroll');
    } else {
      root.classList.remove('no-scroll');
      body.classList.remove('no-scroll');
    }

    return () => {
      root.classList.remove('no-scroll');
      body.classList.remove('no-scroll');
    };
  }, [isOpen]);

  const handlePrev = useCallback(() => {
    if (!hasMultiple) {
      return;
    }

    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [hasMultiple, images.length]);

  const handleNext = useCallback(() => {
    if (!hasMultiple) {
      return;
    }

    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [hasMultiple, images.length]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrev();
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, isOpen, onClose]);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
    touchDeltaX.current = 0;
  };

  const handleTouchMove = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) {
      return;
    }

    const currentX = event.touches[0]?.clientX ?? touchStartX.current;
    touchDeltaX.current = currentX - touchStartX.current;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null) {
      return;
    }

    if (Math.abs(touchDeltaX.current) >= swipeThreshold) {
      if (touchDeltaX.current > 0) {
        handlePrev();
      } else {
        handleNext();
      }
    }

    touchStartX.current = null;
    touchDeltaX.current = 0;
  };

  if (!isOpen || !hasImages) {
    return null;
  }

  const activeImage = images[currentIndex];

  return (
    <div
      className="fixed inset-0 z-900 flex items-center justify-center px-4 py-8"
      role="dialog"
      aria-modal="true"
      aria-label="Gallery image"
      onPointerDown={onClose}
    >
      <div className="absolute inset-0 bg-black/80" />

      <div
        className="bg-rrb-white relative z-10 w-full max-w-105 overflow-hidden border-2 border-black shadow-[6px_6px_0_var(--color-black)]"
        onPointerDown={(event) => event.stopPropagation()}
      >
        <div className="bg-rrb-orange flex h-10 items-center justify-between border-b-2 border-black py-1 pr-0 pl-3">
          <div className="flex items-center gap-2">
            <span className="h-3.5 w-3.5 rounded-full bg-white" />
            <span className="h-3.5 w-3.5 rounded-full bg-white" />
            <span className="h-3.5 w-3.5 rounded-full bg-white" />
          </div>

          <button
            type="button"
            onClick={onClose}
            className="-pr-2 flex h-10 w-10 items-center justify-center border-l-2 border-l-black bg-amber-400/0 text-white"
            aria-label="Close gallery"
          >
            <X size={32} strokeWidth={2.5} />
          </button>
        </div>

        <div
          className="relative h-[260px] w-full overflow-hidden bg-black"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.img
              key={currentIndex}
              src={activeImage.src}
              alt={activeImage.alt}
              className={`absolute inset-0 h-full w-full object-cover ${
                activeImage.imgClassName ?? ''
              }`.trim()}
              custom={direction}
              initial={(custom) => ({
                opacity: 0,
                x: custom === 1 ? 40 : custom === -1 ? -40 : 0,
              })}
              animate={{ opacity: 1, x: 0 }}
              exit={(custom) => ({
                opacity: 0,
                x: custom === 1 ? -40 : custom === -1 ? 40 : 0,
              })}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            />
          </AnimatePresence>

          {hasMultiple ? (
            <>
              <button
                type="button"
                onClick={handlePrev}
                className="absolute top-1/2 left-2 z-10 -translate-y-1/2 rounded-full text-white"
                aria-label="Previous image"
              >
                <ChevronLeft size={28} strokeWidth={2.5} />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="absolute top-1/2 right-2 z-10 -translate-y-1/2 rounded-full text-white"
                aria-label="Next image"
              >
                <ChevronRight size={28} strokeWidth={2.5} />
              </button>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
