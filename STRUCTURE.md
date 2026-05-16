app/
├── assets/              # Managed assets (Images, Fonts) - Processed by Vite
├── components/          # Reusable sections (Hero, AboutUs, ContactForm)
├── lib/                 # Logic and utility helpers
├── routes/              # Page components
│   ├── home.tsx         # The main Home
│   ├── menu.tsx         # The Menu page
│   ├── gallery.tsx      # The Gallery page
│   ├── about.tsx        # The About page
│   └── blog.tsx         # The Blog page
├── app.css              # Global Tailwind styles & Font imports
├── root.tsx             # The "Shell": Contains Navbar, Footer, and <Outlet />
└── routes.ts            # The "Map": Configures URL paths to route files