"""Builds 404.html (shown by Vercel for any unknown URL), sitemap.xml and robots.txt.

    python3 setup/build_extras.py      (then python3 setup/finalize.py)
"""
import glob
import re
import sys
from datetime import date

sys.path.insert(0, 'setup')
import chrome  # noqa: E402
from chrome import parts  # noqa: E402
from finalize import SITE  # noqa: E402

idx = open('index.html', encoding='utf8').read()
sprite, header, footer = parts(idx)
header = header.replace('<a class="nav__a is-on" href="index.html" data-spy="top" aria-current="page">Home</a>', '<a class="nav__a" href="index.html">Home</a>')
header = re.sub(r' data-spy="[a-z]+"', '', header)

main = '''<main id="main">
<section class="nf" id="top">
  <div class="wrap nf__in">
    <p class="nf__code" aria-hidden="true">404</p>
    <h1 class="nf__h">This page has wandered off the farm.</h1>
    <p class="nf__p">The link may be old or mistyped. Try one of these instead:</p>
    <div class="nf__ctas">
      <a class="btn btn--solid" href="index.html">Go to Home <svg class="ic ic--sm"><use href="#i-arrow"/></svg></a>
      <a class="btn btn--line" href="solutions.html">Browse Solutions</a>
      <a class="btn btn--line" href="mailto:sales@nutranovel.com">Contact Sales</a>
    </div>
  </div>
</section>
</main>
'''
css = '''<style>
  .nf { min-height: 62vh; display: grid; place-items: center; text-align: center; padding: calc(var(--hdr, 80px) + 60px) 0 80px; background: radial-gradient(800px 400px at 50% 20%, #D5F1E8, transparent 70%); }
  .nf__in { display: grid; justify-items: center; gap: 16px; max-width: 640px; }
  .nf__code { font-size: clamp(88px, 16vw, 160px); font-weight: 800; line-height: .9; letter-spacing: -.05em; background: linear-gradient(100deg, #3CBA96, #2AABDB); -webkit-background-clip: text; background-clip: text; color: transparent; }
  .nf__h { font-size: clamp(26px, 3.4vw, 40px); font-weight: 800; letter-spacing: -.02em; color: var(--ink, #12282A); }
  .nf__p { font-size: 17px; color: var(--ink-2, #3E5552); }
  .nf__ctas { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 8px; }
</style>'''
page = f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Page not found — Nutranovel Additives</title>
  <meta name="description" content="The page you were looking for could not be found.">
  <meta name="robots" content="noindex">
  <meta name="theme-color" content="#0B3A33">
  <base href="/">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/style.css?v=61">
  {css}
  <script>document.documentElement.classList.add('js');</script>
</head>
<body class="nf-page">

{sprite}

<a class="skip" href="#main">Skip to content</a>
<div class="progress" id="progress" aria-hidden="true"></div>

{header}{main}
{footer}

<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script src="assets/js/chrome.js?v=9" defer></script>
</body>
</html>
'''
open('404.html', 'w', encoding='utf8').write(page)

pages = sorted(p for p in glob.glob('*.html') if p != '404.html')
today = date.today().isoformat()
urls = ''.join(f'  <url><loc>{SITE}/{"" if p == "index.html" else p[:-5]}</loc><lastmod>{today}</lastmod></url>\n' for p in pages)
open('sitemap.xml', 'w').write(f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{urls}</urlset>\n')
open('robots.txt', 'w').write(f'User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: {SITE}/sitemap.xml\n')
print('built 404.html, sitemap.xml (', len(pages), 'urls ), robots.txt')
