# Nexus AI Landing Page

A modern, premium SaaS landing page built with Next.js 15, React, TypeScript, Tailwind CSS, and Framer Motion.

## Features

- **Next.js 15 App Router** with static export
- **React + TypeScript** for type safety
- **Tailwind CSS** for utility-first styling
- **Framer Motion** for smooth, performant animations
- **Lucide React** for icons
- **Dark mode by default** with premium AI aesthetic
- **Fully responsive** design
- **SEO optimized** with meta tags, Open Graph, and JSON-LD
- **Accessibility** compliant with ARIA labels and keyboard navigation
- **Performance optimized** for 95+ Lighthouse scores
- **Vercel ready** with zero-config deployment

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Extract the zip file
cd ai-saas-landing

# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

### Build for Production

```bash
npm run build
```

This generates a static export in the `dist` folder, ready for Vercel deployment.

### Deploy to Vercel

1. Push the code to a Git repository
2. Import the project on [Vercel](https://vercel.com)
3. Deploy with default settings

## Project Structure

```
app/
  components/       # Reusable UI components
  hooks/            # Custom React hooks
  sections/         # Page sections
  globals.css       # Global styles
  layout.tsx        # Root layout with metadata
  page.tsx          # Landing page
lib/
  utils.ts          # Utility functions (cn)
```

## Performance Notes

- Images are unoptimized for static export (Vercel handles optimization)
- Animations respect `prefers-reduced-motion`
- CSS transforms and opacity used for GPU-accelerated animations
- Minimal JavaScript bundle with tree-shaking
- System fonts preloaded for fast text rendering

## License

MIT
