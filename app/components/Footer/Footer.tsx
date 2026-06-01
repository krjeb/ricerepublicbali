import { MobileFooter } from './MobileFooter';
import { DesktopFooter } from './DesktopFooter';

interface FooterProps {
  footerVariant?:
    | 'yellow'
    | 'orange'
    | 'white'
    | 'menuPage'
    | 'galleryPage'
    | 'blogPage';
}

export function Footer({ footerVariant = 'yellow' }: FooterProps) {
  return (
    <>
      <div className="block md:hidden">
        <MobileFooter footerVariant={footerVariant} />
      </div>

      <div className="hidden md:block">
        <DesktopFooter footerVariant={footerVariant} />
      </div>
    </>
  );
}
