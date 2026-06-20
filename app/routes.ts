// prettier-ignore
import { type RouteConfig, index, route, layout } from '@react-router/dev/routes';

// prettier-ignore
export default [
  index(               'routes/home.tsx'),
  route('menu',        'routes/menu.tsx'),
  route('gallery',     'routes/gallery.tsx'),
  route('about',       'routes/about.tsx'),
  route('sitemap.xml', 'routes/sitemap[.]xml.tsx'),

  layout('routes/blog.tsx', [
    route('blog',       'routes/blog._index.tsx'),
    route('blog/:slug', 'routes/blog.$slug.tsx'),
  ]),
] satisfies RouteConfig;
