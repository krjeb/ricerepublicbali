import { useState, useEffect } from 'react';
import { type MenuItem } from '../menu.data';
import { DesktopCard } from './DesktopCard';
import { MobileCard } from './MobileCard';

interface DisplayCardProps {
  item: MenuItem;
  allItems: MenuItem[];
  onClose: () => void;
}

export const DisplayCard = ({ item, allItems, onClose }: DisplayCardProps) => {
  const [currentItem, setCurrentItem] = useState<MenuItem>(item);

  if (!item) return null;

  useEffect(() => {
    const isDesktop = window.innerWidth >= 768;

    if (isDesktop) {
      document.documentElement.style.overflow = 'hidden';
      document.documentElement.style.scrollbarGutter = 'stable';
    } else {
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
    }

    return () => {
      if (isDesktop) {
        document.documentElement.style.overflow = '';
        document.documentElement.style.scrollbarGutter = '';
      } else {
        document.body.style.overflow = '';
        document.body.style.touchAction = '';
      }
    };
  }, [item]);

  return (
    <>
      {/* DESKTOP */}
      <div className="hidden md:block">
        <DesktopCard
          item={currentItem}
          allItems={allItems}
          onClose={onClose}
          onNavigate={(newItem) => setCurrentItem(newItem)}
        />
      </div>

      {/* MOBILE */}
      <div className="block md:hidden">
        <MobileCard
          item={currentItem}
          allItems={allItems}
          onClose={onClose}
          onNavigate={(newItem) => setCurrentItem(newItem)}
        />
      </div>
    </>
  );
};
