export function MobileAbout() {
  return (
    <section className="text-rrb-white relative h-dvh overflow-y-hidden bg-[#fe6305]">
      <div
        className="about-accordion-overlay about-accordion-overlay--mobile"
        aria-hidden="true"
      >
        <div className="about-accordion-panel about-accordion-panel--mobile about-accordion-panel--mobile-1" />
        <div className="about-accordion-panel about-accordion-panel--mobile about-accordion-panel--mobile-2">
          <span className="about-accordion-label about-accordion-label--mobile rotate-90">
            US
          </span>
        </div>
        <div className="about-accordion-panel about-accordion-panel--mobile about-accordion-panel--mobile-3">
          <span className="about-accordion-label about-accordion-label--mobile rotate-90">
            ABOUT
          </span>
        </div>
      </div>
      <div
        className="border-rrb-white mx-5 border-b-3 pt-34"
        aria-hidden="true"
      />

      <div className="about-accordion-content-mobile relative pt-6 pb-12">
        <div className="pointer-events-none absolute inset-x-0 -top-4 z-0 flex flex-col items-center gap-2 pt-10">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={`about-us-${index}`}
              className="relative flex w-full justify-center overflow-visible text-center"
            >
              <div className="relative inline-flex items-center justify-center -space-y-9">
                <span className="font-inter text-rrb-white relative z-10 text-[clamp(34px,20vw,69px)] font-extrabold tracking-normal whitespace-nowrap uppercase [-webkit-text-stroke:2px_#ffffff] [paint-order:stroke_fill]">
                  About Us
                </span>
                <span className="font-inter absolute inset-0 z-0 flex items-center justify-center pt-11.5 text-[clamp(34px,20vw,69px)] font-extrabold tracking-normal whitespace-nowrap text-[#fe6305] uppercase [-webkit-text-stroke:2px_#ffffff] [paint-order:stroke_fill]">
                  About Us
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="relative z-10 -mt-6 max-h-[calc(100dvh-8rem)] overflow-y-auto pt-38 pb-12">
          <div className="relative mx-auto flex justify-center">
            <div className="absolute bottom-7.75 -left-6.5 -rotate-90 bg-[#fe6305]">
              <span className="font-inter text-rrb-white tracking-none text-[20px] font-bold filter-[drop-shadow(0px_-1px_0px_black)] [-webkit-text-stroke:2px_black] [paint-order:stroke_fill]">
                Est. 2023
              </span>
            </div>

            <div className="aspect-square w-[82.5dvw] overflow-hidden border-3 border-[#000000] shadow-[6px_0_0_#000000]">
              <img
                src="/about-1.webp"
                alt="Rice Republic storefront"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-6 bg-[#fe6305] px-9.5 pt-8 text-left">
            <div className="space-y-2">
              <h2 className="font-inter text-[21px] font-bold tracking-wider uppercase filter-[drop-shadow(0px_2px_0px_black)] [-webkit-text-stroke:3px_black] [paint-order:stroke_fill]">
                FRIED RICE, DONE RIGHT <br /> SINCE 2023.
              </h2>
              <p className="text-rrb-white text-sm leading-snug font-medium">
                We lit the wok-stoves in 2023, and we haven’t stopped
                since—whether it's midnight hunger pangs or dawn-day delights,
                we’re serving hot, hearty bowls in Canggu (Padang Linjong) and
                Umalas (Dukuh Indah).
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="font-inter text-[21px] font-bold tracking-wider uppercase filter-[drop-shadow(0px_2px_0px_black)] [-webkit-text-stroke:3px_black] [paint-order:stroke_fill]">
                WE’RE NOT JUST BOWLS, WE’RE A REPUBLIC.
              </h2>
              <p className="text-rrb-white text-sm leading-snug font-medium">
                From ultra-spicy fried rice to cult-status wagyu fried rice
                (yeah—that's legendary), each bowl is customizable because bland
                is not allowed here. Want extra spice, double chicken, or
                jumbo-sized rice? Done deal.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="font-inter text-[21px] font-bold tracking-wider uppercase filter-[drop-shadow(0px_2px_0px_black)] [-webkit-text-stroke:3px_black] [paint-order:stroke_fill]">
                LATE-NIGHT CRAVINGS? <br /> EARLY MORNING FEEDS?
              </h2>
              <p className="text-rrb-white text-sm leading-snug font-medium">
                We saw the need—and answered. Jet-lagged? Surf famished? Movie
                marathon munchies? We're awake, ready, and waiting. Comfort food
                is always in session, no questions asked.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="font-inter text-[21px] font-bold tracking-wider uppercase filter-[drop-shadow(0px_2px_0px_black)] [-webkit-text-stroke:3px_black] [paint-order:stroke_fill]">
                ALWAYS HOT, NEVER BASIC.
              </h2>
              <p className="text-rrb-white text-sm leading-snug font-medium">
                No frills. No delay. Just badass rice that hugs your belly and
                wakes your taste buds. We keep it raw, playful, and cheeky from
                wok to bowl.
              </p>
            </div>

            <div className="space-y-2">
              <h2 className="font-inter text-[21px] font-bold tracking-wider uppercase filter-[drop-shadow(0px_2px_0px_black)] [-webkit-text-stroke:3px_black] [paint-order:stroke_fill]">
                MORE THAN FOOD—IT’S COMMUNITY.
              </h2>
              <p className="text-rrb-white text-sm leading-snug font-medium">
                Rice brings people together, and that’s exactly our secret
                sauce. Plates are casual. Vibes are cheeky. Every bite says,
                “You belong here.”
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
