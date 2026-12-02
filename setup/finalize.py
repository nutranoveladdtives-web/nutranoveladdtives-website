"""Final pass over every page (run after any build script):

    python3 setup/finalize.py

* favicon set + web manifest
* social-share preview tags (Open Graph / Twitter) — blog articles use their own header image
* the footer newsletter script (assets/js/news.js), which sends sign-ups to /api/lead

Idempotent: everything it adds sits between <!-- nn:head --> / <!-- nn:news --> markers and is replaced on re-run.
SITE must be the live domain; change it when the site moves to its own domain (e.g. https://www.nutranovel.com).
"""
import glob
import html
import re

SITE = 'https://nutranoveladdtives-website.vercel.app'


def head_tags(page, s):
    title = html.unescape((re.search(r'<title>(.*?)</title>', s, re.S) or [None, 'Nutranovel Additives'])[1]).strip()
    desc = html.unescape((re.search(r'<meta name="description" content="([^"]*)"', s) or [None, ''])[1])
    slug = '' if page == 'index.html' else page[:-5]
    img = 'assets/img/og-default.jpg'
    if page.startswith('blog-'):
        img = f'assets/img/blog/{page[5:-5]}.jpg'
    esc = lambda v: html.escape(v, quote=True)
    return f'''<!-- nn:head -->
  <link rel="icon" href="/favicon.ico?v=2" sizes="48x48">
  <link rel="icon" href="/assets/img/favicon-32.png?v=2" type="image/png" sizes="32x32">
  <link rel="icon" href="/assets/img/favicon-16.png?v=2" type="image/png" sizes="16x16">
  <link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png?v=2">
  <link rel="manifest" href="/site.webmanifest">
  <meta property="og:type" content="{'article' if page.startswith('blog-') else 'website'}">
  <meta property="og:site_name" content="Nutranovel Additives">
  <meta property="og:title" content="{esc(title)}">
  <meta property="og:description" content="{esc(desc)}">
  <meta property="og:url" content="{SITE}/{slug}">
  <meta property="og:image" content="{SITE}/{img}">
  <meta name="twitter:card" content="summary_large_image">
  <!-- /nn:head -->'''


def main():
    n = 0
    for page in sorted(glob.glob('*.html')):
        s = open(page, encoding='utf8').read()
        s = re.sub(r'\s*<!-- nn:head -->.*?<!-- /nn:head -->', '', s, flags=re.S)
        s = re.sub(r'\s*<!-- nn:news -->.*?<!-- /nn:news -->', '', s, flags=re.S)
        s = s.replace('</head>', '  ' + head_tags(page, s) + '\n</head>', 1)
        if 'id="news"' in s:
            s = s.replace('</body>', '<!-- nn:news --><script src="assets/js/news.js?v=2" defer></script><!-- /nn:news -->\n</body>', 1)
        open(page, 'w', encoding='utf8').write(s)
        n += 1
    open('site.webmanifest', 'w').write('''{
  "name": "Nutranovel Additives",
  "short_name": "Nutranovel",
  "icons": [
    { "src": "/assets/img/favicon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/assets/img/icon-512.png", "sizes": "512x512", "type": "image/png" }
  ],
  "theme_color": "#1E7A62",
  "background_color": "#ffffff",
  "display": "browser"
}
''')
    print('finalized', n, 'pages')


if __name__ == '__main__':
    main()
