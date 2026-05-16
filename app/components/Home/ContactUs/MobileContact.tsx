import { useFetcher } from 'react-router';
import { ContactFormBody } from './ContactFormBody';

export function MobileContact() {
  const fetcher = useFetcher();
  const response = fetcher.data as
    | { ok?: boolean; error?: string; message?: string }
    | undefined;

  return (
    <>
      <section className="bg-rrb-yellow relative mx-auto w-[calc(100%-2rem)] max-w-92.5 border-2 border-black px-6 pt-12">
        <div className="pointer-events-none absolute top-0 left-0 z-20 flex">
          <span className="bg-rrb-yellow ml-7 h-7 w-7" />
          <span className="bg-rrb-yellow ml-7.5 h-7 w-7" />
          <span className="bg-rrb-yellow ml-6.5 h-7 w-7" />
          <span className="bg-rrb-yellow ml-10 h-7 w-7" />
        </div>

        <h2 className="font-lazydog absolute -top-7 left-0 z-10 text-5xl leading-none tracking-tight text-black">
          CONTACT US
        </h2>

        <ContactFormBody fetcher={fetcher} />
      </section>

      <div className="mx-auto mb-12 w-[calc(100%-2rem)] max-w-92.5 px-2 pt-5 text-center">
        {response?.ok && (
          <p className="text-base font-semibold text-black">
            {response.message}
          </p>
        )}
        {response?.error && (
          <p className="text-base font-semibold text-red-700">
            {response.error}
          </p>
        )}
      </div>
    </>
  );
}
