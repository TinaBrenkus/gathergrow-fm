# Starter Template

A Next.js 16+ starter template with Supabase auth, Tailwind CSS v4, Lora + Inter typography, Phosphor Icons, and an earthy color palette. Built for Claude Code — just fill in the DESIGN-BRIEF.md and start building.

## Quick Start

1. **Copy this template** to a new directory for your project
2. **Fill in DESIGN-BRIEF.md** with your project's brand details
3. **Update colors** in `src/app/globals.css` (the `@theme` block)
4. **Add your logo** to `public/images/logo.png` (cropped, under 50KB)
5. **Add your icon** to `public/images/icon.png` and copy to `src/app/icon.png` for favicon
6. **Set up Supabase**: copy `.env.local.example` to `.env.local` and add your keys
7. **Install and run**:

```bash
npm install
npm run dev
```

## What's Included

- **Layout**: Root layout with Lora (headings) + Inter (body) fonts loaded via next/font
- **Color palette**: Earthy primary/accent/neutral scales defined in @theme CSS block
- **Navigation**: Public + authenticated states, desktop + mobile responsive
- **Error handling**: Global error.tsx boundary + branded 404 page
- **Logo components**: Logo (full wordmark) + IconMark (square icon) using Next.js Image
- **Supabase**: Auth client configured with session persistence
- **Performance**: optimizePackageImports for Phosphor, server components by default
- **CLAUDE.md**: Full development guide for Claude Code sessions

## Customizing Colors

Edit the `@theme` block in `src/app/globals.css`. The template uses three scales:

- `primary-50` through `primary-900` — your main brand color
- `accent-50` through `accent-900` — CTAs and highlights
- `neutral-50` through `neutral-900` — text, backgrounds, borders
- `border` — divider/card border color

Then use Tailwind classes like `bg-primary-800`, `text-accent-600`, `border-border` in your components. Never hardcode hex values.

## File Structure

```
├── CLAUDE.md              # Dev guide for Claude Code
├── DESIGN-BRIEF.md        # Fill this in first!
├── public/images/          # Logo and icon PNGs
├── src/
│   ├── app/
│   │   ├── globals.css    # Theme + typography + utilities
│   │   ├── layout.tsx     # Root layout (fonts)
│   │   ├── page.tsx       # Homepage (server component)
│   │   ├── error.tsx      # Error boundary
│   │   └── not-found.tsx  # 404 page
│   ├── components/
│   │   ├── icons/         # Logo + IconMark
│   │   ├── navigation/    # Public + auth nav
│   │   └── ui/            # Your reusable components
│   └── lib/
│       └── supabase.ts    # Supabase client
```
