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

        <div className="col-start-2 row-start-2 -mt-14 -ml-124 flex items-start justify-start">
          <span className="font-inter rotate-90 text-[160px] font-extrabold uppercase filter-[drop-shadow(0px_4px_0px_black)] [-webkit-text-stroke:4px_black] [paint-order:stroke_fill]">
            ABOUT
          </span>
        </div>

        <div className="col-start-3 row-start-1 mt-3 -ml-187 flex flex-col gap-5 text-[18px] leading-snug font-medium">
          {/* prettier-ignore */}
          <p>
            Rice Republic started with a very normal problem: being hungry when everything good was closed.
          </p>
          {/* prettier-ignore */}
          <p>
            We didn't set out to operate 24/7, but we've always stayed open late because we know that when the cravings hit, <br />
            they hit hard. And that's always been what we're about: serving something simple, fresh off the wok, and satisfying.
          </p>
          {/* prettier-ignore */}
          <p>
            Over time, our walls began collecting little scenes.
          </p>
          {/* prettier-ignore */}
          <p className="mt-2 ml-36">
            A delivery driver waiting for an order of eight portions at 2 a.m. Someone ordering the same meal <br />
            for the fourth day in a row. A chef from a neighboring restaurant coming in after a late shift. Someone <br />
            saying, “That’s a huge portion,” before finishing everything.
          </p>
          {/* prettier-ignore */}
          <p className="mt-2 ml-36">
            We started by feeding people at odd hours. Somewhere along the way, we became part of their routines.
          </p>
        </div>

        <div className="col-start-3 row-start-2 -mt-16 mb-8 -ml-151 grid grid-cols-2 gap-5 bg-red-500/0">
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
