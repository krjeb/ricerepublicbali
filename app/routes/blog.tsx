import { useEffect } from 'react';
import { Outlet, useOutletContext } from 'react-router';
import { type MetaFunction } from 'react-router';

export const meta: MetaFunction = () => {
  return [
    { title: 'Blog | Rice Republic Bali, Canggu & Umalas' },
    {
      name: 'description',
      content:
        'Stories from the wok: late-night regulars, big portions, and what keeps Rice Republic Bali open in Canggu and Umalas.',
    },
  ];
};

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
