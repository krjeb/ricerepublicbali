import { X } from 'lucide-react';
import { cn } from '~/lib/utils';
import { motion, AnimatePresence } from '~/lib/motion';
import { Link } from 'react-router';
import { MENU_CATEGORIES } from './constants';
import { useMenu } from '~/context/MenuContext';
import { useEffect } from 'react';

// Category Card (Internal Sub-Component)
function CategoryBox({
  label,
  imageSrc,
  href,
  onSelect,
}: {
  label: string;
  imageSrc: string;
  href: string;
  onSelect?: () => void;
}) {
  return (
    <Link
      to={{
        pathname: '/menu',
        search: `category=${href}`,
      }}
      onClick={onSelect}
      className="group bg-rrb-orange relative aspect-square overflow-hidden rounded-sm border-2 border-[#000000] transition-transform active:scale-95"
    >
      {/* REPEATING BACKGROUND TEXT */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center overflow-hidden select-none">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="relative leading-none">
            {/* BOTTOM LAYER: The stroke */}
            <span
              className="font-inter leading-[clamp(5, 1vw, 6)] text-[clamp(18px,5vw,22px)] font-extrabold -tracking-wide uppercase md:text-[18px] md:leading-5"
              style={{
                WebkitTextStroke: '2.5px black',
                color: 'transparent',
              }}
            >
              {label}
            </span>

            {/* TOP LAYER: The mask */}
            <span
              className="font-inter text-rrb-white leading-[clamp(5, 1vw, 6)] absolute inset-0 text-[clamp(18px,5vw,22px)] font-extrabold -tracking-wide uppercase md:text-[18px] md:leading-5"
              aria-hidden="true"
            >
              {label}
            </span>
          </div>
        ))}
      </div>

      {/* DISH IMAGE */}
      <div className="relative z-10 flex h-full w-full items-center justify-center p-4 transition-transform">
        <motion.img
          src={imageSrc}
          alt={label}
          className="h-full w-full scale-125 object-cover md:scale-140"
          initial={{ rotate: 0 }}
          whileHover={{
            rotate: -360,
            transition: { repeat: Infinity, duration: 4, ease: 'linear' },
          }}
          transition={{ duration: 0 }}
        />
      </div>
    </Link>
  );
}

export function MenuOverlay() {
  const { isOpen, openMenu, closeMenu, setIsOpen } = useMenu();

  // Define mobile-specific and desktop-specific animation variants
  const variants = {
    initial: {
      y:
        typeof window !== 'undefined' && window.innerWidth < 768 ? '100%' : -20,
      opacity: 0,
      scale:
        typeof window !== 'undefined' && window.innerWidth < 768 ? 1 : 0.95,
    },
    animate: {
      y: 0,
      opacity: 1,
      scale: 1,
    },
    exit: {
      y:
        typeof window !== 'undefined' && window.innerWidth < 768 ? '100%' : -10,
      opacity: 0,
      scale:
        typeof window !== 'undefined' && window.innerWidth < 768 ? 1 : 0.95,
    },
  };

  // Scroll-lock logic
  useEffect(() => {
    if (isOpen) {
      document.documentElement.classList.add('no-scroll');
      document.body.classList.add('no-scroll');
    } else {
      document.documentElement.classList.remove('no-scroll');
      document.body.classList.remove('no-scroll');
    }

    // Always cleanup when the component unmounts
    return () => {
      document.documentElement.classList.remove('no-scroll');
      document.body.classList.remove('no-scroll');
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="pointer-events-none fixed inset-0 z-120 flex items-end justify-center transition-opacity duration-300 md:items-start md:justify-end md:p-12">
          {/* BACKGROUND */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-auto absolute inset-0 z-0 bg-black/60 md:hidden"
            onClick={closeMenu}
          />

          {/* RESPONSIVE PANEL */}
          <motion.div
            style={{ originX: 1, originY: 0 }}
            initial={variants.initial}
            animate={variants.animate}
            exit={variants.exit}
            onMouseEnter={openMenu}
            onMouseLeave={closeMenu}
            transition={{
              duration:
                typeof window !== 'undefined' && window.innerWidth < 768
                  ? 0.4
                  : 0.2,
              ease: 'easeOut',
            }}
            className={cn(
              'bg-rrb-white pointer-events-auto relative z-10 w-full px-6 pt-6 md:px-4 md:pt-4',
              // MOBILE: Slide-up
              'mx-[4%] mb-[4%] max-h-dvh rounded-lg pb-0',
              // DESKTOP: Dropdown
              'md:mt-20 md:mr-4 md:max-w-165 md:rounded-xs md:pb-0'
            )}
          >
            {/* BRIDGE: Closes the gap between button and menu overlay */}
            <div className="absolute -top-5 right-0 hidden h-5 w-full md:block" />

            {/* DISH GRID */}
            <div className="grid grid-cols-2 gap-4 pb-14 md:grid-cols-4 md:pb-4">
              {MENU_CATEGORIES.map((cat) => (
                <CategoryBox
                  key={cat.label}
                  {...cat}
                  onSelect={() => setIsOpen(false)}
                />
              ))}
            </div>

            {/* CLOSE BUTTON (Mobile Only) */}
            <div className="absolute right-0 bottom-0 md:hidden">
              <button
                onClick={closeMenu}
                className="text-rrb-orange items-center p-2 transition-transform active:scale-75"
              >
                <X size={40} strokeWidth={3.5} />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
