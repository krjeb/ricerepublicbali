interface GalleryImage {
  src: string;
  alt: string;
  imgClassName?: string;
}

interface TwoColumnsProps {
  images: [GalleryImage, GalleryImage];
  className?: string;
}

interface TwoColumnsMobileProps {
  images: [GalleryImage, GalleryImage];
  className?: string;
  startIndex?: number;
  onImageClick?: (index: number) => void;
}

const frameClass =
  'h-[480px] w-full overflow-hidden border-3 border-black bg-rrb-white shadow-[6px_6px_0_var(--color-rrb-orange),6px_6px_0_2px_var(--color-black)] transition-shadow duration-300 ease-in-out group-hover:shadow-[0px_0px_0_var(--color-rrb-orange),0px_0px_0_0_var(--color-black)]';

const frameClassMobile =
  'h-[140px] w-full overflow-hidden border-2 border-black bg-rrb-white shadow-[4px_4px_0_var(--color-rrb-orange),4px_4px_0_2px_var(--color-black)]';

export function TwoColumns({ images, className }: TwoColumnsProps) {
  return (
    <div
      className={`grid h-fit w-full grid-cols-2 gap-6 bg-red-500/0 pb-8 ${className ?? ''}`.trim()}
    >
      {images.map((image) => (
        <figure key={image.src} className="group">
          <div className={frameClass}>
            <img
              src={image.src}
              alt={image.alt}
              className={`h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-102 ${image.imgClassName ?? ''}`.trim()}
            />
          </div>
        </figure>
      ))}
    </div>
  );
}

export function TwoColumnsMobile({
  images,
  className,
  startIndex = 0,
  onImageClick,
}: TwoColumnsMobileProps) {
  return (
    <div
      className={`grid h-fit w-full grid-cols-2 gap-5 bg-red-500/0 pb-6 ${className ?? ''}`.trim()}
    >
      {images.map((image, index) => (
        <figure key={image.src}>
          {onImageClick ? (
            <button
              type="button"
              onClick={() => onImageClick(startIndex + index)}
              className={`${frameClassMobile} block`}
              aria-label={image.alt}
            >
              <img
                src={image.src}
                alt={image.alt}
                className={`h-full w-full object-cover ${image.imgClassName ?? ''}`.trim()}
              />
            </button>
          ) : (
            <div className={frameClassMobile}>
              <img
                src={image.src}
                alt={image.alt}
                className={`h-full w-full object-cover ${image.imgClassName ?? ''}`.trim()}
              />
            </div>
          )}
        </figure>
      ))}
    </div>
  );
}
