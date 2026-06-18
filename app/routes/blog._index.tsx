import type { SanityDocument } from '@sanity/client';
import { Link, useLoaderData, useSearchParams } from 'react-router';
import { motion, AnimatePresence } from '~/lib/motion';
import { client } from '~/sanity/client';
import { BlogPostCard } from '~/components/Blog';

export async function loader() {
  const posts = await client.fetch<SanityDocument[]>(`
    *[_type == "post"] | order(publishedAt desc) {
      title, slug, publishedAt, excerpt,
      "heroImageUrl": heroImage.asset->url,
      "category": category->title,
      "categorySlug": category->slug.current
    }
  `);
  return { posts };
}

const basePillClass =
  'border-[1.5px] md:border-3 border-black text-[15px] md:text-[22px] whitespace-nowrap filter-[drop-shadow(0_1px_0_var(--color-black))] md:filter-[drop-shadow(0_2px_0_var(--color-black))] transition-all duration-300 ease-in-out';
const activePillClass = `${basePillClass} bg-rrb-orange rounded-full px-2.5 md:px-4 py-0.5 font-medium text-white`;
const inactivePillClass = `${basePillClass} bg-bg-white rounded-r-full pt-0.5 pr-2.5 md:pr-4 pl-2 font-semibold text-black hover:bg-rrb-orange hover:text-white`;

export default function BlogIndex() {
  const { posts } = useLoaderData<typeof loader>();
  const [searchParams] = useSearchParams();
  const selectedCategory = searchParams.get('category') || 'all';

  const categories = Array.from(
    new Set(posts.map((post) => post.category).filter(Boolean))
  ) as string[];
  const activeCategory = categories.includes(selectedCategory)
    ? selectedCategory
    : 'all';
  const filteredPosts =
    activeCategory === 'all'
      ? posts
      : posts.filter((post) => post.category === activeCategory);

  return (
    <div className="mx-auto px-4 pt-34 pb-8 md:px-0">
      <div className="border-rrb-orange border-[1.25px] md:border-2" />
      <div className="-mx-4 bg-amber-500/0 px-4 pt-6 md:mx-0 md:px-25 md:pt-16">
        <span className="font-inter text-rrb-orange text-[36px] font-extrabold filter-[drop-shadow(0px_-1px_0px_black)] [-webkit-text-stroke:2px_black] [paint-order:stroke_fill] md:text-[42px]">
          Blog
        </span>

        <div className="scrollbar-none mb-6 flex items-center gap-2 overflow-x-auto border-y-2 border-black py-3 md:mb-12 md:flex-wrap md:gap-4 md:overflow-x-visible md:border-y-3">
          <Link
            to="?category=all"
            className={`${activeCategory === 'all' ? activePillClass : inactivePillClass} `}
          >
            All
          </Link>
          {categories.map((category) => (
            <Link
              key={category}
              to={`?category=${category}`}
              className={`${activeCategory === category ? activePillClass : inactivePillClass} `}
            >
              {category}
            </Link>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {filteredPosts.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}
              className="flex min-h-100 w-full flex-col items-center justify-center space-y-2 bg-red-500/0 text-center md:space-y-3"
            >
              <p className="font-lazydog text-rrb-orange text-[30px] drop-shadow-[0_1.5px_0_var(--color-black)] [-webkit-text-stroke:3px_black] [paint-order:stroke_fill] md:text-[48px] md:drop-shadow-[0_3px_0_var(--color-black)]">
                No posts yet
              </p>
              <p className="font-lazydog text-[clamp(18px,13px+1.127vw,28px)] text-black">
                We started with fried rice. <br />
                The writing comes next.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 gap-6 bg-red-500/0 md:grid-cols-3"
            >
              {filteredPosts.map((post) => (
                <motion.div
                  key={post._id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <BlogPostCard post={post} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
