import { Link } from 'react-router';
import { ArrowRight } from 'lucide-react';
import { LocationsBox } from './LocationsBox';
import { cn } from '~/lib/utils';

export function AboutUs() {
  return (
    <>
      <AboutUsMobile />
      <AboutUsDesktop />
    </>
  );
}

// --- SUB-COMPONENTS ---
function AboutUsMobile() {
  return (
    <section className="bg-bg-white px-6 py-20 text-center md:hidden">
      <div className="mx-auto">
        {/* HEADING 1: Best Fried Rice in Bali */}
        <h2 className="font-lazydog mb-0 text-[clamp(28px,8vw,36px)] leading-[0.25] tracking-tight text-black uppercase">
          Best Fried Rice in Bali
        </h2>

        {/* HEADING 2: Since 2023 */}
        <div className="relative mb-10 flex justify-center">
          <span
            className="font-inter font-black tracking-wider uppercase"
            style={{
              fontSize: 'clamp(40px,12vw,60px)',
              WebkitTextStroke: '2px var(--color-black)',
              filter: `drop-shadow(0px 2px 0px var(--color-black))`,
            }}
          >
            Since 2023
          </span>
          <span
            className="font-inter text-rrb-orange absolute text-[clamp(40px,12vw,60px)] font-black tracking-wider uppercase"
            aria-hidden="true"
          >
            Since 2023
          </span>
        </div>

        {/* BODY TEXT */}
        <div className="font-inter space-y-6 text-left text-[clamp(15px,4.5vw,18px)] leading-snug font-semibold text-black">
          <p>
            FRIED RICE, DONE RIGHT—and always since 2023. Rice Republic Bali
            brings cult favorite flavors like Republic fried rice (yes, it’s a
            legend) and anchovy-kicked Kampung fried rice, served anytime—in
            Canggu and Umalas.
          </p>
          <p>
            We’re more than plates—we’re a 24/7 comfort food community where
            every bite is casual, witty, and built to share.
          </p>
        </div>

        {/* LOCATIONS BOX */}
        <LocationsBox />
      </div>
    </section>
  );
}

function AboutUsDesktop() {
  return (
    <section className="bg-bg-white hidden w-full px-20 py-22 md:block">
      <div className="mx-auto flex items-center justify-between gap-16">
        <div className="flex flex-1 flex-col text-left">
          <h2 className="font-lazydog text-[56px] leading-none tracking-tight text-black uppercase">
            Best Fried Rice in Bali
          </h2>

          <div className="relative -mt-2 mb-6">
            <span
              className={cn(
                'font-inter text-rrb-orange text-[70px] font-extrabold tracking-tight uppercase',
                'filter-[drop-shadow(0px_2px_0px_black)] [-webkit-text-stroke:2px_black]',
                '[paint-order:stroke_fill]'
              )}
            >
              Since 2023
            </span>
          </div>

          <div className="font-inter -mr-6 space-y-8 text-[22.5px] leading-[1.15] font-semibold tracking-tight text-black">
            <p>
              FRIED RICE, DONE RIGHT—and always since 2023. Rice Republic Bali
              brings cult favorite flavors like Republic fried rice (yes, it's a
              legend) and anchovy-kick Kampung fried rice, served anytime—in
              Canggu and Umalas.
            </p>
            <p>
              We're more than plates—we're a 24/7 comfort food community where
              every bite is casual, witty, and built to share.
            </p>
          </div>

          {/* DISCOVER MORE BUTTON */}
          <Link
            to="/about"
            className="group bg-bg-white mt-10 flex w-fit items-center border-2 border-black transition-all"
          >
            <span className="font-inter px-4 pt-2 pb-1 text-[20px] font-extrabold tracking-tight text-black uppercase">
              Discover More
            </span>
            <div className="flex h-full items-center justify-center border-l-2 border-black py-2 pr-2 pl-2 transition-colors group-hover:bg-black group-hover:text-white">
              <ArrowRight size={32} strokeWidth={2.5} />
            </div>
          </Link>
        </div>

        {/* LOCATIONS BOX */}
        <div className="flex-1">
          <LocationsBox />
        </div>
      </div>
    </section>
  );
}
