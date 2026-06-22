import { useEffect, useState } from 'react';
import { useFetcher } from 'react-router';
import { cn } from '~/lib/utils';
import { ContactFormBody } from './ContactFormBody';

const IMAGE_SOURCES = [
  '/images/desktop-contact-1.webp',
  '/images/desktop-contact-2.webp',
  '/images/desktop-contact-3.webp',
];

const IMAGE_SRCSETS = [
  '/images/desktop-contact-1-800w.webp 800w, /images/desktop-contact-1-1200w.webp 1200w, /images/desktop-contact-1.webp 1920w',
  '/images/desktop-contact-2-800w.webp 800w, /images/desktop-contact-2-1200w.webp 1200w, /images/desktop-contact-2.webp 1920w',
  '/images/desktop-contact-3-800w.webp 800w, /images/desktop-contact-3-1200w.webp 1200w, /images/desktop-contact-3.webp 1920w',
];

const ROTATION_INTERVAL_MS = 6000;
const FORM_ID = 'desktop-contact-form';

export function DesktopContact() {
  const [activeIndex, setActiveIndex] = useState(0);
  const fetcher = useFetcher();
  const response = fetcher.data as
    | { ok?: boolean; error?: string; message?: string }
    | undefined;

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setActiveIndex(
        (currentIndex) => (currentIndex + 1) % IMAGE_SOURCES.length
      );
    }, ROTATION_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex]);

  const handleFocusImage = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <section className="mt-20 hidden w-full md:block">
      <div className="mx-auto grid grid-cols-[minmax(0,2fr)_minmax(28rem,34rem)] border-y-4 border-black">
        <div className="flex h-135 w-full overflow-hidden border-r-2 border-black">
          {IMAGE_SOURCES.map((source, index) => {
            const isFocused = index === activeIndex;

            return (
              <button
                key={source}
                type="button"
                onMouseEnter={() => handleFocusImage(index)}
                onFocus={() => handleFocusImage(index)}
                className={cn(
                  'relative h-full min-h-0 min-w-0 cursor-pointer overflow-hidden border-r-4 border-black transition-[flex,filter] duration-700 ease-out last:border-r-3',
                  isFocused
                    ? 'flex-[3.35] brightness-100'
                    : 'flex-1 brightness-60'
                )}
                aria-label={`Focus photo ${index + 1}`}
              >
                <img
                  src={source}
                  srcSet={IMAGE_SRCSETS[index]}
                  sizes="(min-width: 768px) 50vw, 0px"
                  alt={`Rice Republic contact gallery image ${index + 1}`}
                  className={cn(
                    'block h-full w-full object-cover brightness-75 transition-transform duration-1000 ease-in-out'
                  )}
                />
              </button>
            );
          })}
        </div>

        <div className="bg-rrb-yellow relative px-12 pt-6">
          <div className="pointer-events-none absolute top-0 z-20 flex gap-1">
            <span className="bg-rrb-yellow ml-15 h-12 w-12" />
            <span className="bg-rrb-yellow ml-10 h-12 w-12" />
            <span className="bg-rrb-yellow ml-9 h-11 w-11" />
            <span className="bg-rrb-yellow ml-14 h-12 w-12" />
          </div>

          <h2 className="font-lazydog relative z-10 -mt-16 pb-4 text-center text-[76px] leading-[0.85] tracking-tight text-black">
            CONTACT US
          </h2>

          <div
            className="mb-3 flex min-h-6 items-center justify-center text-center"
            aria-live="polite"
          >
            {response?.ok && (
              <p className="text-base leading-6 font-semibold text-black">
                {response.message}
              </p>
            )}
            {response?.error && (
              <p className="text-base leading-6 font-semibold text-red-700">
                {response.error}
              </p>
            )}
          </div>

          <ContactFormBody
            fetcher={fetcher}
            formId={FORM_ID}
            borderClassName="border-2 mt-2"
            innerBorderClassName="border-2"
          />

          <button
            type="submit"
            form={FORM_ID}
            disabled={fetcher.state !== 'idle'}
            className={cn(
              'font-inter absolute -right-1 bottom-0 -mt-[0.12em] -mb-[0.17em] block overflow-hidden bg-red-500/0 text-[68px] leading-none font-bold tracking-wide transition-all disabled:cursor-not-allowed disabled:opacity-60',
              'hover:text-rrb-yellow text-black [-webkit-text-stroke:2px_#212121] hover:[-webkit-text-stroke:1.5px_#212121]'
            )}
          >
            {fetcher.state !== 'idle' ? 'SENDING...' : 'SUBMIT'}
          </button>
        </div>
      </div>
    </section>
  );
}
