import { useEffect, useState } from 'react';
import { Mail, User } from 'lucide-react';
import { useFetcher } from 'react-router';
import { cn } from '~/lib/utils';

type ContactFormBodyProps = {
  fetcher: ReturnType<typeof useFetcher>;
  submitWrapClassName?: string;
  submitButtonClassName?: string;
  borderClassName?: string;
  innerBorderClassName?: string;
};

type ContactFormResponse = {
  ok?: boolean;
  error?: string;
  message?: string;
};

export function ContactFormBody({
  fetcher,
  submitWrapClassName,
  submitButtonClassName,
  borderClassName,
  innerBorderClassName,
}: ContactFormBodyProps) {
  const isSubmitting = fetcher.state !== 'idle';
  const [showSubmittedStyle, setShowSubmittedStyle] = useState(false);
  const response = fetcher.data as ContactFormResponse | undefined;

  useEffect(() => {
    if (fetcher.state === 'idle' && response?.ok === true) {
      setShowSubmittedStyle(true);
      const timer = window.setTimeout(() => {
        setShowSubmittedStyle(false);
      }, 2000);

      return () => window.clearTimeout(timer);
    }
  }, [fetcher.state, response]);

  return (
    <fetcher.Form method="post" className="w-full">
      <div
        className={cn(
          'grid w-full grid-cols-[4rem_1fr] border-2 border-black',
          borderClassName
        )}
      >
        <div
          className={cn(
            'flex items-center justify-center border-r-2 border-b-2 border-black px-2 pt-3 pb-2 text-xl font-black',
            innerBorderClassName
          )}
        >
          TO
        </div>
        <div
          className={cn(
            'flex min-w-0 items-center border-b-2 border-black px-4',
            innerBorderClassName
          )}
        >
          <span className="bg-rrb-orange truncate text-[16px] leading-tight font-semibold text-black">
            ricerepublicbali@gmail.com
          </span>
        </div>

        <div
          className={cn(
            'flex items-center justify-center border-r-2 border-b-2 border-black px-3 py-2.5 text-black',
            innerBorderClassName
          )}
        >
          <User size={30} strokeWidth={2.25} />
        </div>
        <label
          className={cn(
            'flex min-w-0 items-center border-b-2 border-black px-4 py-2',
            innerBorderClassName
          )}
        >
          <input
            type="text"
            name="name"
            required
            placeholder="Jacob"
            autoComplete="name"
            className="min-w-0 flex-1 bg-transparent text-[16px] leading-none font-semibold text-black placeholder:text-black/45 focus:outline-none"
          />
        </label>

        <div
          className={cn(
            'flex items-center justify-center border-r-2 border-b-2 border-black px-3 py-2.5 text-black',
            innerBorderClassName
          )}
        >
          <Mail size={30} strokeWidth={2.25} />
        </div>
        <label
          className={cn(
            'flex min-w-0 items-center border-b-2 border-black px-4 py-2',
            innerBorderClassName
          )}
        >
          <input
            type="email"
            name="email"
            required
            placeholder="jacob@gmail.com"
            autoComplete="email"
            className="min-w-0 flex-1 bg-transparent text-[16px] leading-none font-semibold text-black placeholder:text-black/45 focus:outline-none"
          />
        </label>

        <label
          className={cn(
            'col-span-2 flex min-h-64 flex-col px-4 py-3.5',
            innerBorderClassName
          )}
        >
          <textarea
            name="message"
            required
            rows={8}
            placeholder="Your message"
            className="h-full w-full resize-none bg-transparent text-[16px] leading-tight font-semibold text-black placeholder:text-black/45 focus:outline-none"
          />
        </label>
      </div>

      <div
        className={cn(
          '-mt-2 -mr-6.5 -mb-2 flex justify-end',
          submitWrapClassName
        )}
      >
        <button
          type="submit"
          disabled={isSubmitting}
          className={cn(
            'font-inter text-6xl font-extrabold tracking-wide transition-all disabled:cursor-not-allowed disabled:opacity-60',
            'hover:text-rrb-yellow text-black [-webkit-text-stroke:2px_#212121] hover:[-webkit-text-stroke:1.5px_#212121]',
            submitButtonClassName
          )}
        >
          {isSubmitting ? 'SENDING...' : 'SUBMIT'}
        </button>
      </div>
    </fetcher.Form>
  );
}
