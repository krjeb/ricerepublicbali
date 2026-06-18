import galleryOne from '~/assets/images/gallery/gallery-1.webp';
import galleryTwo from '~/assets/images/gallery/gallery-2.webp';
import galleryThree from '~/assets/images/gallery/gallery-3.webp';
import galleryFour from '~/assets/images/gallery/gallery-4.webp';
import galleryFive from '~/assets/images/gallery/gallery-5.webp';
import gallerySix from '~/assets/images/gallery/gallery-6.webp';
import gallerySeven from '~/assets/images/gallery/gallery-7.webp';
import galleryEight from '~/assets/images/gallery/gallery-8.webp';
import galleryNine from '~/assets/images/gallery/gallery-9.webp';
import galleryTen from '~/assets/images/gallery/gallery-10.webp';
import galleryEleven from '~/assets/images/gallery/gallery-11.webp';
import galleryTwelve from '~/assets/images/gallery/gallery-12.webp';
import galleryThirteen from '~/assets/images/gallery/gallery-13.webp';
import galleryFourteen from '~/assets/images/gallery/gallery-14.webp';
import galleryFifteen from '~/assets/images/gallery/gallery-15.webp';
import gallerySixteen from '~/assets/images/gallery/gallery-16.webp';
import gallerySeventeen from '~/assets/images/gallery/gallery-17.webp';
import galleryEighteen from '~/assets/images/gallery/gallery-18.webp';

import { TwoColumns } from './TwoColumns';
import { FourColumns } from './FourColumns';
import { ThreeColumns } from './ThreeColumns';

export function DesktopGallery() {
  return (
    <section className="bg-rrb-white relative">
      <div className="absolute inset-0 top-0 max-h-66 bg-red-500/0 py-10">
        <a
          href="https://www.instagram.com/ricerepublicbali"
          target="_blank"
          rel="noreferrer"
          className="gallery-handle absolute top-1/2 left-1/2 z-50 -translate-x-1/2 -translate-y-1/2 text-center"
        >
          <span className="font-lazydog hover:text-rrb-yellow block text-[48px] tracking-tight text-white uppercase filter-[drop-shadow(0_4px_0_var(--color-black))] transition-[color,transform] duration-500 ease-out [-webkit-text-stroke:4px_black] [paint-order:stroke_fill] hover:-translate-y-0.5 hover:-rotate-1">
            @ricerepublicbali
          </span>
        </a>

        <div className="gallery-gate-shell gallery-gate-shell-left absolute top-[10%] left-[22.75%]">
          <div className="gallery-gate gallery-gate-left bg-rrb-orange flex h-fit w-fit items-center justify-start px-5 pt-5 pb-3 filter-[drop-shadow(10px_10px_0_var(--color-black))]">
            <span className="font-inter text-[84px] leading-none font-extrabold tracking-normal text-white uppercase filter-[drop-shadow(0_-4px_0_var(--color-black))]">
              Rice
            </span>
          </div>
        </div>

        <div className="gallery-gate-shell gallery-gate-shell-right absolute right-[20%] bottom-[7%]">
          <div className="gallery-gate gallery-gate-right bg-rrb-orange flex h-fit w-fit items-center justify-start px-5 pt-5 pb-3 filter-[drop-shadow(10px_10px_0_var(--color-black))]">
            <span className="font-inter text-[84px] leading-none font-extrabold tracking-normal text-white uppercase filter-[drop-shadow(0_-4px_0_var(--color-black))]">
              Squad
            </span>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-347.5 pt-70">
        <TwoColumns
          className=""
          images={[
            {
              src: galleryOne,
              alt: 'Rice Republic chalkboard art wall',
            },
            {
              src: galleryTwo,
              alt: 'Rice Republic storefront signage',
              imgClassName: 'object-[30%_52.5%]',
            },
          ]}
        />

        <FourColumns
          className=""
          images={[
            {
              src: galleryThree,
              alt: 'Rice Republic wall collage',
              imgClassName: 'object-[50%_65%]',
            },
            {
              src: galleryFour,
              alt: 'Rice Republic neon sign at dusk',
              imgClassName: 'object-[60%_50%]',
            },
            {
              src: galleryFive,
              alt: 'Guest enjoying fried rice',
            },
            {
              src: gallerySix,
              alt: 'Open 24 hours sign',
              imgClassName: 'object-[50%_48%]',
            },
          ]}
        />

        <ThreeColumns
          className=""
          images={[
            {
              src: gallerySeven,
              alt: 'Rice Republic storefront lights at night',
            },
            {
              src: galleryEight,
              alt: 'Guests sharing Rice Republic meal',
              imgClassName: 'object-[50%_57.5%]',
            },
            {
              src: galleryNine,
              alt: 'Guest enjoying Rice Republic fried rice',
            },
          ]}
        />

        <TwoColumns
          className=""
          images={[
            {
              src: galleryTen,
              alt: 'Rice Republic gallery image 10',
            },
            {
              src: galleryEleven,
              alt: 'Rice Republic gallery image 11',
            },
          ]}
        />

        <FourColumns
          className=""
          images={[
            {
              src: galleryTwelve,
              alt: 'Rice Republic gallery image 12',
            },
            {
              src: galleryThirteen,
              alt: 'Rice Republic gallery image 13',
            },
            {
              src: galleryFourteen,
              alt: 'Rice Republic gallery image 14',
            },
            {
              src: galleryFifteen,
              alt: 'Rice Republic gallery image 15',
            },
          ]}
        />

        <ThreeColumns
          className=""
          images={[
            {
              src: gallerySixteen,
              alt: 'Rice Republic gallery image 16',
            },
            {
              src: gallerySeventeen,
              alt: 'Rice Republic gallery image 17',
              imgClassName: 'object-[50%_90%]',
            },
            {
              src: galleryEighteen,
              alt: 'Rice Republic gallery image 18',
            },
          ]}
        />
      </div>
    </section>
  );
}
