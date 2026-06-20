import { useEffect } from 'react';
import { useOutletContext } from 'react-router';
import { DesktopGallery, MobileGallery } from '~/components/Gallery';
import { type MetaFunction } from 'react-router';

export const meta: MetaFunction = () => {
  return [
    { title: 'Photo Gallery | Rice Republic Bali' },
    {
      name: 'description',
      content:
        'A look inside Rice Republic Bali. The kitchen, the food, and the late-night crowd that keeps it running.',
    },
  ];
};

export default function Gallery() {
  const { setNavVariant, setFooterVariant } = useOutletContext<{
    setNavVariant: (variant: 'yellow' | 'orange' | 'white') => void;
    setFooterVariant: (
      variant: 'yellow' | 'orange' | 'white' | 'galleryPage'
    ) => void;
  }>();

  useEffect(() => {
    setNavVariant('white');
    setFooterVariant('galleryPage');
  }, [setNavVariant, setFooterVariant]);

  return (
    <main className="bg-rrb-white min-h-screen">
      <div className="hidden pt-2 md:block">
        <div className="bg-rrb-orange mx-auto h-30 w-[98.75%] rounded-2xl" />
        <DesktopGallery />
      </div>
      <div className="bg-rrb-white block pt-3 md:hidden">
        <div className="bg-rrb-orange mx-auto h-29 w-[95%] rounded-xl" />
        <MobileGallery />
      </div>
    </main>
  );
}
