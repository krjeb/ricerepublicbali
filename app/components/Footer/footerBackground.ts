export type FooterVariant =
  | 'yellow'
  | 'orange'
  | 'white'
  | 'menuPage'
  | 'aboutPage'
  | 'galleryPage'
  | 'blogPage';

type FooterLayout = 'desktop' | 'mobile';

const FOOTER_BACKGROUNDS_BY_LAYOUT: Record<
  FooterLayout,
  Record<FooterVariant, string>
> = {
  mobile: {
    yellow: 'bg-bg-white',
    orange: 'bg-rrb-orange',
    white: 'bg-rrb-orange',
    menuPage: 'bg-[#fe6305]',
    aboutPage: 'bg-[#f5f4f0]',
    galleryPage: 'bg-rrb-white',
    blogPage: 'bg-[#f5f4f0]',
  },
  desktop: {
    yellow: 'bg-bg-white',
    orange: 'bg-rrb-orange',
    white: 'bg-bg-white',
    menuPage: 'bg-[#fe6305]',
    aboutPage: 'bg-rrb-white',
    galleryPage: 'bg-rrb-white',
    blogPage: 'bg-[#f5f4f0]',
  },
};

export const getFooterBackground = (
  footerVariant: FooterVariant,
  layout: FooterLayout
) => {
  const layoutBackgrounds = FOOTER_BACKGROUNDS_BY_LAYOUT[layout];

  return layoutBackgrounds[footerVariant] ?? layoutBackgrounds.blogPage;
};
