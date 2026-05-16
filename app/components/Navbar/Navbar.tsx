import { MobileNavbar } from './MobileNavbar';
import { DesktopNavbar } from './DesktopNavbar';

interface NavbarProps {
  variant?: 'yellow' | 'orange' | 'white';
}

export function Navbar({ variant = 'yellow' }: NavbarProps) {
  return (
    <>
      <div className="block md:hidden">
        <MobileNavbar variant={variant} />
      </div>

      <div className="hidden md:block">
        <DesktopNavbar variant={variant} />
      </div>
    </>
  );
}
