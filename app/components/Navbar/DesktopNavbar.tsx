import { Link, useLocation } from 'react-router';
import { motion, type Variants } from '~/lib/motion';
import { LOGO_COMPONENT, LOGO_COLOR_CLASS } from './constants';
import { ViewMenuButton } from '../Home/QuickMenu';
import { useMenu } from '~/context/MenuContext';

const NAV_LINKS = [
  { name: 'Home', to: '/' },
  { name: 'About', to: '/about' },
  { name: 'Blog', to: '/blog' },
  { name: 'Gallery', to: '/gallery' },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.8,
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { scale: 0, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { type: 'spring', stiffness: 300, damping: 24 },
  },
};

function NavLink({
  name,
  to,
  baseColor,
}: {
  name: string;
  to: string;
  baseColor: string;
}) {
  return (
    <Link to={to}>
      <motion.span
        className="font-lazydog relative block cursor-pointer text-[28px] tracking-tight filter-[drop-shadow(0px_2px_0px_var(--color-black))]"
        style={{
          color: baseColor,
          WebkitTextStroke: '4px black',
          paintOrder: 'stroke fill',
        }}
        whileHover={{ color: `var(--color-rrb-white)`, scale: 1.1 }}
        whileTap={{
          y: -5,
          transition: { duration: 0.05 },
        }}
      >
        {name}
      </motion.span>
    </Link>
  );
}

interface NavbarProps {
  variant?: 'yellow' | 'orange' | 'white';
}

export function DesktopNavbar({ variant = 'yellow' }: NavbarProps) {
  const { openMenu, closeMenu, isOpen } = useMenu();
  const Logo = LOGO_COMPONENT[variant];
  const { pathname } = useLocation();
  const isBlogRoute = pathname === '/blog' || pathname.startsWith('/blog/');
  const navLinkBaseColor = isBlogRoute
    ? 'var(--color-rrb-orange)'
    : 'var(--color-rrb-yellow)';

  return (
    <motion.nav
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="absolute top-0 left-0 z-50 hidden w-full items-center justify-between px-12 py-4 md:flex"
    >
      {/* LEFT SIDE: Home, About, Blog */}
      <div className="relative top-4 left-4 flex gap-14">
        {NAV_LINKS.slice(0, 3).map((link) => (
          <motion.div key={link.name} variants={itemVariants}>
            <NavLink
              name={link.name}
              to={link.to}
              baseColor={navLinkBaseColor}
            />
          </motion.div>
        ))}
      </div>

      {/* CENTER: Logo */}
      <motion.div
        className="absolute top-4 left-1/2 -translate-x-1/2"
        variants={itemVariants}
      >
        <Link key="Home" to="/">
          <Logo
            className={`-my-12 h-52 w-auto active:scale-95 ${LOGO_COLOR_CLASS[variant]}`}
            role="img"
            aria-label="Rice Republic Bali logo"
          />
        </Link>
      </motion.div>

      {/* RIGHT SIDE: Gallery, Menu */}
      <div className="relative top-4 right-4 flex items-center gap-14">
        {NAV_LINKS.slice(3, 4).map((link) => (
          <motion.div key={link.name} variants={itemVariants}>
            <NavLink
              name={link.name}
              to={link.to}
              baseColor={navLinkBaseColor}
            />
          </motion.div>
        ))}

        {/* MENU BUTTON */}
        <div
          className="relative"
          onMouseEnter={openMenu}
          onMouseLeave={closeMenu}
        >
          <ViewMenuButton isOpen={isOpen} />
        </div>
      </div>
    </motion.nav>
  );
}
