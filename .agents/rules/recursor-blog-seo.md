# Recursor Technologies — Permanent Blog SEO & Editorial Rules

Apply this rule whenever creating, editing, or reviewing blog content for **Recursor Technologies (`https://recursor.in`)**.

## 1. Architecture & Storage
- **Stack:** React 19 + Vite + React Router (`src/App.jsx`, `src/pages/Blog.jsx`, `src/pages/BlogDetail.jsx`) deployed on Vercel (`vercel.json` with `cleanUrls: true`, `trailingSlash: false`).
- **Data storage:** Store blog posts as structured ES module objects and export them through `src/data/blogData.js`. Do not introduce a new CMS, database, or duplicate blog routes.
- **Static SEO & Sitemap:** `npm run build` runs `scripts/generate-sitemap.mjs` and `scripts/generate-route-html.mjs` automatically. Every post added to `blogPosts` in `src/data/blogData.js` is automatically included in `public/sitemap.xml`, `dist/sitemap.xml`, and `dist/blog/<slug>/index.html`.

## 2. Metadata & Technical SEO
- **Title:** Unique, ~50–60 characters where practical, including primary keyword naturally.
- **Meta Description:** Unique, ~140–160 characters, action-oriented, no stuffing.
- **Canonical URL:** Self-referencing `https://recursor.in/blog/<slug>` (no trailing slash, no query params).
- **Open Graph & X Cards:** Set `og:type="article"`, `og:title`, `og:description`, `og:url`, `og:image` (`/og-image.png`), and `twitter:card="summary_large_image"`.
- **Robots:** `index, follow` on all published articles. Never add `noindex` accidentally.
- **Schema:** Use `BlogPosting` and `BreadcrumbList` JSON-LD matching visible page content. Do not add `FAQPage` schema unless strictly eligible under current Google guidelines. Never fabricate ratings, reviews, authors, or dates.

## 3. Permanent Article Structure
1. **Breadcrumb & Header:** `Home > Blog > Category`, category badge, one `<h1>`, intro summary, publisher (`Recursor Technologies`), `publishedAt` / `updatedAt` (only when real), reading time, and featured image with descriptive `alt` text and explicit `width`/`height`.
2. **Introduction:** Address the reader's problem directly, include the primary keyword naturally, and state what the reader will learn.
3. **Table of Contents:** Auto-derived from `<h2>` headings (`id` + `scroll-mt-28`), sticky sidebar on desktop, single-column on mobile.
4. **Main Body (`<h2>` / `<h3>`):** Short readable paragraphs, bullet/numbered lists, semantic comparison tables (`<th scope="col">`), and realistic Indian business examples clearly labeled as hypothetical when illustrative.
5. **Recursor Context & Verified Links:**
   - Include at least one contextual link to `https://recursor.in` with anchor text `Recursor Technologies`.
   - Include a conclusion CTA linking to `/contact`.
   - Link only to verified existing routes: `/`, `/services`, `/it-consultancy-lucknow`, `/software-development`, `/web-development`, `/custom-software-development`, `/ai-integration`, `/business-automation`, `/it-solutions-small-businesses`, `/blog`, `/our-work`, `/about`, `/contact`.
   - Never claim Recursor offers unverified dedicated services (e.g., on-premise managed IT or standalone penetration testing); distinguish general industry guidance from Recursor's actual software, web, AI, and consulting services.
6. **FAQs:** 4–6 genuine `<h3>` questions under `<h2>Frequently Asked Questions</h2>` with concise answers.
7. **Conclusion & Related Articles:** Clear takeaway, CTA, and 2–3 related existing `/blog/<slug>` articles from the same cluster.

## 4. Quality & Cannibalization Guardrails
- Check `src/data/blogData.js` before writing to prevent duplicate slugs or overlapping search intent.
- Never fabricate statistics, pricing guarantees, client stories, testimonials, or rankings.
- Cite credible external sources (NASSCOM, WEF, MeitY/IndiaAI, official docs) when referencing industry data.
- Run `npm run build` and ESLint after every change to verify 0 errors and valid `sitemap.xml` / canonical generation.
