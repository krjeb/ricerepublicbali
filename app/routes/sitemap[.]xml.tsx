import type { LoaderFunctionArgs } from 'react-router';
import { client } from '~/sanity/client';

const BASE_URL = 'https://www.ricerepublicbali.com';

// prettier-ignore
interface SitemapPage {
  url        : string;
  priority   : string;
  changefreq : string;
  lastmod   ?: string;
}

const STATIC_PAGES: SitemapPage[] = [
  { url: '/', priority: '1.0', changefreq: 'daily' },
  { url: '/menu', priority: '0.9', changefreq: 'weekly' },
  { url: '/gallery', priority: '0.6', changefreq: 'monthly' },
  { url: '/about', priority: '0.6', changefreq: 'monthly' },
  { url: '/blog', priority: '0.7', changefreq: 'weekly' },
];

interface SanityPost {
  slug: string;
  publishedAt: string;
}

export async function loader({ request }: LoaderFunctionArgs) {
  const posts: SanityPost[] = await client.fetch(
    `*[_type == "post" && defined(slug.current)]{
      "slug": slug.current,
      publishedAt
    }`
  );

  const blogPages: SitemapPage[] = posts.map((post) => ({
    url: `/blog/${post.slug}`,
    priority: '0.6',
    changefreq: 'monthly',
    lastmod: post.publishedAt,
  }));

  const allPages: SitemapPage[] = [...STATIC_PAGES, ...blogPages];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages
  .map((page) => {
    const lastmodTag =
      typeof page.lastmod === 'string'
        ? `\n    <lastmod>${new Date(page.lastmod).toISOString()}</lastmod>`
        : '';
    return `  <url>
    <loc>${BASE_URL}${page.url}</loc>${lastmodTag}
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`;
  })
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
