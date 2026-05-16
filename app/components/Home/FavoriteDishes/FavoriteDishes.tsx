import { DesktopFavorites } from './DesktopFavorites';
import { MobileFavorites } from './MobileFavorites';

export function FavoriteDishes() {
  return (
    <>
      {/* MOBILE */}
      <div className="block md:hidden">
        <MobileFavorites />
      </div>

      {/* DESKTOP */}
      <div className="hidden md:block">
        <DesktopFavorites />
      </div>
    </>
  );
}
