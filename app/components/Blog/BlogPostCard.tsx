import { Link } from 'react-router';
import { ArrowBigRight } from 'lucide-react';

// prettier-ignore
interface BlogPostCardProps {
  post: {
    _id          : string;
    title        : string;
    excerpt     ?: string | null;
    heroImageUrl?: string | null;
    slug: {
      current    : string;
    };
  };
}

export function BlogPostCard({ post }: BlogPostCardProps) {
  return (
    <Link
      to={`/blog/${post.slug.current}`}
      className="group mb:pb-0 flex h-full flex-col pb-4"
    >
      {post.heroImageUrl && (
        <img
          src={`${post.heroImageUrl}?w=600&h=400&fit=crop&auto=format`}
          alt={post.title}
          className="mb-6 aspect-video w-full rounded-xl border-[1.5px] border-black object-cover filter-[drop-shadow(2px_0_0_var(--color-black))] md:border-2 md:filter-[drop-shadow(3px_0_0_var(--color-black))]"
        />
      )}
      <h2 className="font-inter mb-3 text-[24px] leading-tight font-bold">
        {post.title}
      </h2>
      <div className="grid flex-1 grid-cols-[80%_20%] items-stretch border-b-3 border-black">
        <div className="pr-2 pb-4">
          {post.excerpt && (
            <p className="text-[16px] leading-normal font-bold -tracking-[0.04rem] text-black">
              {post.excerpt}
            </p>
          )}
        </div>
        <div className="flex items-center justify-center border-l-3 border-black">
          <span className="bg-bg-white flex h-12 w-12 items-center justify-center">
            <ArrowBigRight
              className="fill-bg-white group-hover:fill-rrb-orange h-8 w-8 text-black transition-colors duration-400"
              strokeWidth={1.75}
            />
          </span>
        </div>
      </div>
    </Link>
  );
}
