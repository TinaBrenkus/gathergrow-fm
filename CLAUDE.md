# Project Development Guide for Claude Code

## Tech Stack
- Next.js 16+ with TypeScript (App Router)
- Sanity CMS (client content management dashboard at /studio)
- Supabase (Authentication & Database)
- Tailwind CSS v4
- Phosphor Icons (@phosphor-icons/react)
- Lora (headings) + Inter (body) via next/font/google
- Deployed on Vercel

## Sanity CMS
- Client dashboard lives at `/studio` — embedded in the Next.js app
- Schemas in `src/sanity/schemas/` — define what clients can edit
- Queries in `src/sanity/queries.ts` — fetch content for pages
- Client config in `sanity.config.ts` — dashboard structure and plugins
- To fetch content in a page: `import { getPageContent } from '@/sanity/queries'`
- Images: use `urlFor(image).width(800).url()` from `@/sanity/client`
- Content types: pages, blog posts, authors, categories, site settings, navigation

## Key Commands
```bash
npm run dev        # Start dev server
npm run build      # Production build
npm run lint       # Run linting
```

## Architecture Rules

### Server vs Client Components
- **Default to server components** — no 'use client' unless the component uses:
  - useState, useEffect, useRef
  - onClick, onChange, onSubmit event handlers
  - Browser APIs (window, document, localStorage)
- A server component CAN render a client component as a child
- Static pages (about, terms, privacy, contact) should ALWAYS be server components

### Styling
- All colors defined in `src/app/globals.css` inside the `@theme` block
- NEVER hardcode hex values in component files — use Tailwind classes:
  - Primary: `bg-primary-800`, `text-primary-800`
  - Accent: `bg-accent-600`, `text-accent-600`
  - Text: `text-neutral-800` (dark), `text-neutral-500` (body), `text-neutral-400` (light)
  - Background: `bg-neutral-50`
  - Border: `border-border`
- Headings automatically use Lora serif via CSS (no per-component font classes needed)
- Body text automatically uses Inter via CSS

### Images
- Use Next.js `<Image>` component for ALL images
- Never use raw `<img>` tags
- External image domains must be added to `next.config.ts` remotePatterns
- Logo files in `/public/images/` — keep under 50KB
- Set `priority` on above-the-fold images

### Icons
- Use Phosphor Icons: `import { IconName } from '@phosphor-icons/react'`
- Default: `weight="regular"` and `size={24}`
- NO emojis anywhere in the codebase
- Already configured with `optimizePackageImports` in next.config.ts

### Authentication
- Supabase auth via `@supabase/supabase-js`
- Root page (/) uses server-side redirect — no client spinner
- Navigation component handles public vs authenticated state
- Protected pages check auth in useEffect and redirect to /login

### Error Handling
- Global error boundary at `src/app/error.tsx`
- Global 404 page at `src/app/not-found.tsx`
- Both use project branding

## File Structure
```
src/
├── app/
│   ├── globals.css          # Tailwind v4 theme + typography + utilities
│   ├── layout.tsx           # Root layout (fonts, metadata)
│   ├── page.tsx             # Root redirect (server component)
│   ├── error.tsx            # Global error boundary
│   ├── not-found.tsx        # Global 404 page
│   ├── (public)/            # Public pages (no auth)
│   └── (protected)/         # Auth-required pages
├── components/
│   ├── icons/               # Logo and icon components
│   ├── navigation/          # Navigation (public + auth states)
│   └── ui/                  # Reusable UI components
└── lib/
    └── supabase.ts          # Supabase client config
```

## Environment Variables
Required in `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```
