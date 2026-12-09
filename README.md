# Nutranovel Additives website

Next.js (App Router) site, deployed on Vercel from the `main` branch.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build check
```

## Where things live

| Path | What it is |
|---|---|
| `app/<page>/page.jsx` | One folder per page; the folder name is the URL (`app/about-us` → `/about-us`). `app/page.jsx` is the home page. |
| `components/Shell.jsx` | Wraps every page: icons, header, footer, back-to-top, toast and the page's scripts. |
| `components/Header.jsx`, `Footer.jsx` | Site header (menu, search, mobile drawer) and footer. Edit once, changes everywhere. |
| `components/ProductPage.jsx`, `lib/products.js` | Product pages (`/prokool` …) share this template. Products are edited in **Sanity**; `lib/products.js` feeds the home slider (`components/Featured.jsx`), Solutions page, menus and search. |
| `app/[slug]/page.jsx` | Serves Sanity products (`/<web address>`) and blog articles (`/blog-<slug>`); anything else is a 404. |
| `components/Blog.jsx` | Blog listing and articles. Articles are edited in **Sanity** (see below). |
| `lib/research.js` | Scientific publications and posters from Sanity. |
| `lib/distribution.js` + `lib/world.json` | Export countries from Sanity; `world.json` has every country's map outline and default pin (built by `setup/make-world.mjs`). |
| `lib/settings.js` | Contact details (phone, emails, address, LinkedIn) from Sanity, used by the header, footer and contact buttons. |
| `app/assets/docs/[kind]/[file]/route.js` | Serves PDFs uploaded in Sanity at `/assets/docs/papers/…` and `/assets/docs/brochures/…`. |
| `app/about-us/page.jsx` | About Us layout; its words and photos are edited in **Sanity**. |
| `lib/sanity.js`, `components/PortableText.jsx` | Reads Sanity content and renders article rich text. |
| `studio/` | The Sanity editor (schemas in `studio/schemas/`), hosted at https://nutranovel.sanity.studio |
| `components/ExpertCta.jsx` | "Can't find what you're looking for?" band. |
| `lib/behaviours/*.js` | Page interactions (menus, sliders, filters, forms), loaded by `components/Behaviour.jsx`. |
| `app/api/lead/route.js` | Form endpoint for catalogue, brochure, paper and magazine requests and newsletter sign-ups. Logs the lead to the sheet + sales@ email. Scientific papers are emailed to the visitor automatically; catalogues, brochures and magazines are sent manually by sales. |
| `app/sitemap.js`, `app/robots.js` | Generated sitemap and robots.txt. Add new code pages to the list in `sitemap.js` (products and posts are added automatically). |
| `lib/site.js` | The site's public address, used in the sitemap and share tags. **Change it when the domain moves.** |
| `styles/` | `style.css` is global; each page imports its own stylesheet (`product.css`, `blog.css` …). |
| `public/assets/` | Images, PDFs and other files, served at `/assets/...`. |

## Common edits

- **Products, blog posts, scientific publications, posters, distribution countries, contact details, About Us:** edit in https://nutranovel.sanity.studio (login: the Sanity account of nutranoveladdtives@gmail.com). Changes appear on the site within ~5 minutes; new products and posts get their own page and are added to the lists, menus and sitemap automatically.
- **Sanity editor changes:** edit `studio/schemas/*`, then `cd studio && npm install && npx sanity deploy`.
- **Menu or footer links:** `components/Header.jsx` / `components/Footer.jsx`.

## Leads

`/api/lead` logs every submission and, when `LEAD_WEBHOOK_URL` is set in Vercel, forwards it to the Google Apps Script in
`setup/google-sheet-leads.gs`, which adds it to the Leads sheet and emails sales@nutranovel.com.

## Notes

- `setup/` holds the Python scripts that generated the earlier static HTML version, plus source documents. They write
  `.html` files and are not used by this Next.js site.
- Internal links are plain `<a>` tags (full page loads), which keeps each page's stylesheet and scripts isolated exactly as before.

## Sanity

Project `wfzeljmg`, dataset `production` (public, read without a token), organisation "Nutranovel Additives" in the
nutranoveladdtives@gmail.com Sanity account. `content/blog.json` and `setup/sanity/make-import.py` were used once to
move the original articles and About Us text into Sanity, and `setup/sanity/make-import-2.py` to move products, publications,
posters, distribution countries and contact details (from commit 53da032); they are kept for reference only.
`content/products.json` now only holds the product banner bubbles and species artwork names.
