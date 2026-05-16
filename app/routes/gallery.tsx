import { useEffect } from 'react';
import { useOutletContext } from 'react-router';
import type { Route } from './+types/home';
import { cn } from '~/lib/utils';

export function meta({}: Route.MetaArgs) {
  return [{ title: 'Gallery | Rice Republic Bali' }];
}

export default function gallery() {
  const { setNavVariant, setFooterVariant } = useOutletContext<{
    setNavVariant: (variant: 'yellow' | 'orange' | 'white') => void;
    setFooterVariant: (
      variant: 'yellow' | 'orange' | 'white' | 'menuPage'
    ) => void;
  }>();

  useEffect(() => {
    setNavVariant('yellow');
    setFooterVariant('orange');
  }, [setNavVariant, setFooterVariant]);

  const h1Classes = cn(
    'font-lazydog text-rrb-yellow text-6xl leading-[1.15] tracking-tight',
    'md:text-7xl md:leading-20',
    '[-webkit-text-stroke:6px_black] [paint-order:stroke_fill]',
    'filter-[drop-shadow(0_4px_0_var(--color-black))]',
    'md:[-webkit-text-stroke:4px_black] md:[paint-order:stroke_fill]',
    'md:filter-[drop-shadow(0_4px_0_var(--color-black))]',
    ''
  );

  return (
    /* THE VIEWPORT: Controls the full-page background color */
    <main className="bg-rrb-orange min-h-screen">
      {/* THE SKELETON: Centers content and sets the horizontal "Safe Zone" */}
      <div className="mx-auto">
        {/* SECTION SPACING: Standardized vertical gap for all homepage blocks */}
        <div>
          <section className="relative h-screen w-full overflow-hidden">
            {/* SHARED CONTENT: Heading & Menu */}
            <div className="pointer-events-auto relative z-20 flex h-full flex-col items-center justify-center px-4 text-center">
              <h1 className={h1Classes}>
                {/* FRIED RICE */}
                <div className="flex justify-center gap-x-4 md:gap-x-6">
                  <span>Coming</span>
                  <span>Soon</span>
                </div>

                {/* DONE RIGHT */}
                <div className="text-rrb-yellow flex justify-center gap-x-4 md:gap-x-6">
                  <span>Stay</span>
                  <span>Tuned</span>
                </div>
              </h1>
            </div>
          </section>
          {/* Future sections will go here */}
        </div>
      </div>
    </main>
  );
}
