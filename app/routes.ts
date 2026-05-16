import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
  // Homepage (/)
  index('routes/home.tsx'),

  // Menu page (/menu)
  route('menu', 'routes/menu.tsx'),

  // Gallery page (/gallery)
  route('gallery', 'routes/gallery.tsx'),

  // About page (/about)
  route('about', 'routes/about.tsx'),

  // Blog page (/blog)
  route('blog', 'routes/blog.tsx'),
] satisfies RouteConfig;
