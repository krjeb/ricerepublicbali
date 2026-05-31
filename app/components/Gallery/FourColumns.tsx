interface GalleryImage {
  src: string;
  alt: string;
  imgClassName?: string;
}

interface FourColumnsProps {
  images: [GalleryImage, GalleryImage, GalleryImage, GalleryImage];
  className?: string;
}

const frameClass =
  'h-[220px] w-full overflow-hidden border-3 border-black bg-rrb-white shadow-[6px_6px_0_var(--color-rrb-orange),6px_6px_0_2px_var(--color-black)] transition-shadow duration-300 ease-in-out group-hover:shadow-[0px_0px_0_var(--color-rrb-orange),0px_0px_0_0_var(--color-black)]';

export function FourColumns({ images, className }: FourColumnsProps) {
  return (
    <div
      className={`grid h-fit w-full grid-cols-4 gap-6 bg-red-500/0 pb-8 ${className ?? ''}`.trim()}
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
