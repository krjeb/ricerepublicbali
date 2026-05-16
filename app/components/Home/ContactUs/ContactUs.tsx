import { DesktopContact } from './DesktopContact';
import { MobileContact } from './MobileContact';

export function ContactUs() {
  return (
    <>
      {/* MOBILE */}
      <div className="block md:hidden">
        <MobileContact />
      </div>

      {/* DESKTOP */}
      <div className="hidden md:block">
        <DesktopContact />
      </div>
    </>
  );
}
