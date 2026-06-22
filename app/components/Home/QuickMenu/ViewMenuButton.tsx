import { Link } from 'react-router';
import { motion } from '~/lib/motion';
import { useEffect, useRef, useState } from 'react';
import { cn } from '~/lib/utils';
import { ClipboardList, ChevronDown } from 'lucide-react';

interface ViewMenuButtonProps {
  onClick?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  isOpen?: boolean;
}

export function ViewMenuButton({
  onClick,
  onMouseEnter,
  onMouseLeave,
  isOpen,
}: ViewMenuButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [bottomValue, setBottomValue] = useState('[3%]');

  useEffect(() => {
    // Adjust button position to prevent overlapping with footer
    const adjustButtonPosition = () => {
      const footer = document.querySelector('footer');
      if (!footer || !buttonRef.current) return;

      const footerRect = footer.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const buttonHeight = 88; // h-22 w-22 = 88px
      const padding = 16; // 1rem padding

      // Calculate distance from bottom of viewport to top of footer
      const distanceToFooter = viewportHeight - footerRect.top;

      // If footer is visible and too close, adjust button position
      if (distanceToFooter > 0) {
        const safeBottom = distanceToFooter + padding + buttonHeight;
        const bottomPercent = (safeBottom / viewportHeight) * 100;
        setBottomValue(`[${bottomPercent}%]`);
      } else {
        // Footer is below viewport, use default position
        setBottomValue('[3%]');
      }
    };

    // Adjust on scroll and resize
    window.addEventListener('scroll', adjustButtonPosition);
    window.addEventListener('resize', adjustButtonPosition);

    // Initial adjustment
    adjustButtonPosition();

    return () => {
      window.removeEventListener('scroll', adjustButtonPosition);
      window.removeEventListener('resize', adjustButtonPosition);
    };
  }, []);

  const dynamicColorClass =
    'transition-all duration-500 fill-[#fe6305] [[data-section=dishes]_&]:fill-bg-white';
  const dynamicIconClass =
    'transition-all duration-500 text-[#fe6305] [[data-section=dishes]_&]:text-bg-white';

  return (
    <>
      {/* MOBILE */}
      <button
        ref={buttonRef}
        onClick={onClick}
        aria-label="View menu"
        className={cn(
          'group fixed right-[6%] z-80 flex items-center justify-center transition-transform active:scale-90 md:hidden',
          'animate-entrance-mobile'
        )}
        style={{
          bottom: bottomValue.replace(/[\[\]]/g, ''),
        }}
      >
        <svg
          viewBox="0 0 100 100"
          className="h-22 w-22 animate-[spin_6s_linear_infinite_reverse]"
        >
          <defs>
            <path
              id="circlePath"
              d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
            />
          </defs>
          <text
            className={cn(
              'font-lazydog font-regular text-[22px] -tracking-wide',
              dynamicColorClass
            )}
            style={{ fontFamily: 'lazydog, sans-serif' }}
          >
            <textPath xlinkHref="#circlePath">View Menu View Menu</textPath>
          </text>
        </svg>

        <div className="absolute flex h-16 w-16 items-center justify-center rounded-full transition-all">
          <ClipboardList
            size={42}
            className={dynamicIconClass}
            strokeWidth={2}
          />
        </div>
      </button>

      {/* DESKTOP */}
      <div
        className="relative hidden md:block"
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        <Link to="/menu" className="block cursor-pointer">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{
              scale: 0.95,
              y: 5,
              transition: { duration: 0.1 },
            }}
            className={cn(
              'font-lazydog flex items-center gap-2 border-3 border-black px-5 pt-2 pb-3 text-[28px] tracking-tight text-white transition-colors duration-200',
              'bg-rrb-orange',
              'hover:text-rrb-yellow'
            )}
            style={{
              WebkitTextStroke: '4px black',
              paintOrder: 'stroke fill',
            }}
          >
            <span className="uppercase filter-[drop-shadow(0px_2px_0px_black)]">
              Menu
            </span>
            <span
              className="relative inline-flex items-center justify-center pt-1.5"
              style={{ transform: 'scaleX(0.98)' }}
            >
              {/* Border layer */}
              <ChevronDown
                size={34}
                strokeWidth={5.5}
                strokeLinecap="square"
                strokeLinejoin="miter"
                className="absolute text-black"
              />
              {/* Foreground layer */}
              <ChevronDown
                size={34}
                strokeWidth={2.5}
                strokeLinecap="square"
                strokeLinejoin="miter"
                className={cn(
                  'relative transition-colors duration-200',
                  isOpen ? 'text-rrb-yellow' : 'text-white'
                )}
              />
            </span>
          </motion.button>
        </Link>
      </div>
    </>
  );
}
