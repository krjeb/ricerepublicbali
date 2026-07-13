const h2 =
  'font-inter text-[21px] font-bold tracking-wider uppercase filter-[drop-shadow(0px_2px_0px_black)] [-webkit-text-stroke:3px_black] [paint-order:stroke_fill]';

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
                <span className="font-inter text-rrb-white relative z-10 text-[clamp(34px,17vw,74px)] font-extrabold tracking-normal whitespace-nowrap uppercase [-webkit-text-stroke:2px_#ffffff] [paint-order:stroke_fill]">
                  About Us
                </span>
                <span className="font-inter absolute inset-0 z-0 flex items-center justify-center pt-10.75 text-[clamp(34px,17vw,74px)] font-extrabold tracking-normal whitespace-nowrap text-[#fe6305] uppercase [-webkit-text-stroke:2.5px_#ffffff] [paint-order:stroke_fill]">
                  About Us
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="relative z-10 -mt-6 max-h-[calc(100dvh-8rem)] overflow-y-auto pt-38 pb-12">
          <div className="relative mx-auto flex justify-center">
            <div className="absolute -top-8.5 left-1/2 z-20 -translate-x-1/2 bg-[#fe6305] px-2 pt-1">
              <span className="font-inter text-rrb-white tracking-none text-[clamp(16px,10vw,20px)] font-bold filter-[drop-shadow(0px_-1px_0px_black)] [-webkit-text-stroke:2px_black] [paint-order:stroke_fill]">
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

          <div className="space-y-4 bg-[#fe6305] px-9 pt-8 text-left">
            {/* prettier-ignore */}
            <p className="text-rrb-white text-sm leading-snug font-medium">
              Rice Republic started with a very normal problem:
              being hungry when everything good was closed.
            </p>

            {/* prettier-ignore */}
            <p className="text-rrb-white text-sm leading-snug font-medium">
              We didn’t set out to operate 24/7, but we’ve always
              stayed open late because we know that when the
              cravings hit, they hit hard. And that’s always been
              what we’re about: serving something simple, fresh
              off the wok, and satisfying.
            </p>

            {/* prettier-ignore */}
            <p className="text-rrb-white text-sm leading-snug font-medium">
              Over time, our walls began collecting little scenes.
            </p>

            {/* prettier-ignore */}
            <p className="text-rrb-white text-sm leading-snug font-medium">
              A delivery driver waiting for an order of eight portions at 2 a.m.
              Someone ordering the same meal for the fourth day in a row. A chef
              from a neighboring restaurant coming in after a late shift.
              Someone saying, “That’s a huge portion,” before finishing
              everything.
            </p>

            {/* prettier-ignore */}
            <p className="text-rrb-white text-sm leading-snug font-medium">
              We started by feeding people at odd hours. Somewhere along the
              way, we became part of their routines.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
