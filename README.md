# SOLEN Acoustics — Luxury Audio Storefront

A responsive, standalone luxury consumer-tech e-commerce storefront featuring a dark obsidian, champagne-gold, and warm cream aesthetic.

## Features

- **4-Chapter Scroll-Driven Orbit Hero:** 60fps lerped `<canvas>` showcase with volumetric rim-light sweep, 4 alternating chapters, and progress indicators.
- **Editorial Sections:** Parallax macro hero, asymmetric Bento grid with living turntable loop and animated `38h` counter, word-by-word blurred statement with amber marker sweep, vertical scroll-scrubbed Tech Specs (paired inline imagery on mobile), 3-model Comparison Table, interactive Tab Collage, and horizontal scroll-snap Expert Reviews carousel.
- **Full E-Commerce Experience:** Multi-currency converter (`EUR €`, `USD $`, `GBP £`, `JPY ¥`), 6-product Collection with filter/sort/grid controls, Product Detail Page with swatch-synced Sticky Buy Bar and accordions, predictive search (desktop + mobile search sheet), and dual-pane Cart Drawer with upsells, free-shipping meter, and working promo code `SOLEN10`.
- **Optimized & Responsive:** Viewport-paused `requestAnimationFrame` loops, rAF-throttled scrolling, lazy-decoded media, reduced-motion support, and full desktop + mobile responsiveness.

## Run Locally

```bash
python3 -m http.server 4173
```

## Deploy to Vercel

Zero build step required — static HTML, CSS, JS, and assets ready to deploy directly via Vercel.
