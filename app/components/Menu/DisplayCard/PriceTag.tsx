import { Fragment } from 'react/jsx-runtime';
import { cn } from '~/lib/utils';
import { type MenuVariant } from '../menu.data';

interface PriceTagProps {
  variants: MenuVariant[];
  className?: string;
}

export const PriceTag = ({ variants, className }: PriceTagProps) => {
  const isFriedRice = variants.length > 1;

  return (
    <div
      className={cn(
        'font-inter bg-rrb-white border-3 border-black p-4 text-black shadow-[8px_0px_0px_var(--color-black)] md:border-2',
        isFriedRice
          ? 'flex w-74 items-stretch justify-around gap-4 md:w-80'
          : 'flex w-20 flex-col',
        className
      )}
    >
      {variants.map((variant, index) => (
        <Fragment key={variant.name}>
          <div className="flex flex-1 flex-col items-center justify-start text-center">
            {/* Variant Name */}
            <h4 className="text-[clamp(16px,4.5vw,24px)] leading-[1.75] font-extrabold whitespace-nowrap">
              {variant.name}
            </h4>

            {/* Description */}
            <p className="-mt-1 text-[clamp(10px,2.85vw,16px)] leading-[1.75] font-bold whitespace-nowrap md:font-semibold">
              {variant.description}
            </p>

            {/* Price */}
            <span className="mt-1 -mb-1 text-[clamp(22px,6vw,36px)] leading-[1.1] font-black">
              {variant.price}
            </span>
          </div>

          {/* Vertical Divider (Fried Rice) */}
          {isFriedRice && index === 0 && (
            <div className="min-h-20 w-0.5 bg-black" />
          )}
        </Fragment>
      ))}
    </div>
  );
};
