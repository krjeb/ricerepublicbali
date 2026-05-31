import { Link, useLocation } from 'react-router';
import { motion } from '~/lib/motion';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
];

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://www.instagram.com/ricerepublicbali' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@ricerepublicbali' },
  { label: 'Gojek', href: 'https://www.tiktok.com/@ricerepublicbali' },
  { label: 'Grab', href: 'https://www.tiktok.com/@ricerepublicbali' },
];

const panelBaseClass =
  'rounded-2xl border-2 border-black bg-rrb-orange text-center';

// Animation variants
const linkVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: (index: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      delay: index * 0.1,
    },
  }),
};

const rightPanelVariants = {
  hidden: { opacity: 0, x: 30 },
  visible: (index: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      delay: 0.5 + index * 0.2,
    },
  }),
};

const socialLinksContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.2,
      staggerChildren: 0.1,
    },
  },
};

const socialLinkVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

interface MobileFooterProps {
  footerVariant?:
    | 'yellow'
    | 'orange'
    | 'white'
    | 'menuPage'
    | 'aboutPage'
    | 'galleryPage';
}

const getFooterBackground = (footerVariant: string) => {
  switch (footerVariant) {
    case 'yellow':
      return 'bg-bg-white';
    case 'orange':
      return 'bg-rrb-orange';
    case 'white':
      return 'bg-rrb-orange';
    case 'menuPage':
      return 'bg-[#fe6305]';
    case 'galleryPage':
      return 'bg-rrb-white';
    default:
      return 'bg-[#f5f4f0]';
  }
};

export function MobileFooter({ footerVariant = 'yellow' }: MobileFooterProps) {
  const { pathname } = useLocation();

  return (
    <footer
      className={`${getFooterBackground(footerVariant)} w-full max-w-full overflow-x-clip px-2 pt-3 pb-2 text-black`}
    >
      <div key={pathname} className="mx-auto w-full max-w-full space-y-2">
        <div className="grid grid-cols-[1.02fr_1fr] gap-2">
          <nav
            aria-label="Footer navigation"
            className="bg-rrb-orange h-fit rounded-2xl border-2 border-black px-10"
          >
            <ul className="flex h-full flex-col items-center justify-center gap-3 py-12 text-center">
              {NAV_LINKS.map((link, index) => (
                <motion.li
                  key={link.href}
                  className="leading-[1.2]"
                  custom={index}
                  variants={linkVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '0px 0px -12% 0px' }}
                >
                  <Link
                    to={link.href}
                    className="font-lazydog text-[26px] tracking-wide text-white uppercase filter-[drop-shadow(0_3px_0_var(--color-black))] [-webkit-text-stroke:3px_black] [paint-order:stroke_fill]"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-2">
            <motion.section
              className={`${panelBaseClass} flex h-40 flex-col overflow-hidden text-center`}
              custom={0}
              variants={rightPanelVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '0px 0px -12% 0px' }}
            >
              <div className="flex grow flex-col items-center justify-center gap-1 px-2">
                <p className="font-lazydog text-[11px] leading-none tracking-[0.03em] text-black uppercase">
                  Jl. Canggu Padang Linjong
                </p>
                <p className="font-lazydog text-[11px] leading-none tracking-[0.03em] text-black uppercase">
                  Jl. Dukuh Indah, Umalas
                </p>
              </div>
              <div className="bg-rrb-orange mt-auto rounded-[14px] px-4 pt-3 pb-2 shadow-[0_-4px_0_black]">
                <span className="font-lazydog text-[28px] leading-none tracking-normal text-white uppercase [-webkit-text-stroke:3px_black] [paint-order:stroke_fill]">
                  Serving at
                </span>
              </div>
            </motion.section>

            <motion.section
              className={`${panelBaseClass} flex h-33.75 flex-col overflow-hidden text-center`}
              custom={1}
              variants={rightPanelVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '0px 0px -12% 0px' }}
            >
              <div className="flex grow flex-col items-center justify-center gap-1 px-2">
                <p className="font-lazydog text-[11px] leading-none tracking-[0.03em] text-black uppercase">
                  Canggu: 24/7
                </p>
                <p className="font-lazydog text-[11px] leading-none tracking-[0.03em] text-black uppercase">
                  Umalas: 2 p.m. - midnight
                </p>
              </div>
              <div className="bg-rrb-orange mt-auto rounded-[14px] px-3 pt-3 pb-2 shadow-[0_-4px_0_black]">
                <span className="font-lazydog text-[28px] leading-none tracking-normal text-white uppercase [-webkit-text-stroke:3px_black] [paint-order:stroke_fill]">
                  Opening Hr
                </span>
              </div>
            </motion.section>
          </div>
        </div>

        <motion.div
          className="mr-2 flex max-w-full justify-start gap-2"
          variants={socialLinksContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '0px 0px -12% 0px' }}
        >
          {SOCIAL_LINKS.map((link, index) => (
            <motion.a
              key={link.label}
              href={link.href}
              target={
                link.label !== 'Gojek' && link.label !== 'Grab'
                  ? '_blank'
                  : undefined
              }
              rel={
                link.label !== 'Gojek' && link.label !== 'Grab'
                  ? 'noreferrer'
                  : undefined
              }
              className="bg-rrb-orange flex h-fit shrink-0 items-center justify-center rounded-2xl border-2 border-black text-center shadow-[0_4px_0_#212121]"
              variants={socialLinkVariants}
            >
              <span className="font-lazydog px-2 pt-4 pb-2 text-[20.2px] leading-none tracking-[0.02em] text-white uppercase [-webkit-text-stroke:3px_black] [paint-order:stroke_fill]">
                {link.label}
              </span>
            </motion.a>
          ))}
        </motion.div>

        <div className="flex items-center justify-center gap-2 pt-1 pb-1 text-black">
          <span className="font-lazydog flex h-8 w-8 items-center justify-center rounded-full border-3 border-black pt-2 pr-px pb-1 text-[24px] leading-none">
            C
          </span>
          <p className="font-lazydog text-[20px] leading-none tracking-tight text-black uppercase">
            2026 Rice Republic Bali
          </p>
        </div>
      </div>
    </footer>
  );
}
