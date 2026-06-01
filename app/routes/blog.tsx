import { useEffect } from 'react';
import { Outlet, useOutletContext } from 'react-router';
import type { Route } from './+types/home';

export function meta({}: Route.MetaArgs) {
  return [{ title: 'Blog | Rice Republic Bali' }];
}

export default function Blog() {
  const { setNavVariant, setFooterVariant } = useOutletContext<{
    setNavVariant: (variant: 'yellow' | 'orange' | 'white') => void;
    setFooterVariant: (
      variant: 'yellow' | 'orange' | 'white' | 'menuPage' | 'blogPage'
    ) => void;
  }>();

  useEffect(() => {
    setNavVariant('orange');
    setFooterVariant('blogPage');
  }, [setNavVariant, setFooterVariant]);

  return (
    <main className="bg-bg-white min-h-screen">
      <div className="mx-auto">
        <Outlet />
      </div>
    </main>
  );
}
