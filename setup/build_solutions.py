"""Builds solutions.html from the home page: shared chrome + product data taken from the product carousel.

    python3 setup/build_solutions.py

Re-run after changing products on the home page so both pages stay in sync.
"""
import html
import json
import re
import sys

sys.path.insert(0, 'setup')
from chrome import parts, mark_active  # noqa: E402

idx = open('index.html', encoding='utf8').read()
sprite, header, footer = parts(idx)
header = mark_active(header, 'solutions.html')

SPECIES = [  # filter key, label, line-art mask, small sprite icon
    ('poultry', 'Poultry', 'hen', 's-poultry'),
    ('cattle', 'Cattle', 'cow', 's-cattle'),
    ('aquaculture', 'Aquaculture', 'fish-right', 's-aqua'),
    ('swine', 'Swine', 'pig', 's-pig'),
    ('companion', 'Companion Animal', 'dog', 's-dog'),
]
SP_BY_LABEL = {lab: key for key, lab, *_ in SPECIES}
SP_ICON = {key: ic for key, _, _, ic in SPECIES}
PAGES = {'prokool': 'prokool.html', 'lamissure': 'lamissure.html', 'lamissureplus': 'lamissure-plus.html', 'immunance': 'immunance.html', 'metasync': 'metasync.html', 'nutra1': 'nutra1.html', 'nutra8': 'nutra8.html', 'pathoblock': 'pathoblock.html'}  # products with their own page

# ---- products, straight from the home carousel ----
products = []
for art in re.findall(r'<article class="fslide[^"]*"[^>]*>.*?</article>', idx, re.S):
    g = lambda pat: (re.search(pat, art, re.S) or [None, ''])[1]
    name = g(r'aria-label="([^"]+)"')
    products.append({
        'slug': re.sub(r'[^a-z0-9]', '', name.lower()),
        'name': name,
        'mark': g(r'<h2 class="fslide__name">[^<]*<sup>([^<]*)</sup>'),
        'pack': g(r'--pack:(#[0-9A-Fa-f]+)'),
        'tagCls': g(r'<span class="tag (tag--[a-z]+)">'),
        'tag': html.unescape(g(r'<span class="tag tag--[a-z]+">([^<]+)</span>')),
        'sub': html.unescape(g(r'<p class="fslide__sub">([^<]+)</p>')),
        'desc': html.unescape(g(r'<p class="fslide__sub">[^<]+</p>\s*<p>(.*?)</p>')),
        'ticks': [html.unescape(t) for t in re.findall(r'<li>([^<]+)</li>', g(r'<ul class="ticks">(.*?)</ul>'))],
        'imgs': re.findall(r'<img class="pk (pk--\w+)" src="([^"]+)"', art),
        'species': [SP_BY_LABEL[s] for s in re.findall(r'</svg>([A-Za-z ]+)</li>', g(r'<ul class="fslide__for"[^>]*>(.*?)</ul>'))],
    })
assert len(products) == 8, len(products)

def card(i, p):
    imgs = ''.join(f'<img class="pk {c}" src="{src}" alt="{p["name"]} {c[4:]} pack" loading="lazy">' for c, src in p['imgs'])
    duo = ' pcard__vis--duo' if len(p['imgs']) == 2 else ''
    sp = ''.join(f'<li title="{lab}"><svg aria-hidden="true"><use href="#{SP_ICON[k]}"/></svg><span class="sr">{lab}</span></li>'
                 for k, lab, *_ in SPECIES if k in p['species'])
    sp_html = f'<ul class="pcard__sp" aria-label="Suitable for">{sp}</ul>' if sp else ''
    mark = f'<sup>{p["mark"]}</sup>' if p['mark'] else ''
    return f'''        <article class="pcard" data-species="{' '.join(p['species'])}" data-slug="{p['slug']}" style="--pack:{p['pack']};--i:{i}">
          {f'<a class="pcard__btn" href="{PAGES[p["slug"]]}" aria-label="View {p["name"]} product page"></a>' if p['slug'] in PAGES else f'<button class="pcard__btn" type="button" data-open="{p["slug"]}" aria-label="View details for {p["name"]}"></button>'}
          <div class="pcard__vis{duo}">{imgs}</div>
          <div class="pcard__band"><h3>{p['name']}{mark}</h3></div>
          <div class="pcard__body">
            <span class="tag {p['tagCls']}">{p['tag']}</span>
            <p class="pcard__sub">{html.escape(p['sub'])}</p>
            <div class="pcard__foot">{sp_html}<span class="pcard__more">View Details <svg class="ic ic--sm"><use href="#i-arrow"/></svg></span></div>
          </div>
        </article>
'''

counts = {k: sum(k in p['species'] for p in products) for k, *_ in SPECIES}
tiles = '<li><button class="spf is-on" type="button" data-filter="all" aria-pressed="true"><span class="spf__ic spf__ic--all"><svg><use href="#i-leaf"/></svg></span><b>All Products</b><em>8</em></button></li>'
tiles += ''.join(
    f'<li><button class="spf" type="button" data-filter="{k}" aria-pressed="false"><span class="spf__ic" style="--m:url(/assets/img/species/{art}.png)"></span><b>{lab}</b><em>{counts[k]}</em></button></li>'
    for k, lab, art, _ in SPECIES)
hero_species = ''.join(
    f'<li><a href="#products" data-filter="{k}"><span class="solh__art" style="--m:url(/assets/img/species/{art}.png)"></span><b>{lab}</b></a></li>'
    for k, lab, art, _ in SPECIES)

cta = re.search(r'<section class="sec sec--tight" id="contact">.*?</section>', idx, re.S)[0]
cta = cta.replace('id="contact"', 'id="help"')

data = {p['slug']: {**{k: p[k] for k in ('name', 'mark', 'tag', 'tagCls', 'sub', 'desc', 'ticks', 'imgs', 'species', 'pack')}, 'page': PAGES.get(p['slug'])} for p in products}

main = f'''<main id="main">

<!-- ============ BANNER ============ -->
<section class="solh" id="top">
  <div class="solh__media" aria-hidden="true"><img src="assets/img/pasture.jpg" alt=""></div>
  <div class="solh__shade" aria-hidden="true"></div>
  <div class="wrap solh__grid">
    <div class="solh__copy">
      <nav class="dnh__crumbs up" style="--d:1" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span><span>Solutions</span></nav>
      <p class="kicker kicker--l solh__kick up" style="--d:2">Solutions</p>
      <h1 class="solh__title up" style="--d:3">Phytogenic Excellence <span class="tint">for a Healthier Tomorrow</span></h1>
      <p class="solh__lead up" style="--d:4">Phytogenic for Healthier, More Productive Animals</p>
      <div class="solh__ctas up" style="--d:5">
        <a class="btn btn--leaf" href="#products">Explore Products <svg class="ic ic--sm"><use href="#i-arrow"/></svg></a>
        <a class="btn btn--glass" href="#help">Talk to Our Experts <svg class="ic ic--sm"><use href="#i-chat"/></svg></a>
      </div>
    </div>
    <div class="solh__card up" style="--d:4">
      <p class="solh__card-t"><svg class="ic ic--sm"><use href="#i-leaf"/></svg>Species</p>
      <ul class="solh__species">{hero_species}</ul>
    </div>
  </div>
</section>

<!-- ============ SPECIES + PRODUCTS ============ -->
<section class="sec sol" id="products">
  <div class="wrap">
    <header class="sol__head rv">
      <div>
        <p class="kicker">Species</p>
        <h2 class="h2">Our <span class="tint">Solutions</span></h2>
      </div>
      <p class="sol__count" aria-live="polite"><b id="solCount">8</b> products</p>
    </header>
    <ul class="spfs rv" aria-label="Filter products by species">{tiles}</ul>
    <div class="pgrid" id="pgrid">
{''.join(card(i, p) for i, p in enumerate(products))}    </div>
    <div class="sol__empty" id="solEmpty" hidden>
      <span class="sol__empty-ic" aria-hidden="true"><svg><use href="#i-chat"/></svg></span>
      <p><b>Products for this species are coming soon.</b> Talk to our experts for the right solution in the meantime.</p>
      <a class="btn btn--solid btn--sm" href="#help">Talk to Our Experts <svg class="ic ic--sm"><use href="#i-arrow"/></svg></a>
    </div>
  </div>
</section>

<!-- ============ HELP CTA (same as the home page) ============ -->
{cta}

</main>

<!-- product details -->
<dialog class="pmodal" id="pmodal" aria-labelledby="pmName">
  <button class="icon-btn pmodal__x" type="button" data-close aria-label="Close"><svg class="ic"><use href="#i-close"/></svg></button>
  <div class="pmodal__in">
    <div class="pmodal__vis" id="pmVis"></div>
    <div class="pmodal__copy">
      <span class="tag" id="pmTag"></span>
      <h2 class="pmodal__name" id="pmName"></h2>
      <p class="pmodal__sub" id="pmSub"></p>
      <p class="pmodal__desc" id="pmDesc"></p>
      <ul class="ticks" id="pmTicks"></ul>
      <ul class="fslide__for" id="pmFor" aria-label="Suitable for"></ul>
      <div class="pmodal__ctas">
        <a class="btn btn--solid" href="mailto:sales@nutranovel.com" id="pmAsk">Talk to Our Experts <svg class="ic ic--sm"><use href="#i-chat"/></svg></a>
        <a class="btn btn--line" href="tel:+919892627362"><svg class="ic ic--sm"><use href="#i-phone"/></svg>+91 98926 27362</a>
      </div>
    </div>
  </div>
</dialog>
<script type="application/json" id="solData">{json.dumps({'products': data, 'species': {k: [lab, ic] for k, lab, _, ic in SPECIES}}, ensure_ascii=False)}</script>
'''

head = '''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Solutions — Nutranovel Additives</title>
  <meta name="description" content="Phytogenic feed-additive solutions from Nutranovel Additives for poultry, cattle, aquaculture, swine and companion animals.">
  <meta name="theme-color" content="#1E7A62">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="preload" as="image" href="assets/img/pasture.jpg">
  <link rel="stylesheet" href="assets/css/style.css?v=61">
  <link rel="stylesheet" href="assets/css/sol.css?v=3">
  <script>document.documentElement.classList.add('js');</script>
</head>
<body class="sol-page">

'''
tail = '''

<a class="totop" id="totop" href="#top" aria-label="Back to top"><svg class="totop__ring" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" pathLength="1"/></svg><svg class="ic ic--sm totop__ic"><use href="#i-arrow"/></svg></a>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script src="assets/js/sol.js?v=5" defer></script>
</body>
</html>
'''
page = head + sprite + '\n\n<a class="skip" href="#main">Skip to content</a>\n<div class="progress" id="progress" aria-hidden="true"></div>\n\n' + header + main + '\n' + footer + tail
open('solutions.html', 'w', encoding='utf8').write(page)
print('ok', len(page), {p['name']: p['species'] for p in products})
