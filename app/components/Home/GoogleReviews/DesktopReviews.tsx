import { Star } from 'lucide-react';
import { cn } from '~/lib/utils';
import { REVIEWS } from './reviews.data';
import { MouseTracker } from './MouseTracker';

interface CardProps {
  id: number;
  bgColor: 'orange' | 'white';
  className?: string;
}

const CANGGU_URL = 'https://bit.ly/rice-republic-canggu-reviews';
const UMALAS_URL = 'https://bit.ly/rice-republic-umalas-reviews';
const RRB_URL = 'https://www.google.com/search?q=rice+republic+bali';

// The internal "engine" for both horizontal and vertical cards
function ReviewCard({
  id,
  bgColor,
  className,
  variant,
}: CardProps & { variant: 'h' | 'v' }) {
  const review = REVIEWS.find((r) => r.id === id);
  const { ref, handleMouseMove, handleMouseLeave, style, isHovering } =
    MouseTracker(10);
  if (!review) return null;

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        ...style,
        transform: `${style.transform} translateY(${isHovering ? -12 : 0}px)`,
      }}
      className={cn(
        'absolute flex flex-col rounded-2xl border-[2.5px] border-black p-6 text-black shadow-[0px_6px_0px_0px_black]',
        'transition-all duration-200 ease-out hover:z-50 hover:-translate-x-1 hover:-translate-y-2 hover:shadow-[0px_10px_0px_0px_black]',
        bgColor === 'orange' ? 'bg-[#fe731e]' : 'bg-rrb-white',
        variant === 'v' ? 'h-90 w-55' : 'h-65 w-85',
        className
      )}
    >
      <div className="mb-4 flex items-start justify-between">
        <img src="/google.svg" alt="Google" className="h-9 w-9" />
        <div className="mt-2 mr-1 flex gap-0.5 drop-shadow-[1px_1px_0px_black]">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={12}
              className="fill-rrb-yellow text-rrb-yellow"
            />
          ))}
        </div>
      </div>

      <div className="grow">
        {review.desktopReview.map((line, i) => (
          <p
            key={i}
            className="font-inter text-[16px] leading-[1.15] font-bold tracking-tight text-black"
          >
            {line}
          </p>
        ))}
      </div>

      <div className="-mb-3 -ml-3 flex flex-col items-start gap-1">
        <div className="flex items-center gap-2">
          <div className="flex h-5.5 w-5.5 items-center justify-center rounded-full border-[1.75px] border-black bg-transparent pt-px text-[12.5px] font-black">
            {id}
          </div>
          <span className="font-inter text-[14px] font-extrabold tracking-tight">
            {review.name}
          </span>
        </div>
      </div>
    </div>
  );
}

// Helper wrappers
const HorizontalCard = (props: CardProps) => (
  <ReviewCard {...props} variant="h" />
);
const VerticalCard = (props: CardProps) => (
  <ReviewCard {...props} variant="v" />
);

interface LocationProps {
  location: string;
  rating: string;
  count: string;
  url: string;
  className?: string;
}

const LocationBadge = ({
  location,
  rating,
  count,
  url,
  className,
}: LocationProps) => {
  const { ref, handleMouseMove, handleMouseLeave, style } = MouseTracker(15);

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={cn('group absolute z-50 cursor-pointer', className)}
    >
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          'bg-rrb-yellow block rounded-l-xl rounded-tr-xl border-2 border-black px-4 py-2',
          'shadow-[4px_4px_0px_0px_black] transition-all hover:shadow-[0px_0px_0px_0px_black]'
        )}
      >
        <p className="font-lazydog text-[18px] tracking-tighter uppercase">
          {location}
        </p>
        <div className="flex items-center gap-1">
          <span className="font-lazydog text-[14px] font-medium tracking-tight">
            {rating}
          </span>
          <div className="flex gap-0.5 drop-shadow-[1px_1px_0px_black]">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={10}
                className="fill-rrb-orange text-rrb-orange"
              />
            ))}
          </div>
          <span className="font-lazydog ml-1 text-[14px] font-medium tracking-tight">
            {count} Google Reviews
          </span>
        </div>
      </a>
    </div>
  );
};

const GoogleBadge = () => {
  const { ref, handleMouseMove, handleMouseLeave, style, isHovering } =
    MouseTracker(20);

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        ...style,
        transform: `${style.transform} scale(${isHovering ? 1.1 : 1})`,
      }}
      className="group absolute -top-15 left-230 z-60 cursor-pointer"
    >
      <a href={RRB_URL} target="_blank" rel="noopener noreferrer">
        <div className="relative flex h-36 w-36 items-center justify-center">
          {/* ROTATING TEXT */}
          <div className="animate-spin-reverse absolute inset-0">
            <svg
              viewBox="0 0 100 100"
              className="h-full w-full overflow-visible"
            >
              <defs>
                <path
                  id="textCircle"
                  d="M 50, 50 m -37, 0 a 20,20 0 1,1 74,0 a 20,20 0 1,1 -74,0"
                />
              </defs>
              <text className="font-lazydog fill-rrb-orange text-[12.5px] tracking-tight">
                <textPath xlinkHref="#textCircle">
                  View Us on Google View Us on Google
                </textPath>
              </text>
            </svg>
          </div>

          {/* CENTER LOGO */}
          <div className="relative flex h-28 w-28 rotate-3 items-center justify-center rounded-full pb-1 pl-1 transition-transform duration-300">
            <img
              src="/google.svg"
              alt="Google Logo"
              className="h-30 w-30 drop-shadow-[-4px_4px_0px_black]"
            />
          </div>
        </div>
      </a>
    </div>
  );
};

// MAIN COMPONENT
export const DesktopReviews = () => {
  return (
    <section className="bg-bg-white relative h-180 w-full px-22.5 py-25">
      {/* HEADER */}
      <div className="mb-25 text-center">
        <h2 className="font-inter text-[56px] font-extrabold tracking-tight">
          Wok{' '}
          <span className="font-lazydog bg-rrb-yellow rounded-full px-1 font-medium">
            People
          </span>{' '}
          Are Saying
        </h2>
      </div>

      {/* CARDS CONTAINER */}
      <div className="relative mx-auto h-180 w-full max-w-335 px-22.5">
        {/* Location Badges */}
        <LocationBadge
          location="Rice Republic Canggu"
          rating="4.7"
          count="576"
          url={CANGGU_URL}
          className="-top-2.5 left-2.5 -rotate-4"
        />
        <LocationBadge
          location="Rice Republic Umalas"
          rating="4.4"
          count="52"
          url={UMALAS_URL}
          className="top-70 left-195 rotate-2"
        />

        {/* Google Badge */}
        <GoogleBadge />

        {/* Card 1: Horizontal Orange */}
        <HorizontalCard
          id={1}
          bgColor="orange"
          className="top-10 left-0 z-10 -rotate-6"
        />

        {/* Card 2: Vertical White */}
        <VerticalCard
          id={2}
          bgColor="white"
          className="-top-5 left-85 z-20 rotate-6"
        />

        {/* Card 3: Vertical Orange */}
        <VerticalCard
          id={3}
          bgColor="orange"
          className="-top-3.5 left-140 z-30 -rotate-4"
        />

        {/* Card 4: Horizontal White */}
        <HorizontalCard
          id={4}
          bgColor="white"
          className="top-8.5 left-196 z-30 rotate-3"
        />

        {/* Card 5: Vertical Orange */}
        <VerticalCard
          id={5}
          bgColor="orange"
          className="-top-5 right-0 z-40 rotate-3"
        />
      </div>
    </section>
  );
};
