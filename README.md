# Vice City Insights — GTA 6 Guide Site

Fan-made GTA 6 guide site. Next.js 16 + TypeScript + Tailwind CSS 4, App Router,
MDX articles, deployed on Vercel. No WordPress. No ads until AdSense approves.

## Run locally

```bash
cd site
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # production build, 32 pages
npm start
```

## Structure

- `site/app/` — App Router pages: home, hubs (`/news`, `/map`, `/characters`,
  `/story`, `/missions`, `/side-missions`, `/guides`, `/rumours`, `/faq`),
  required pages (`/about`, `/contact`, `/privacy-policy`, `/terms`,
  `/disclaimer`), `/search`, `sitemap.ts`, `robots.ts`, `not-found.tsx`
- `site/app/[...slug]/page.tsx` — article pages with Article + FAQ + Breadcrumb JSON-LD
- `site/content/articles/*.mdx` — the 10 Phase 1 articles, frontmatter:
  title, description, date, updated, category, slug, status
  (Confirmed / Reported / Rumour), summary, sources, faqs, related
- `site/components/` — Header, Footer, SearchBox, Badge, ArticleCard,
  HubLayout, MapSvg (our own drawn SVG map — no copied map image)
- `site/lib/articles.ts` — MDX loading, search, related articles, routes

## Facts

All article facts come from `../files/GTA-6-Knowledge-Base.md` (v3 + Section 29).
Only the 8 verified cheat codes are published; the other 53 are labelled
unverified. Rumours are never presented as confirmed. No Rockstar text or
images are copied, and nothing links to leaked files or fake PC downloads.

## Deploy

Preview deployments are made with the Vercel CLI. The Phase 1 preview was a
temporary deployment — claim it in the Vercel dashboard to keep it, or deploy
again once the Vercel team scope is re-authorised. No custom domain is
connected yet; the recommended domain is vicecityinsights.com (about $11/year).
Do not apply for AdSense until Phase 2 fills the site to 25 articles.
