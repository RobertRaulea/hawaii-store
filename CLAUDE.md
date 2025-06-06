# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Hawaii Woodworks is a minimalist e-commerce platform for handcrafted wooden products built with Next.js 15 App Router, TypeScript, and Tailwind CSS. The company is based in Cristian, Sibiu, Romania and focuses on timeless, minimalist wooden design with prices in RON (Romanian Leu).

## Development Commands

```bash
pnpm dev      # Start development server on http://localhost:3000
pnpm build    # Build for production
pnpm start    # Start production server
pnpm lint     # Run ESLint
```

## Architecture

The application follows Next.js App Router patterns:

- `/app` - Page components using file-based routing
  - Dynamic routes: `/products/[id]` for product details
  - Layout hierarchy with root layout containing Header/Footer
  
- `/components/ui` - shadcn/ui components (40+ pre-built components)
  - Import as: `import { Button } from "@/components/ui/button"`
  - Components use CSS variables for theming
  
- Path alias: `@/*` maps to project root (configured in tsconfig.json)

## Key Implementation Details

1. **Design Philosophy**: Minimalist aesthetic with light fonts, subtle colors (stone/gray palette), and clean layouts. Uses `font-light` class extensively.

2. **Styling**: Tailwind CSS with custom minimalist theme variables in `globals.css`. Stone/gray color palette for borders and backgrounds.

3. **Currency**: All prices displayed in RON (Romanian Leu) instead of USD.

4. **Images**: Uses Unsplash images via next.config.mjs remote patterns for product photography.

5. **Current State**: Frontend-only implementation with placeholder data. Backend integrations (database, auth, payments) are planned but not implemented.

6. **Build Configuration**: ESLint and TypeScript errors are ignored during build (`ignoreBuildErrors: true` in next.config.mjs).

## Company Details

- **Company Name**: Hawaii Woodworks
- **Location**: Cristian, Sibiu, Romania
- **Email**: hello@hawaiiwoodworks.ro
- **Design Focus**: Minimalist, timeless wooden products
- **Currency**: RON (Romanian Leu)
- **Logo**: "HW" in white on stone-800 background

## Design Guidelines

- Use `font-light` for typography
- Stone/gray color palette (stone-50, stone-100, stone-200, etc.)
- Minimal borders and subtle shadows
- Clean, spacious layouts with ample whitespace
- Product images should emphasize natural wood textures