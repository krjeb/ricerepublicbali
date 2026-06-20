import { useEffect } from 'react';
import { useOutletContext } from 'react-router';
import type { Route } from './+types/home';
import { DesktopAbout, MobileAbout } from '~/components/About';
import { type MetaFunction } from 'react-router';

export const meta: MetaFunction = () => {
  return [
    { title: 'About Rice Republic | Fried Rice in Canggu & Umalas' },
    {
      name: 'description',
      content:
        "Open since 2023, still cooking every order fresh off the wok. The story behind Rice Republic's 24-hour fried rice in Canggu and Umalas.",
    },
  ];
};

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
