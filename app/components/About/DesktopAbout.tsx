export function DesktopAbout() {
  return (
    <section className="text-rrb-white border-t-rrb-white border-t-3 bg-[#fe6305]">
      <div className="about-accordion-overlay" aria-hidden="true">
        <div className="about-accordion-panel about-accordion-panel--1" />
        <div className="about-accordion-panel about-accordion-panel--2">
          <span className="about-accordion-label about-accordion-label--about">
            ABOUT
          </span>
        </div>
        <div className="about-accordion-panel about-accordion-panel--3">
          <span className="about-accordion-label about-accordion-label--us">
            US
          </span>
        </div>
      </div>
      <div className="about-accordion-content mx-auto grid min-h-screen grid-cols-3 grid-rows-2 items-start justify-start gap-8 px-12 pt-16">
        <div className="col-start-1 row-start-1 flex h-min items-start justify-start">
          <span className="font-inter text-rrb-white rotate-90 text-[160px] font-extrabold uppercase filter-[drop-shadow(0px_4px_0px_black)] [-webkit-text-stroke:4px_black] [paint-order:stroke_fill]">
            US
          </span>
        </div>

        <div className="col-start-2 row-start-2 -mt-28 -ml-124 flex items-start justify-start">
          <span className="font-inter rotate-90 text-[160px] font-extrabold uppercase filter-[drop-shadow(0px_4px_0px_black)] [-webkit-text-stroke:4px_black] [paint-order:stroke_fill]">
            ABOUT
          </span>
        </div>

        <div className="col-start-3 row-start-1 mt-3 -ml-187 flex flex-col gap-5 text-[18px] leading-snug font-medium">
          <p>
            We lit the wok-stoves in 2023, and we haven’t stopped since—whether
            it's midnight hunger pangs or dawn-day delights, we’re <br />
            serving hot, hearty bowls in Canggu (Padang Linjong) and Umalas
            (Dukuh Indah).
          </p>
          <p>
            From ultra-spicy fried rice to cult-status wagyu fried rice
            (yeah—that's legendary), each bowl is customizable because bland is
            not <br /> allowed here. Want extra spice, double chicken, or
            jumbo-sized rice? Done deal.
          </p>
          <p className="mt-2 ml-36">
            We saw the need—and answered. Jet-lagged? Surf famished? Movie
            marathon munchies? We're awake, ready, <br /> and waiting. Comfort
            food is always in session, no questions asked.
          </p>
          <p className="mt-2 ml-36">
            No frills. No delay. Just badass rice that hugs your belly and wakes
            your taste buds. We keep it raw, playful, and <br /> cheeky from wok
            to bowl.
          </p>
          <p className="mt-2 ml-36">
            Rice brings people together, and that’s exactly our secret sauce.
            Plates are casual. Vibes are cheeky. Every bite <br /> says, “You
            belong here.”
          </p>
        </div>

        <div className="col-start-3 row-start-2 -mt-8 mb-8 -ml-151 grid grid-cols-2 gap-5">
          <div className="overflow flex aspect-4/3 items-center justify-center border-3 border-r-10 border-[#000000]">
            <img
              src="/about-1.webp"
              alt="Rice Republic kitchen scene"
              className="h-100 w-full object-cover object-[0%_52%]"
            />
          </div>
          <div>
            <div className="flex aspect-4/3 h-85 items-start justify-start overflow-hidden border-3 border-r-10 border-[#000000]">
              <div className="flex h-full w-full items-center justify-center">
                <img
                  src="/about-2.webp"
                  alt="Rice Republic team portrait"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <p className="font-inter mt-2 text-[26px] font-bold tracking-normal filter-[drop-shadow(0px_3px_0px_black)] [-webkit-text-stroke:2px_black] [paint-order:stroke_fill]">
              Est. 2023
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
