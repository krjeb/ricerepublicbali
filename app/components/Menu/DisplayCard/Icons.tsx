import { useEffect, useRef, useState } from 'react';

import recommend from '/recommend.svg';
import spicy from '/spicy.svg';
import vegetarian from '/vegetarian.svg';
import chicken from '/chicken.svg';
import pork from '/pork.svg';
import beef from '/beef.svg';
import shrimp from '/shrimp.svg';
import tempeh from '/tempeh.svg';

import { type MenuItem } from '../menu.data';
import { cn } from '~/lib/utils';

interface IconsProps {
  item: MenuItem;
  className?: string;
}

export const Icons = ({ item, className }: IconsProps) => {
  const [activeLabel, setActiveLabel] = useState<string | null>(null);
  const [pressedIndex, setPressedIndex] = useState<number | null>(null);
  const labelTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (labelTimerRef.current) {
        window.clearTimeout(labelTimerRef.current);
      }
    };
  }, []);

  const iconConfig = [
    {
      show: item.isRecommended,
      icon: recommend,
      label: 'Recommended',
    },
    {
      show: item.isSpicy,
      icon: spicy,
      label: 'Spicy',
    },
    {
      show: item.isVegetarian,
      icon: vegetarian,
      label: 'Vegetarian',
    },
    {
      show: item.protein?.includes('Chicken'),
      icon: chicken,
      label: 'Chicken',
    },
    {
      show: item.protein?.includes('Pork'),
      icon: pork,
      label: 'Pork',
    },
    {
      show: item.protein?.includes('Beef'),
      icon: beef,
      label: 'Beef',
    },
    {
      show: item.protein?.includes('Shrimp'),
      icon: shrimp,
      label: 'Shrimp',
    },
    {
      show: item.hasTempeh,
      icon: tempeh,
      label: 'Tempeh',
    },
  ];

  return (
    <div className={cn('absolute flex flex-col gap-3', className)}>
      {iconConfig.map((config, index) => {
        if (!config.show) return null;

        return (
          <button
            key={index}
            type="button"
            onClick={() => {
              setPressedIndex(index);

              window.setTimeout(() => {
                setPressedIndex((current) =>
                  current === index ? null : current
                );
              }, 500);

              setActiveLabel(config.label);

              if (labelTimerRef.current) {
                window.clearTimeout(labelTimerRef.current);
              }

              labelTimerRef.current = window.setTimeout(() => {
                setActiveLabel((current) =>
                  current === config.label ? null : current
                );
              }, 700);
            }}
            className={cn(
              'relative flex h-12 w-12 items-center justify-center border-2 border-black bg-white transition-transform duration-500 ease-out',
              pressedIndex === index ? 'scale-96' : 'scale-100'
            )}
            title={config.label}
            aria-label={`Show ${config.label} icon label`}
          >
            {activeLabel === config.label && (
              <span className="font-lazydog text-rrb-white absolute top-0 right-4 z-20 -translate-y-1/2 rounded-full border-2 border-black bg-[#fe6305] px-2 pt-2 pb-1.5 text-[12px] leading-tight whitespace-nowrap drop-shadow-[-2px_0px_black] md:pt-1 md:pb-1.5">
                {config.label.toUpperCase()}
              </span>
            )}

            <img src={config.icon} alt={config.label} className="h-7 w-7" />
          </button>
        );
      })}
    </div>
  );
};
