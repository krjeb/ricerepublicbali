import type { PortableTextComponents } from '@portabletext/react';

export const portableTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="mb-4 text-[16px] leading-normal font-semibold -tracking-[0.025em] text-black md:text-[18px]">
        {children}
      </p>
    ),
    h2: ({ children }) => (
      <h2 className="font-inter mt-8 mb-3 text-[20px] font-bold -tracking-[0.025em] text-black md:text-[24px]">
        {children}
      </h2>
    ),
    // h3: ({ children }) => (
    //   <h3 className="font-inter text- mt-6 mb-2 text-lg font-semibold -tracking-[0.025em] text-black">
    //     {children}
    //   </h3>
    // ),
  },
  // marks: {
  //   link: ({ value, children }) => (
  //     <a
  //       href={value?.href}
  //       className="text-orange-500 underline hover:text-orange-600"
  //     >
  //       {children}
  //     </a>
  //   ),
  // },
  types: {
    image: ({ value }) => (
      <img
        src={`${value.asset.url}?w=800&auto=format`}
        alt={value.alt ?? ''}
        className="my-6 w-full rounded-lg"
      />
    ),
  },
};
