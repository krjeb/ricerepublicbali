import type { LoaderFunctionArgs } from 'react-router';
import { useLoaderData } from 'react-router';
import { PortableText } from '@portabletext/react';
import { client } from '~/sanity/client';
import { portableTextComponents } from '~/sanity/portableTextComponents';
import { ArrowBigLeft } from 'lucide-react';
import { Link } from 'react-router';

export async function loader({ params }: LoaderFunctionArgs) {
  const post = await client.fetch(
    `*[_type == "post" && slug.current == $slug][0] {
        title, publishedAt, excerpt, body,
        "heroImageUrl": heroImage.asset->url,
        "category": category->title,
        "categorySlug": category->slug.current
      }`,
    { slug: params.slug }
  );

  if (!post) throw new Response('Not Found', { status: 404 });
  return { post };
}

// prettier-ignore
const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-GB', {
    day  : 'numeric',
    month: 'long',
    year : 'numeric',
  })
}

export default function BlogPost() {
  const { post } = useLoaderData<typeof loader>();

  return (
    <article className="mx-auto px-4 pt-34 md:px-0">
      <div className="border-rrb-orange border-[1.25px] md:border-2" />
      <div className="-mx-4 bg-amber-500/0 px-4 pt-6 pb-6 md:mx-0 md:px-25 md:pt-16 md:pb-10">
        <Link
          to="/blog"
          className="group font-inter text-rrb-orange md:hover:text-bg-white inline-flex items-center gap-2 transition-colors duration-400"
        >
          <ArrowBigLeft
            className="fill-rrb-orange md:group-hover:fill-bg-white h-7 w-7 transition-colors duration-400 md:h-9 md:w-9"
            style={{ stroke: 'black', strokeWidth: '1px' }}
          />
          <span className="text-[36px] font-extrabold filter-[drop-shadow(0px_-1px_0px_black)] [-webkit-text-stroke:2px_black] [paint-order:stroke_fill] md:text-[42px] md:filter-[drop-shadow(0px_-2px_0px_black)]">
            Blog
          </span>
        </Link>

        <div className="mb-6 flex items-center justify-between border-y-2 border-black py-3 md:mb-10 md:border-y-3 md:py-3">
          <span className="bg-rrb-orange rounded-full border-[1.5px] border-black px-2.5 py-0.5 text-[15px] font-semibold whitespace-nowrap text-white filter-[drop-shadow(0_1px_0_var(--color-black))] md:border-3 md:px-4 md:text-[22px] md:font-medium md:filter-[drop-shadow(0_2px_0_var(--color-black))]">
            {formatDate(post.publishedAt)}
          </span>
          <span className="bg-bg-white rounded-r-full border-[1.5px] border-black pt-0.5 pr-2 pl-2 text-[15px] font-semibold whitespace-nowrap text-black filter-[drop-shadow(0_1px_0_var(--color-black))] md:border-3 md:pr-4 md:text-[22px] md:filter-[drop-shadow(0_2px_0_var(--color-black))]">
            #{post.category}
          </span>
        </div>

        <div className="bg-amber-950/0 md:px-30">
          {post.heroImageUrl && (
            <img
              src={`${post.heroImageUrl}?w=1000&h=500&fit=crop&auto=format`}
              alt={post.title}
              className="mb-6 aspect-video w-full rounded-xl border-[1.5px] border-black object-cover filter-[drop-shadow(3px_0_0_var(--color-black))] md:mb-14 md:border-2 md:filter-[drop-shadow(4px_0_0_var(--color-black))]"
            />
          )}
          <h1 className="font-inter mb-2 text-[32px] font-bold tracking-tight md:mb-4 md:text-[44px]">
            {post.title}
          </h1>
          {post.excerpt && (
            <p className="-mb-2 text-[16px] leading-relaxed font-semibold -tracking-[0.025em] text-black md:mb-4 md:text-[18px]">
              {post.excerpt}
            </p>
          )}
          <div>
            {Array.isArray(post.body) && (
              <PortableText
                value={post.body}
                components={portableTextComponents}
              />
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
