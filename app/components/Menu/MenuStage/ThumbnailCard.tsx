import { useRef, type CSSProperties } from 'react';
import { motion } from '~/lib/motion';
import { type MenuItem } from '../menu.data';
import { cn } from '~/lib/utils';

interface ThumbnailCardProps {
  item: MenuItem;
  onClick: () => void;
  layoutId?: string;
  sizeStyle?: CSSProperties;
}

export const ThumbnailCard = ({
  item,
  onClick,
  layoutId,
  sizeStyle,
}: ThumbnailCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const backgroundTextArray = Array(7).fill(item.category);

  return (
    <motion.div
      ref={cardRef}
      layoutId={layoutId}
      style={sizeStyle}
      className={cn(
        'group bg-rrb-white relative aspect-square h-[37.5svh] w-[37.5svh] cursor-pointer overflow-visible rounded-xs border-[1.5px] border-black p-4 md:mb-6',
        'mx-auto shadow-[6px_6px_0px_0px_var(--color-black)] transition-all duration-200 ease-in-out hover:shadow-[6px_6px_0px_0px_var(--color-rrb-yellow)]',
        'my-10 md:mx-0 md:h-fit md:w-fit md:rounded-none md:border-2'
      )}
      onClick={onClick}
    >
      {/* BACKGROUND TEXT */}
      <div className="absolute inset-0 z-0 flex flex-col items-center justify-center overflow-hidden select-none">
        {backgroundTextArray.map((text, index) => (
          <span
            key={index}
            className={cn(
              'font-inter text-[clamp(30px,8.75vw,40px)] leading-[1.15] font-extrabold tracking-normal text-[#fe6305] uppercase md:text-[clamp(20px,2.75vw,40px)] md:leading-[1.15] md:tracking-normal',
              '[-webkit-text-stroke:2px_black] [paint-order:stroke_fill]',
              index === 6 ? 'hidden md:block' : 'block'
            )}
          >
            {text}
          </span>
        ))}
      </div>

      {/* IMAGE */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="relative h-full w-full overflow-hidden">
          <img
            src={item.img}
            alt={item.alt}
            className="h-full w-full scale-115 object-contain object-center transition-transform duration-300 group-hover:scale-110 md:scale-105"
          />
        </div>
      </div>

      {/* DISH NAME */}
      <div className="pointer-events-none absolute inset-0 z-20">
        <div className="absolute top-0 left-0 z-20 flex w-full flex-col items-start">
          <h3
            className={cn(
              'font-inter text-rrb-white -translate-x-1 font-extrabold uppercase [-webkit-text-stroke:2px_#fe6305] [paint-order:stroke_fill]',
              item.category === 'Noodles'
                ? '-translate-y-5.5 text-[clamp(25px,10vw,30px)] text-shadow-[4px_4px_0px_#fe6305] md:-translate-y-1/2 md:text-[clamp(25px,10vw,40px)] md:text-shadow-[5px_5px_0px_#fe6305]'
                : '-translate-y-1/2 text-[clamp(25px,10vw,40px)] text-shadow-[5px_5px_0px_#fe6305]'
            )}
          >
            {item.topName}
          </h3>
        </div>

        <div className="absolute right-0 bottom-0 z-20 flex w-full flex-col items-end">
          <h3
            className={cn(
              'font-inter text-rrb-white translate-x-3 font-extrabold uppercase [-webkit-text-stroke:2px_#fe6305] [paint-order:stroke_fill]',
              item.category === 'Noodles'
                ? 'translate-y-7 text-[clamp(25px,10vw,30px)] text-shadow-[-4px_-4px_0px_#fe6305] md:translate-y-1/2 md:text-[clamp(25px,10vw,40px)] md:text-shadow-[-5px_-5px_0px_#fe6305]'
                : 'translate-y-1/2 text-[clamp(25px,10vw,40px)] text-shadow-[-5px_-5px_0px_#fe6305]'
            )}
          >
            {item.bottomName}
          </h3>
        </div>
      </div>
    </motion.div>
  );
};
