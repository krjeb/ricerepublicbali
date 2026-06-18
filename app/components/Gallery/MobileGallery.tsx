import { useState } from 'react';

import galleryOne from '~/assets/images/gallery/gallery-1.webp';
import galleryTwo from '~/assets/images/gallery/gallery-2.webp';
import gallerySix from '~/assets/images/gallery/gallery-6.webp';
import galleryThree from '~/assets/images/gallery/gallery-3.webp';
import galleryThirteen from '~/assets/images/gallery/gallery-13.webp';
import galleryEleven from '~/assets/images/gallery/gallery-11.webp';
import galleryEight from '~/assets/images/gallery/gallery-8.webp';
import galleryNine from '~/assets/images/gallery/gallery-9.webp';
import gallerySeventeen from '~/assets/images/gallery/gallery-17.webp';
import galleryEighteen from '~/assets/images/gallery/gallery-18.webp';

import { TwoColumnsMobile } from './TwoColumns';
import { MobilePopup } from './MobilePopup';

const featureImage = [
  {
    src: galleryOne,
    alt: 'Chalkboard welcome wall with Rice Republic doodles',
    imgClassName: '',
  },
  {
    src: galleryEleven,
    alt: 'Friends holding Rice Republic stickers at the bar',
    imgClassName: '',
  },
];

const secondaryImages = [
  {
    src: galleryTwo,
    alt: 'Rice Republic exterior sign against the blue sky',
    imgClassName: 'object-[50%_64%]',
  },
  {
    src: gallerySix,
    alt: 'Open 24 hours sign in the front window',
    imgClassName: 'object-[50%_44%]',
  },
  {
    src: galleryThree,
    alt: 'Photo wall with neon And Still I Rise sign',
    imgClassName: 'object-[50%_74%]',
  },
  {
    src: galleryThirteen,
    alt: 'Plates of fried rice and noodles with iced drinks',
    imgClassName: 'object-[50%_68%]',
  },
  {
    src: galleryEight,
    alt: 'Couple sharing a meal in the dining area',
    imgClassName: 'object-[50%_57%]',
  },
  {
    src: galleryNine,
    alt: 'Guest enjoying fried rice and noodles',
    imgClassName: '',
  },
  {
    src: gallerySeventeen,
    alt: 'Street-side chalkboard menu outside Rice Republic',
    imgClassName: 'object-[50%_100%]',
  },
  {
    src: galleryEighteen,
    alt: 'Rice Republic exterior at dusk with string lights',
    imgClassName: 'object-[50%_10%]',
  },
];

const popupImages = [
  featureImage[0],
  secondaryImages[0],
  secondaryImages[1],
  secondaryImages[2],
  secondaryImages[3],
  featureImage[1],
  secondaryImages[4],
  secondaryImages[5],
  secondaryImages[6],
  secondaryImages[7],
];

export function MobileGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleOpenPopup = (index: number) => setActiveIndex(index);
  const handleClosePopup = () => setActiveIndex(null);

  return (
    <section className="bg-rrb-white relative overflow-hidden">
      <div className="relative mx-auto min-h-46 w-[92%] bg-red-500/0">
        <a
          href="https://www.instagram.com/ricerepublicbali"
          target="_blank"
          rel="noreferrer"
          className="absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 text-center"
        >
          <span className="font-lazydog block text-[30px] leading-none tracking-tight text-white uppercase filter-[drop-shadow(0_3px_0_var(--color-black))] [-webkit-text-stroke:3px_black] [paint-order:stroke_fill]">
            @ricerepublicbali
          </span>
        </a>

        <div className="gallery-gate-shell gallery-gate-shell-left absolute top-4 left-0">
          <div className="gallery-gate gallery-gate-left bg-rrb-orange flex h-fit w-fit items-center justify-start px-3 pt-4 pb-2 filter-[drop-shadow(6px_6px_0_var(--color-black))]">
            <span className="font-inter text-[48px] leading-none font-extrabold tracking-normal text-white uppercase filter-[drop-shadow(0_-3px_0_var(--color-black))]">
              Rice
            </span>
          </div>
        </div>

        <div className="gallery-gate-shell gallery-gate-shell-right absolute right-2 bottom-4">
          <div className="gallery-gate gallery-gate-right bg-rrb-orange flex h-fit w-fit items-center justify-start px-3 pt-4 pb-2 filter-[drop-shadow(6px_6px_0_var(--color-black))]">
            <span className="font-inter text-[48px] leading-none font-extrabold tracking-normal text-white uppercase filter-[drop-shadow(0_-3px_0_var(--color-black))]">
              Squad
            </span>
          </div>
        </div>
      </div>

      <div className="mx-auto w-[94%] pt-2 pr-2 pb-5">
        <button
          type="button"
          onClick={() => handleOpenPopup(0)}
          className="bg-rrb-white block h-65 w-full overflow-hidden border-2 border-black shadow-[4px_4px_0_var(--color-rrb-orange),4px_4px_0_2px_var(--color-black)]"
          aria-label={featureImage[0].alt}
        >
          <img
            src={featureImage[0].src}
            alt={featureImage[0].alt}
            className={`h-full w-full object-cover ${featureImage[0].imgClassName ?? ''}`.trim()}
          />
        </button>
      </div>

      <TwoColumnsMobile
        className="mx-auto w-[90%] pr-5 pb-5 pl-3"
        images={[secondaryImages[0], secondaryImages[1]]}
        startIndex={1}
        onImageClick={handleOpenPopup}
      />

      <TwoColumnsMobile
        className="mx-auto w-[90%] pr-5 pb-5 pl-3"
        images={[secondaryImages[2], secondaryImages[3]]}
        startIndex={3}
        onImageClick={handleOpenPopup}
      />

      <div className="mx-auto w-[94%] pr-2 pb-5">
        <button
          type="button"
          onClick={() => handleOpenPopup(5)}
          className="bg-rrb-white block h-65 w-full overflow-hidden border-2 border-black shadow-[4px_4px_0_var(--color-rrb-orange),4px_4px_0_2px_var(--color-black)]"
          aria-label={featureImage[1].alt}
        >
          <img
            src={featureImage[1].src}
            alt={featureImage[1].alt}
            className={`h-full w-full object-cover ${featureImage[1].imgClassName ?? ''}`.trim()}
          />
        </button>
      </div>

      <TwoColumnsMobile
        className="mx-auto w-[90%] pr-5 pb-5 pl-3"
        images={[secondaryImages[4], secondaryImages[5]]}
        startIndex={6}
        onImageClick={handleOpenPopup}
      />

      <TwoColumnsMobile
        className="mx-auto w-[90%] pr-5 pb-5 pl-3"
        images={[secondaryImages[6], secondaryImages[7]]}
        startIndex={8}
        onImageClick={handleOpenPopup}
      />

      <MobilePopup
        images={popupImages}
        isOpen={activeIndex !== null}
        startIndex={activeIndex ?? 0}
        onClose={handleClosePopup}
      />
    </section>
  );
}
