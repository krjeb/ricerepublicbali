import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { cn } from '~/lib/utils';
import { type MenuItem } from './menu.data';
import { ChevronDown } from 'lucide-react';

type CategoryType = MenuItem['category'];

interface CategorySelectorProps {
  items: MenuItem[];
  currentPosition?: string;
}

const categories: CategoryType[] = [
  'Recommended',
  'Spicy',
  'Vegetarian',
  'Fried Rice',
  'Noodles',
  'Pad Thai',
  'Stir Fry',
  'Chow Mein',
];

export const CategorySelector = ({
  items,
  currentPosition,
}: CategorySelectorProps) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategoryParam = searchParams.get('category') || 'recommended';
  const [isOpen, setIsOpen] = useState(false);

  const toSlug = (value: string) => value.toLowerCase().replace(' ', '-');

  const handleCategoryChange = (category: string) => {
    setSearchParams(
      {
        category: toSlug(category),
      },
      { preventScrollReset: true }
    );
  };

  const activeCategoryIndex = categories.findIndex(
    (c) => toSlug(c) === activeCategoryParam.toLowerCase()
  );

  const activeCategoryLabel = categories.find(
    (c) => toSlug(c) === activeCategoryParam.toLowerCase()
  );

  const activeCategoryCount = items.filter(
    (item) => item.category === activeCategoryLabel
  ).length;

  const fallbackPosition = `01/${String(Math.max(activeCategoryCount, 1)).padStart(2, '0')}`;
  const displayPosition = currentPosition ?? fallbackPosition;

  return (
    <>
      {/* DESKTOP VIEW */}
      <div className="relative z-20 hidden w-full flex-wrap gap-6 px-20 py-4 md:flex">
        {categories.map((category) => {
          const count = items.filter(
            (item) => item.category === category
          ).length;

          const isActive =
            activeCategoryParam.toLowerCase() ===
            category.toLowerCase().replace(' ', '-');

          return (
            <button
              key={category}
              onClick={(e) => {
                e.preventDefault();
                handleCategoryChange(category);
              }}
              className={cn(
                'font-inter bg-rrb-orange border-2 px-4 py-2 text-[22px] font-extrabold transition-all duration-300 ease-in-out',
                isActive
                  ? 'border-rrb-yellow text-rrb-yellow rounded-full shadow-[0px_4px_0px_0px_var(--color-rrb-yellow)]'
                  : 'border-black text-black shadow-[4px_4px_0px_0px_var(--color-black)] hover:shadow-[0px_0px_0px_0px_var(--color-black)]'
              )}
            >
              {category} ({count})
            </button>
          );
        })}
      </div>

      {/* MOBILE VIEW */}
      <div className="relative flex h-15 w-full items-center justify-between border-y-3 border-black bg-[#fe6305] md:hidden">
        {/* Column 1: Dropdown Placeholder + Current Category */}
        <div className="relative flex h-full w-[73.5%] flex-1 flex-col items-center justify-start border-black">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={cn(
              'font-inter text-rrb-white flex h-full w-full items-center justify-center bg-[#fe6305] text-[clamp(24px,7vw,30px)] font-extrabold',
              '[-webkit-text-stroke:4px_black] [paint-order:stroke_fill] [text-shadow:3.5px_3.5px_0px_var(--color-black)]'
            )}
          >
            <span className="pr-[18%]">
              {activeCategoryLabel ?? categories[0]}
            </span>
          </button>

          {/* Column 2: Chevron Icon */}
          <div className="bg-rrb-white text-rrb-yellow pointer-events-none absolute right-0 flex h-full w-[18%] items-center justify-center border-x-3 border-black pt-1">
            <ChevronDown size={32} strokeWidth={3} className="text-black" />
          </div>

          {/* The Actual Dropdown Menu */}
          {isOpen && (
            <div className="absolute top-full left-0 z-150 w-[82.9%] border-r-3 border-b-3 border-black bg-[#fe6305]">
              {categories
                .filter((category) => toSlug(category) !== activeCategoryParam)
                .map((category) => (
                  <div
                    key={category}
                    onClick={() => {
                      handleCategoryChange(category);
                      setIsOpen(false);
                    }}
                    className={cn(
                      'text-rrb-white cursor-pointer border-t-3 border-black py-2 text-center text-[clamp(24px,7vw,30px)] leading-[1.2] font-extrabold',
                      '[-webkit-text-stroke:3px_black] [paint-order:stroke_fill]'
                    )}
                  >
                    {category}
                  </div>
                ))}
            </div>
          )}
        </div>

        {/* Column 3: Position Counter */}
        <div
          className={cn(
            'font-inter text-rrb-white bg-rrb-yellow flex h-15 w-[26.5%] items-center justify-center border-y-3 border-black text-[clamp(24px,7vw,30px)] font-extrabold',
            '[-webkit-text-stroke:4px_black] [paint-order:stroke_fill]'
          )}
        >
          <span className="drop-shadow-[0px_2px_0_black]">
            {displayPosition}
          </span>
        </div>
      </div>
    </>
  );
};
