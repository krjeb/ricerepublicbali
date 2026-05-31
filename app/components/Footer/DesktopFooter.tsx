import { Link } from 'react-router';
import LogoYellow from '~/assets/images/branding/logo-monochrome.svg?react';
import { DELIVERY_LINKS } from './deliveryLinks';

const NAV_LINKS = [
  { name: 'Home', to: '/' },
  { name: 'Menu', to: '/menu' },
  { name: 'Gallery', to: '/gallery' },
  { name: 'About', to: '/about' },
  { name: 'Blog', to: '/blog' },
];

const SOCIAL_LINKS = [
  { name: 'Instagram', href: 'https://www.instagram.com/ricerepublicbali' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@ricerepublicbali' },
];

interface DesktopFooterProps {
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
      return 'bg-bg-white';
    case 'menuPage':
      return 'bg-[#fe6305]';
    case 'aboutPage':
      return 'bg-rrb-white';
    case 'galleryPage':
      return 'bg-rrb-white';
    default:
      return 'bg-[#f5f4f0]';
  }
};

const cardClass = 'rounded-2xl border-2 border-black bg-[#fe6305]';

export function DesktopFooter({
  footerVariant = 'yellow',
}: DesktopFooterProps) {
  return (
    <footer className={`${getFooterBackground(footerVariant)} p-3 text-black`}>
      <div className="-mb-2 grid w-max grid-cols-[22.5rem_22.5rem_12rem_17rem_17rem] gap-3 pt-1">
        <section
          className={`${cardClass} flex h-50 items-center justify-center px-8`}
        >
          <LogoYellow
            className="-mx-20 -mb-4 h-86 w-auto text-[#ffee06]"
            role="img"
            aria-label="Rice Republic Bali logo"
          />
        </section>

        <section
          className={`${cardClass} flex h-50 items-center justify-center pb-3 text-center`}
        >
          <h2 className="font-lazydog text-rrb-yellow text-[56px] leading-[1.2] tracking-tight uppercase filter-[drop-shadow(-2px_6px_0_black)] [-webkit-text-stroke:4px_black] [paint-order:stroke_fill]">
            Fried Rice
            <br />
            Done Right
          </h2>
        </section>

        <nav
          aria-label="Desktop footer navigation"
          className={`${cardClass} flex h-71.5 items-center justify-center px-8`}
        >
          <ul className="space-y-2 text-center">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.to}
                  className="font-lazydog hover:text-rrb-yellow transform-all text-[32px] leading-none tracking-tight text-white uppercase filter-[drop-shadow(0_3px_0_black)] duration-300 [-webkit-text-stroke:4px_black] [paint-order:stroke_fill]"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex h-71.5 flex-col gap-3">
          <section
            className={`${cardClass} flex h-50 flex-col overflow-hidden text-center`}
          >
            <div className="flex grow flex-col items-center justify-center px-2">
              <p className="font-lazydog text-[16px] leading-none tracking-[0.03em] text-black uppercase">
                Jl. Canggu Padang Linjong
              </p>
              <p className="font-lazydog text-[16px] leading-none tracking-[0.03em] text-black uppercase">
                Jl. Dukuh Indah, Umalas
              </p>
            </div>
            <div className="mt-auto rounded-2xl bg-[#fe6305] px-2 py-2 shadow-[0_-5px_0_black]">
              <span className="font-lazydog text-[32px] leading-none text-white uppercase [-webkit-text-stroke:5px_black] [paint-order:stroke_fill]">
                Serving At
              </span>
            </div>
          </section>

          <section
            className={`${cardClass} flex h-44.25 flex-col overflow-hidden text-center`}
          >
            <div className="flex grow flex-col items-center justify-center">
              <p className="font-lazydog text-[16px] leading-none tracking-[0.03em] text-black uppercase">
                Canggu: 24/7
              </p>
              <p className="font-lazydog text-[16px] leading-none tracking-[0.03em] text-black uppercase">
                Umalas: 2 p.m. - midnight
              </p>
            </div>
            <div className="mt-auto rounded-2xl bg-[#fe6305] px-2 py-2 shadow-[0_-5px_0_black]">
              <span className="font-lazydog text-[32px] leading-none text-white uppercase [-webkit-text-stroke:5px_black] [paint-order:stroke_fill]">
                Opening Hr
              </span>
            </div>
          </section>
        </div>

        <div className="flex h-70.5 w-66 flex-col gap-3">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className={`${cardClass} transform-all flex h-20 items-center justify-center px-4 pb-1 filter-[drop-shadow(0_4px_0_black)] duration-300 hover:filter-[drop-shadow(0_0px_0_black)]`}
            >
              <span className="font-lazydog text-[36px] leading-none text-white uppercase [-webkit-text-stroke:4px_black] [paint-order:stroke_fill]">
                {link.name}
              </span>
            </a>
          ))}

          {DELIVERY_LINKS.map((link) => (
            <div
              key={link.name}
              className={`${cardClass} group transform-all relative flex h-20 items-center justify-center px-3 pb-1 filter-[drop-shadow(0_4px_0_black)] duration-300 hover:filter-[drop-shadow(0_0px_0_black)]`}
            >
              <span className="font-lazydog text-[36px] leading-none text-white uppercase transition-opacity duration-200 [-webkit-text-stroke:4px_black] [paint-order:stroke_fill] group-focus-within:opacity-0 group-hover:opacity-0">
                {link.name}
              </span>
              <div className="pointer-events-none absolute inset-0 flex items-end justify-center gap-2 pb-3.5 opacity-0 transition-opacity duration-200 group-focus-within:opacity-100 group-hover:opacity-100">
                {link.outlets.map((outlet) => (
                  <a
                    key={outlet.name}
                    href={outlet.href}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-rrb-orange font-lazydog pointer-events-auto rounded-xl border-2 border-black px-3 py-1 text-[18px] leading-none text-white uppercase shadow-[0_3px_0_black] [-webkit-text-stroke:3px_black] [paint-order:stroke_fill]"
                  >
                    {outlet.name}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        <section
          className={`${cardClass} col-span-2 -mt-21 flex h-18 items-center justify-center gap-3`}
          aria-label="Copyright"
        >
          <span className="font-lazydog flex h-10 w-10 items-center justify-center rounded-full border-3 border-black pr-px pb-1 text-[28px] leading-none">
            C
          </span>
          <p className="font-lazydog text-[28px] leading-none tracking-tight text-black uppercase">
            2026 Rice Republic Bali
          </p>
        </section>
      </div>
    </footer>
  );
}
