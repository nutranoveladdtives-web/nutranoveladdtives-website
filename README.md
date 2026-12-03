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
| `components/ProductPage.jsx` + `content/products.json` | All 8 product pages (ProKooL, Lamissure …) share this template; the copy is in the JSON. |
| `components/Blog.jsx` + `content/blog.json` | Blog listing and every article; article text is in the JSON. |
| `components/ExpertCta.jsx` | "Can't find what you're looking for?" band. |
| `lib/behaviours/*.js` | Page interactions (menus, sliders, filters, forms), loaded by `components/Behaviour.jsx`. |
| `app/api/lead/route.js` | Form endpoint for catalogue/brochure downloads, paper requests and newsletter sign-ups. |
| `app/sitemap.js`, `app/robots.js` | Generated sitemap and robots.txt. Add new pages to the list in `sitemap.js`. |
| `lib/site.js` | The site's public address, used in the sitemap and share tags. **Change it when the domain moves.** |
| `styles/` | `style.css` is global; each page imports its own stylesheet (`product.css`, `blog.css` …). |
| `public/assets/` | Images, PDFs and other files, served at `/assets/...`. |

## Common edits

- **Product copy:** edit `content/products.json` (fields with formatting such as `<sup>` are HTML).
- **New blog post:** add an entry to `content/blog.json`, create `app/blog-<slug>/page.jsx` (copy an existing one and change the route), add the URL to `app/sitemap.js`, and put the images in `public/assets/img/blog/`.
- **Menu or footer links:** `components/Header.jsx` / `components/Footer.jsx`.

## Leads

`/api/lead` logs every submission and, when `LEAD_WEBHOOK_URL` is set in Vercel, forwards it to the Google Apps Script in
`setup/google-sheet-leads.gs`, which adds it to the Leads sheet and emails sales@nutranovel.com.

## Notes

- `setup/` holds the Python scripts that generated the earlier static HTML version, plus source documents. They write
  `.html` files and are not used by this Next.js site.
- Internal links are plain `<a>` tags (full page loads), which keeps each page's stylesheet and scripts isolated exactly as before.
