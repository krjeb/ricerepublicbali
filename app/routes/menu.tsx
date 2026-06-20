import { useSearchParams, useOutletContext } from 'react-router';
import { useEffect, useMemo, useState } from 'react';
import type { Route } from './+types/home';
import {
  MenuHero,
  CategorySelector,
  MenuStage,
  menuData,
} from '~/components/Menu';
import { type MetaFunction } from 'react-router';

export const meta: MetaFunction = () => {
  return [
    { title: 'Menu | Rice Republic Fried Rice & Noodles, Canggu & Umalas' },
    {
      name: 'description',
      content:
        'Ten fried rice varieties, noodles, and more, wok-cooked fresh to order in Canggu and Umalas. See the full Rice Republic menu.',
    },
  ];
};

export default function Menu() {
  const { setNavVariant } = useOutletContext<{
    setNavVariant: (variant: 'yellow' | 'orange' | 'white') => void;
  }>();
  const [searchParams] = useSearchParams();
  const selectedCategoryParam = searchParams.get('category') || 'Recommended';
  const [mobilePosition, setMobilePosition] = useState('01/01');

  useEffect(() => {
    setNavVariant('yellow');
  }, [setNavVariant]);

  const formattedCategory = selectedCategoryParam
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  const selectedCount = useMemo(
    () => menuData.filter((item) => item.category === formattedCategory).length,
    [formattedCategory]
  );

  useEffect(() => {
    setMobilePosition(
      `01/${String(Math.max(selectedCount, 1)).padStart(2, '0')}`
    );
  }, [selectedCount]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    /* THE VIEWPORT: Controls the full-page background color */
    <main className="min-h-screen bg-[#fe6305]">
      {/* THE SKELETON: Centers content and sets the horizontal "Safe Zone" */}
      <div className="relative mx-auto">
        {/* SECTION SPACING: Standardized vertical gap for all homepage blocks */}
        <div>
          <MenuHero />
          <CategorySelector items={menuData} currentPosition={mobilePosition} />
          <MenuStage
            selectedCategory={formattedCategory}
            onMobilePositionChange={setMobilePosition}
          />
        </div>
      </div>
    </main>
  );
}
