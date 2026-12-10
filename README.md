# Rice Republic Bali

The website for [Rice Republic Bali](https://www.ricerepublicbali.com), a fried rice and noodle restaurant with two locations in Canggu and Umalas. It shows the menu, directs visitors to delivery apps, and gives each location's hours and contact details.

**Live:** https://www.ricerepublicbali.com

![Home page on desktop and mobile](docs/screenshots/home.png)

## Features

- **Home:** hero, favorite dishes, a quick-menu overlay, Google reviews carousel, online delivery links, and a contact form.
- **Menu:** category selector with dish cards and photos.
- **Gallery:** a layout that switches between two, three, and four columns, with a full-screen popup on mobile.
- **Blog:** posts managed in Sanity, rendered server-side, with a `sitemap.xml` generated from the published posts.
- **Contact form:** server-side email delivery through Nodemailer and Gmail SMTP, with validation and error handling.
- **Local SEO:** `schema.org` structured data for both restaurants (address, coordinates, opening hours, price range, menu URL).
- **Responsive by design:** separate desktop and mobile components for the navbar, footer, about, and gallery sections instead of one layout stretched across breakpoints.

## Tech stack

React 19, React Router v7 with server-side rendering, TypeScript, Tailwind CSS v4, Framer Motion, Sanity (blog content), Nodemailer, Vite, `vite-plugin-image-optimizer` and Sharp (WebP assets), Vercel Analytics and Speed Insights.

## Getting started

Requires Node 20 or later.

```bash
npm install
npm run dev        # http://localhost:5173
```

Create a `.env` file in the project root (never commit it):

| Variable | Purpose |
|---|---|
| `VITE_SANITY_PROJECT_ID` | Sanity project to read blog posts from |
| `CONTACT_TO_EMAIL` | Address that receives contact-form messages |
| `GMAIL_USER` | Gmail account used to send the messages |
| `GMAIL_PASSWORD` | Gmail app password for that account |

```bash
npm run build      # production build
npm run start      # serve the build
npm run typecheck  # React Router typegen and tsc
```

A `Dockerfile` is included for container deployment.

## Project structure

```
app/
├── components/   # Home, Menu, Gallery, About, Blog, Navbar, Footer sections
├── routes/       # home, menu, gallery, about, blog, sitemap.xml
├── sanity/       # Sanity client and rich-text rendering
├── lib/          # helpers
└── root.tsx      # app shell, navbar, footer, structured data
```

See [`STRUCTURE.md`](STRUCTURE.md) for details.

## Credits and license

Designed and built by Kristofer Thajeb for Rice Republic Bali. Code © 2026 Kristofer Thajeb. The logo, photography, fonts, and menu content belong to Rice Republic Bali and are not licensed for reuse.