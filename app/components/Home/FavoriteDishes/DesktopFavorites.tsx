import { Link } from 'react-router';
import { DISHES } from './dishes.data';
import { cn } from '~/lib/utils';
import { Star } from 'lucide-react';

export const DesktopFavorites = () => {
  return (
    <div className="w-full px-20">
      {/* HEADER SECTION */}
      <div className="bg-rrb-orange relative flex items-center justify-between border-4 border-black">
        <h3 className="font-inter text-7xl leading-[0.85] font-extrabold tracking-wide text-white uppercase [-webkit-text-stroke:4px_black] [paint-order:stroke_fill]">
          <span className="relative -mt-1 -ml-1 block">
            <span className="drop-shadow-[4px_0px_0_black]">Fan Faves</span>
            <span className="absolute right-24 bottom-2 flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className="text-rrb-yellow fill-rrb-yellow"
                />
              ))}
            </span>
          </span>
          <span className="relative -mb-1 ml-60 block drop-shadow-[4px_0px_0_black]">
            Wok Hot
          </span>
        </h3>

        {/* MORE BUTTON */}
        <div className="mr-8 flex items-center">
          <Link
            to="/menu"
            className={cn(
              'bg-rrb-orange border-2 border-black px-5 py-2 shadow-[4px_4px_0px_0px_black]',
              'transition-all hover:shadow-[0px_0px_0px_black] active:-translate-y-1',
              'font-inter text-4xl font-extrabold uppercase'
            )}
          >
            More<span className="sr-only"> dishes on our menu</span>
          </Link>
        </div>
      </div>

      {/* DISHES GRID */}
      <div className="bg-rrb-orange grid grid-cols-5 border-b-4 border-black transition-all">
        {DISHES.map((dish) => (
          <div
            key={dish.id}
            className="group relative flex flex-col border-x-2 border-black transition-colors duration-300 first:border-l-4 last:border-r-4 hover:z-10 hover:bg-white hover:shadow-[0px_12px_0px_0px_black]"
          >
            {/* DISH NAME HEADER */}
            <div className="border-b-4 border-black px-2 pt-1.5 pb-1 text-center">
              <h4
                className={cn(
                  'font-inter font-black tracking-tight uppercase transition-colors group-hover:text-black',
                  'text-[clamp(0.65rem,1.15vw,1.2rem)] whitespace-nowrap'
                )}
              >
                {dish.topName} {dish.bottomName}
              </h4>
            </div>

            {/* IMAGE CONTAINER */}
            <div className="relative flex aspect-square items-center justify-center overflow-hidden p-6">
              <div className="relative h-full w-full overflow-hidden rounded-full border-4 bg-black">
                <img
                  src={dish.img}
                  srcSet={dish.srcSet}
                  sizes="(min-width: 768px) calc((100vw - 160px) / 5), 0px"
                  alt={dish.alt}
                  className="linear h-full w-full scale-130 object-cover transition-transform duration-2000 group-hover:-rotate-180"
                  style={{
                    transform: `translate(${dish.translateX}, ${dish.translateY}) scale(1.1)`,
                  }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
