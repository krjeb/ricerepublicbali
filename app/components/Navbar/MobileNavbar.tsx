import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { Menu, X, ChevronDown } from 'lucide-react';
import { COLOR_MAP, LOGO_COMPONENT, LOGO_COLOR_CLASS } from './constants';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu', hasDropdown: true },
  { label: 'Gallery', href: '/gallery' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
];

// Navigation Links (Internal Sub-Component)
function NavLinks({ onClose }: { onClose: () => void }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.key]);

  // The 3D shadow press effect
  const pressEffect =
    'transition-all active:filter-[drop-shadow(3px_3px_0px_var(--color-black))]';

  return (
    <nav className="font-inter text-rrb-yellow flex flex-col items-start justify-start space-y-3 text-[30px] font-black tracking-wider uppercase">
      {/* HOME */}
      <Link to="/" onClick={onClose} className={pressEffect}>
        Home
      </Link>

      {/* MENU */}
      <div className="flex w-full flex-col">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`flex items-center gap-2 text-left uppercase transition-all duration-300 ${
            isMenuOpen ? `filter-[drop-shadow(3px_3px_0px_black)]` : ''
          }`}
        >
          Menu
          <ChevronDown
            size={32}
            strokeWidth={3.75}
            strokeLinecap="square"
            strokeLinejoin="miter"
            className={`transition-transform duration-300 ${isMenuOpen ? 'rotate-180' : ''}`}
          />
        </button>

        {/* Menu Dropdown Content */}
        <div
          className={`flex flex-col space-y-1 overflow-hidden pl-6 text-[28px] tracking-wider uppercase transition-all duration-600 ease-in-out ${
            isMenuOpen
              ? 'mt-4 max-h-100 opacity-100'
              : 'pointer-events-none max-h-0 opacity-0'
          }`}
        >
          <Link to="/menu?category=fried-rice" onClick={onClose}>
            Fried Rice
          </Link>
          <Link to="/menu?category=noodles" onClick={onClose}>
            Noodles
          </Link>
          <Link to="/menu?category=pad-thai" onClick={onClose}>
            Pad Thai
          </Link>
          <Link to="/menu?category=stir-fry" onClick={onClose}>
            Stir Fry
          </Link>
          <Link to="/menu?category=chow-mein" onClick={onClose}>
            Chow Mein
          </Link>
        </div>
      </div>

      {/* GALLERY, ABOUT, BLOG */}
      {NAV_LINKS.filter((link) => !['Home', 'Menu'].includes(link.label)).map(
        (link) => (
          <Link
            key={link.label}
            to={link.href}
            onClick={onClose}
            className={pressEffect}
          >
            {link.label}
          </Link>
        )
      )}
    </nav>
  );
}

interface NavbarProps {
  variant?: 'yellow' | 'orange' | 'white';
}

export function MobileNavbar({ variant = 'yellow' }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const effectiveVariant = isOpen ? 'yellow' : variant;
  const Logo = LOGO_COMPONENT[effectiveVariant];

  // Scroll-lock logic
  useEffect(() => {
    if (isOpen) {
      document.documentElement.classList.add('no-scroll');
      document.body.classList.add('no-scroll');
    } else {
      document.documentElement.classList.remove('no-scroll');
      document.body.classList.remove('no-scroll');
    }

    // Cleanup: Remove class if component unmounts while menu is open
    return () => {
      document.documentElement.classList.remove('no-scroll');
      document.body.classList.remove('no-scroll');
    };
  }, [isOpen]);

  return (
    <header className="absolute top-0 left-0 z-120 w-full md:hidden">
      {/* NAVBAR */}
      <nav className="relative z-100 flex w-full items-center p-6">
        <div className="grid w-full grid-cols-3 items-center">
          {/* LEFT SPACER */}
          <div className="flex justify-start" />

          {/* CENTER LOGO */}
          <div className="flex justify-center">
            <Link to="/" className="transition-transform active:scale-90">
              <Logo
                className={`-my-12 h-48 w-auto ${LOGO_COLOR_CLASS[effectiveVariant]}`}
                role="img"
                aria-label="Rice Republic Bali logo"
              />
            </Link>
          </div>

          {/* RIGHT NAVMENU */}
          <div className="flex justify-end pr-[35%]">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`${COLOR_MAP[effectiveVariant]} transition-colors duration-300`}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              <div className="relative flex items-center justify-center">
                <div
                  className={`absolute transition-all duration-300 ease-in-out ${
                    isOpen ? 'rotate-0 opacity-100' : 'rotate-90 opacity-0'
                  }`}
                >
                  <X size={48} strokeWidth={2.75} />
                </div>

                <div
                  className={`absolute transition-all duration-300 ease-in-out ${
                    isOpen ? '-rotate-90 opacity-0' : 'rotate-0 opacity-100'
                  }`}
                >
                  <Menu size={44} strokeWidth={3.25} />
                </div>
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* BACKGROUND (DROPDOWN) */}
      <div
        className={`fixed inset-0 z-50 bg-[#fe6305] transition-transform duration-650 ease-in-out ${
          isOpen ? 'translate-y-0' : '-translate-y-full'
        }`}
      />

      {/* NAVLINKS */}
      <div
        className={`fixed inset-0 z-60 flex flex-col items-start justify-start px-14 pt-[27.5dvh] transition-opacity duration-300 ${
          isOpen ? 'opacity-100 delay-200' : 'pointer-events-none opacity-0'
        }`}
      >
        <NavLinks onClose={() => setIsOpen(false)} />
        <p className="font-inter text-rrb-yellow pt-6 text-xs font-semibold tracking-[0.2em]">
          CANGGU / UMALAS
        </p>
      </div>
    </header>
  );
}
