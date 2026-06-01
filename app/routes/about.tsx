import { useEffect } from 'react';
import { useOutletContext } from 'react-router';
import type { Route } from './+types/home';
import { DesktopAbout, MobileAbout } from '~/components/About';

export function meta({}: Route.MetaArgs) {
  return [{ title: 'About | Rice Republic Bali' }];
}

export default function About() {
  const { setNavVariant } = useOutletContext<{
    setNavVariant: (variant: 'yellow' | 'orange' | 'white') => void;
  }>();

  useEffect(() => {
    setNavVariant('white');
  }, [setNavVariant]);

  return (
    <main className="min-h-screen bg-[#fe6305]">
      <div className="hidden pt-35 md:block">
        <DesktopAbout />
      </div>
      <div className="block md:hidden">
        <MobileAbout />
      </div>
    </main>
  );
}
