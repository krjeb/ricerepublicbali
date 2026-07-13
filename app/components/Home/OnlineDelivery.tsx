import { Star } from 'lucide-react';
import { useEffect } from 'react';
import { cn } from '~/lib/utils';

interface Props {
  onClose: () => void;
}

export const OnlineDelivery = ({ onClose }: Props) => {
  useEffect(() => {
    const isMobile = window.innerWidth < 768;

    if (!isMobile) return;

    const html = document.documentElement;
    const body = document.body;

    const originalHtmlOverflow = html.style.overflow;
    const originalBodyOverflow = body.style.overflow;

    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    body.style.touchAction = 'none';

    return () => {
      html.style.overflow = originalHtmlOverflow;
      body.style.overflow = originalBodyOverflow;
      body.style.touchAction = 'auto';
    };
  }, []);

  const isDesktop = typeof window !== 'undefined' && window.innerWidth >= 768;

  return (
    <div
      className={cn(
        'animate-in fade-in pointer-events-auto fixed inset-0 z-150 flex items-center justify-center',
        'bg-black/40 p-12 duration-300 md:pointer-events-none md:items-end md:justify-start md:bg-transparent'
      )}
    >
      {/* MAIN CARD CONTAINER */}
      <div
        className={cn(
          'bg-bg-white relative w-fit',
          'max-w-105 border-3 border-black px-4 pt-8 pb-4 shadow-[0px_10px_0px_0px_black]',
          'pointer-events-auto',
          isDesktop ? 'animate-card-in-desktop' : 'animate-card-in-mobile'
        )}
      >
        {/* TOP HEADER SECTION */}
        <div className="flex flex-col items-center text-center">
          <h2 className="font-inter text-[clamp(1.125rem,5.5vw,1.5rem)] leading-none font-black tracking-wide text-black uppercase">
            WE'RE AVAILABLE IN
          </h2>
          <div className="mt-1 flex flex-row items-center justify-center">
            <picture>
              <source srcSet="/gojek.webp" type="image/webp" />
              <img
                src="/gojek.webp"
                className="mt-0.5 -ml-2 h-10 w-10 object-contain"
                alt="Gojek"
                width={40}
                height={40}
                loading="lazy"
                decoding="async"
              />
            </picture>
            <picture>
              <source srcSet="/grab.webp" type="image/webp" />
              <img
                src="/grab.webp"
                className="ml-1 h-8 w-20 object-contain"
                alt="Grab"
                width={80}
                height={32}
                loading="lazy"
                decoding="async"
              />
            </picture>
          </div>
        </div>

        {/* GOJEK */}
        <div className="relative mt-4 flex items-center gap-5 rounded-3xl border-[1.5px] border-black px-3 pt-4 pb-5">
          {/* Image Box */}
          <div className="relative -mt-2 -mr-2 h-16 w-24 shrink-0 overflow-hidden rounded-2xl shadow-[0px_0px_4px_#00000040]">
            <picture>
              <source srcSet="/images/delivery-100w.webp 100w, /images/delivery-200w.webp 200w, /images/delivery-400w.webp 400w, /delivery.webp 1080w" sizes="96px" type="image/webp" />
              <img
                src="/delivery.webp"
                className="h-full w-full scale-136 object-cover"
                alt="Canggu"
                width={192}
                height={192}
              />
            </picture>
            {/* Text Overlay */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="font-lazydog text-center text-[20px] leading-none tracking-tighter text-white uppercase drop-shadow-[1px_1px_0px_black]">
                RICE <br /> REPUBLIC
              </p>
            </div>
          </div>

          {/* Rating Overlay */}
          <div className="absolute bottom-2 left-9 z-20 flex items-center gap-1 rounded-full bg-white px-1.5 shadow-[0px_0px_4px_#00000040]">
            <Star
              size={12}
              className="fill-rrb-orange text-rrb-orange -ml-px"
            />
            <span className="font-inter -ml-0.5 pt-px text-[12px] font-extrabold">
              4.6
            </span>
          </div>

          {/* Text Content */}
          <div className="-mt-2 flex flex-col">
            <h3 className="font-inter text-[clamp(0.5625rem,2.8vw,0.6875rem)] font-extrabold tracking-tight whitespace-nowrap text-black">
              Rice Republic Bali, Canggu
            </h3>
            {/* Divider */}
            <div className="-mb-1 border-b border-dashed border-black/40 pt-1" />
            <div className="mt-2 flex items-center gap-1.5">
              <span className="font-inter -mb-1 text-[clamp(0.5625rem,2.8vw,0.6875rem)] font-semibold tracking-tight whitespace-nowrap text-black/80">
                Diantar dalam 25-35 min
              </span>
            </div>
            <p className="font-inter mt-1 text-[clamp(0.5625rem,2.8vw,0.6875rem)] font-semibold tracking-tight whitespace-nowrap text-black/80">
              Diskon 40%, maks. 116rb
            </p>
          </div>
        </div>

        {/* GRAB */}
        <div className="mt-3 flex items-center gap-5 rounded-3xl border-[1.5px] border-black px-3 py-2">
          {/* Image Box */}
          <div className="relative -mr-2 ml-1 h-22 w-22 shrink-0 overflow-hidden rounded-2xl shadow-[0px_0px_4px_#00000040]">
            <picture>
              <source srcSet="/images/delivery-100w.webp 100w, /images/delivery-200w.webp 200w, /images/delivery-400w.webp 400w, /delivery.webp 1080w" sizes="96px" type="image/webp" />
              <img
                src="/delivery.webp"
                className="h-full w-full object-cover"
                alt="Umalas"
                width={192}
                height={192}
              />
            </picture>
          </div>

          {/* Text Content */}
          <div className="flex flex-col">
            <h3 className="font-inter text-[clamp(0.5625rem,2.8vw,0.6875rem)] font-extrabold tracking-tight whitespace-nowrap text-black">
              Rice Republic Bali - Umalas
            </h3>
            <div className="mt-0 flex flex-col items-start">
              <div className="font-inter mt-0.5 flex items-center gap-0.5 text-[clamp(0.5625rem,2.8vw,0.6875rem)] font-semibold tracking-tight whitespace-nowrap text-black/80">
                <Star
                  size={12}
                  className="fill-rrb-orange text-rrb-orange -mt-0.5 drop-shadow-[0px_0px_4px_#00000010]"
                />
                <span>4.5 (658) • $$$S • Rice</span>
              </div>

              <span className="font-inter text-[clamp(0.5625rem,2.8vw,0.6875rem)] font-semibold tracking-tight whitespace-nowrap text-black/80">
                Rp4.000 • From 16 mins
              </span>
            </div>

            <div className="mt-1 flex w-fit flex-col rounded-[10px] border border-black/40 px-1.5 py-1.5 leading-tight">
              <span className="font-inter text-[8px] font-medium text-black/80">
                Rp16.000 off
              </span>
              <span className="font-inter text-[8px] font-medium text-black/60">
                Min. spend Rp32.000
              </span>
            </div>
          </div>
        </div>

        {/* "ALRIGHT" BUTTON */}
        <button
          onClick={onClose}
          className="mt-5 flex w-full cursor-pointer items-center justify-center border-[3.5px] border-black bg-[#fe6305] py-2 transition-all active:bg-white md:hover:bg-white"
        >
          <span className="font-inter text-[26px] leading-none font-extrabold tracking-tight text-black uppercase md:text-[22px]">
            Alright
          </span>
        </button>
      </div>
    </div>
  );
};
