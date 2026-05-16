import { DesktopReviews } from './DesktopReviews';
import { MobileReviews } from './MobileReviews';

export function GoogleReviews() {
  return (
    <>
      {/* MOBILE */}
      <div className="block md:hidden">
        <MobileReviews />
      </div>

      {/* DESKTOP */}
      <div className="hidden md:block">
        <DesktopReviews />
      </div>
    </>
  );
}
