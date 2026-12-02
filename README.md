# NJ Furniture & Interior Designs

Official website for **NJ Furniture** — featuring a hardware-accelerated 3D Mandir reveal, handmade & customisable furniture collections, turnkey interior renovation showcase (47 real installations in an interactive 3D hologram), Google Forms inquiry integration, and full **SEO / GEO / AEO** static route architecture (77 crawlable URLs).

## Tech Stack
- **Framework:** Next.js 16 (App Router, Static Export `output: 'export'`)
- **Language:** TypeScript + React 19
- **Styling:** Tailwind CSS v4 + Framer Motion
- **SEO / GEO / AEO:** Dynamic `app/sitemap.ts`, `robots.txt`, `llms.txt`, canonical tags, `JSON-LD` (`FurnitureStore`, `WebSite`, `WebPage`, `ItemList`, `FAQPage`, `BreadcrumbList`, `Service`, `Article`)

## Showroom Location
- **Address:** Shop No. 01, Opp. Vispute College, Podi, Sector 16, New Panvel East, Panvel, Navi Mumbai, Maharashtra 410206
- **Google Maps:** https://share.google/s0xYDDqzEMBgNDJ8G

## Local Development
```bash
npm install
cp .env.local.example .env.local # Optional: override Google Form endpoint/entries
npm run dev
```

## Production Build & Vercel Deployment
```bash
npm run build
```
- **Vercel Deployment:** Import this repository directly into Vercel. Next.js is detected automatically at the repository root, `vercel.json` enforces clean canonical URLs (`cleanUrls: true`, `trailingSlash: false`), and static assets + all 77 SEO/GEO/AEO routes are exported cleanly.
- Make sure your Google Form `Choice` question accepts the 4 website options (`Custom Furniture`, `Full Home Interiors`, `Readymade Mandir`, `Modular Kitchen & Wardrobe`) or is set to **Short answer**.
