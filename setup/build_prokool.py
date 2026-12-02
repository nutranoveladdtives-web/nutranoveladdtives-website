"""Builds prokool.html (product page under Solutions).

    python3 setup/build_prokool.py

Copy comes word-for-word from "Technical Information _ Nutranovel (Refined).pdf" (ProKooL section).
"""
import random
import re
import sys

sys.path.insert(0, 'setup')
from chrome import parts, mark_active  # noqa: E402

idx = open('index.html', encoding='utf8').read()
sprite, header, footer = parts(idx)
header = mark_active(header, 'prokool.html')

# ---- copy (verbatim from the technical information document) ----
HEADLINE = 'Phytogenic Anti-Stress &amp; Oxygenation Support for Poultry and Livestock'
LEAD = 'A cost-effective formulation combining phytogenic extracts and water-soluble prebiotics to support poultry and livestock during environmental and oxidative stress.'
OVERVIEW = ('ProKooL® is a highly water-soluble phytogenic formulation developed to support oxygen transport, cardiovascular '
            'function and circulatory efficiency in poultry and livestock. Its specialised composition maintains formulation '
            'stability across fluctuating and elevated temperatures, making it suitable for use in challenging environmental conditions.')
BENEFITS = [
    ('stress', 'Stress Management', 'Supports the management of environmental and physiological stress associated with heat and cold exposure, vaccination, transportation and handling in poultry and livestock.'),
    ('oxy', 'OXYUP – Oxygenation Support', 'Supports blood oxygenation and the maintenance of optimal oxygen saturation (SpO₂) levels.'),
    ('vaso', 'Vasoflex &amp; Cardiotonic Activity', 'Supports cardiovascular function and respiratory–circulatory coordination. Formulated to help address challenges associated with chick ascites syndrome and sudden death syndrome (SDS), while improves survivability during the early and finisher stages.'),
    ('sol', 'High Water Solubility &amp; Thermal Stability', 'Features a highly water-soluble formulation designed to maintain stability under fluctuating and elevated temperature conditions.'),
]
SPECIES = [('Poultry', 'hen'), ('Swine', 'pig'), ('Cattle', 'cow')]

# ---- realistic photo for each benefit (Unsplash, free licence) ----
PHOTO = {
    'stress': ('benefit-stress.jpg', 'Cattle being transported on a livestock truck', 'Heat · Cold · Vaccination · Transport'),
    'oxy': ('benefit-oxy.jpg', 'Oxygen bubbles rising through clear water', 'SpO₂'),
    'vaso': ('benefit-vaso.jpg', 'Stethoscope on a light blue background', 'Cardiotonic'),
    'sol': ('benefit-sol.jpg', 'Hens drinking from a water basin', 'Thermal Stability'),
}

# rising bubbles in the banner (fixed seed so rebuilds are identical)
rnd = random.Random(7)
bubbles = ''.join(f'<i style="--x:{rnd.uniform(2, 98):.1f}%;--s:{rnd.uniform(6, 22):.0f}px;--d:{rnd.uniform(7, 16):.1f}s;--t:-{rnd.uniform(0, 16):.1f}s"></i>' for _ in range(22))

sp_chips = ''.join(f'<li><span class="pk-sp__art" style="--m:url(/assets/img/species/{art}.png)"></span>{n}</li>' for n, art in SPECIES)

panels = ''.join(f'''<article class="pkx__p{' is-on' if i == 0 else ''}" data-i="{i}">
          <img class="pkx__img" src="assets/img/prokool/{PHOTO[k][0]}" alt="{PHOTO[k][1]}" loading="lazy">
          <span class="pkx__shade" aria-hidden="true"></span>
          <button class="pkx__hit" type="button" role="tab" id="pkt-{k}" aria-controls="pkb-{k}" aria-selected="{'true' if i == 0 else 'false'}" data-i="{i}"><span class="sr">{t}</span></button>
          <div class="pkx__closed" aria-hidden="true"><span class="pkx__n">0{i + 1}</span><span class="pkx__vt">{t}</span><span class="pkx__plus"><svg class="ic ic--sm"><use href="#i-arrow"/></svg></span></div>
          <div class="pkx__open" role="tabpanel" id="pkb-{k}" aria-labelledby="pkt-{k}">
            <span class="pkx__chip"><i></i>{PHOTO[k][2]}</span>
            <span class="pkx__big" aria-hidden="true">0{i + 1}</span>
            <h3>{t}</h3>
            <p>{d}</p>
          </div>
          <i class="pkx__bar" aria-hidden="true"><em></em></i>
        </article>''' for i, (k, t, d) in enumerate(BENEFITS))

# other products → solutions page
others = []
for art in re.findall(r'<article class="fslide[^"]*"[^>]*>.*?</article>', idx, re.S):
    name = re.search(r'aria-label="([^"]+)"', art)[1]
    if name == 'ProKool':
        continue
    img = re.findall(r'<img class="pk (pk--\w+)" src="([^"]+)"', art)[-1][1]
    tag = re.search(r'<span class="tag (tag--[a-z]+)">([^<]+)</span>', art)
    pack = re.search(r'--pack:(#[0-9A-Fa-f]+)', art)[1]
    sub = re.search(r'<p class="fslide__sub">([^<]+)</p>', art)[1]
    others.append((name, img, tag[1], tag[2], pack, sub))
more = ''.join(f'''<li><a class="pkm__card" href="solutions.html?product={re.sub(r"[^a-z0-9]", "", n.lower())}" style="--pack:{pk}">
        <span class="pkm__img"><img src="{img}" alt="{n}" loading="lazy"></span>
        <span class="pkm__body"><span class="tag {tc}">{tt}</span><b>{n}</b><small>{sub}</small><span class="pkm__go">View Product <svg class="ic ic--sm"><use href="#i-arrow"/></svg></span></span>
      </a></li>''' for n, img, tc, tt, pk, sub in others)

cta = re.search(r'<section class="sec sec--tight" id="contact">.*?</section>', idx, re.S)[0].replace('id="contact"', 'id="help"')

icons = '''    <symbol id="pk-drop" viewBox="0 0 32 32"><path d="M16 3.5c5.6 7 9 12.2 9 16.6a9 9 0 0 1-18 0c0-4.4 3.4-9.6 9-16.6z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M11.5 20.5a4.5 4.5 0 0 0 4.5 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></symbol>
    <symbol id="pk-cat" viewBox="0 0 32 32"><path d="M16 4c6 4 9 9 9 14a9 9 0 0 1-18 0c0-5 3-10 9-14zM16 27V14M16 19l-4-3M16 22l4-3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="pk-func" viewBox="0 0 32 32"><path d="M3 17h6l3-7 4 13 4-10 2 4h7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="pk-pack" viewBox="0 0 32 32"><path d="M12.5 4h7v4h-7zM11 8h10l2 4v14a2 2 0 0 1-2 2H11a2 2 0 0 1-2-2V12zM9 15h14M9 22h14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></symbol>
    <symbol id="pk-species" viewBox="0 0 32 32"><circle cx="11" cy="11" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="22" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M4 26c1-5 4-8 7-8s6 3 7 8M17 25c.8-3.6 2.8-6 5-6s4.2 2.4 5 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></symbol>
'''
sprite = sprite.replace('  </defs>\n</svg>', icons + '  </defs>\n</svg>')

main = f'''<main id="main">

<!-- ============ BANNER ============ -->
<section class="pkh" id="top" data-hero>
  <div class="pkh__bg" aria-hidden="true"><span class="pkh__aurora pkh__aurora--a"></span><span class="pkh__aurora pkh__aurora--b"></span><span class="pkh__grid"></span><span class="pkh__bubbles">{bubbles}</span></div>
  <div class="wrap pkh__in">
    <div class="pkh__copy">
      <nav class="pk-crumbs up" style="--d:1" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span><a href="solutions.html">Solutions</a><span aria-hidden="true">/</span><span>ProKooL®</span></nav>
      <h1 class="pkh__name up" style="--d:2"><span class="pkh__drop" aria-hidden="true"><svg><use href="#pk-drop"/></svg></span>ProKooL<sup>®</sup></h1>
      <p class="pkh__head up" style="--d:3">{HEADLINE}</p>
      <p class="pkh__lead up" style="--d:4">{LEAD}</p>
      <ul class="pk-sp up" style="--d:5" aria-label="Target species">{sp_chips}</ul>
      <div class="pkh__ctas up" style="--d:6">
        <a class="btn btn--leaf" href="#benefits">Key Benefits <svg class="ic ic--sm"><use href="#i-arrow"/></svg></a>
        <a class="btn btn--glass" href="#help">Talk to Our Experts <svg class="ic ic--sm"><use href="#i-chat"/></svg></a>
      </div>
    </div>
    <div class="pkh__stage up" style="--d:3" id="pkStage">
      <span class="pkh__halo" aria-hidden="true"></span>
      <span class="pkh__ring" aria-hidden="true"></span><span class="pkh__ring pkh__ring--2" aria-hidden="true"></span><span class="pkh__ring pkh__ring--3" aria-hidden="true"></span>
      <div class="pkh__bottle" id="pkBottle"><img src="assets/img/products/prokool-cutout.png" alt="ProKooL® 1 litre bottle" width="652" height="1435"></div>
      <span class="pkh__floor" aria-hidden="true"></span>
      <span class="pkh__chip pkh__chip--a" aria-hidden="true"><svg><use href="#pk-drop"/></svg>OXYUP</span>
      <span class="pkh__chip pkh__chip--b" aria-hidden="true"><svg><use href="#pk-func"/></svg>Vasoflex</span>
      <span class="pkh__chip pkh__chip--c" aria-hidden="true"><svg><use href="#pk-pack"/></svg>1 L</span>
    </div>
  </div>
  <svg class="pkh__wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 70C180 30 360 30 540 62s360 50 540 18S1320 20 1440 44V120H0z"/></svg>
</section>

<!-- ============ PRODUCT OVERVIEW ============ -->
<section class="sec pko" id="overview">
  <div class="wrap pko__grid">
    <div class="pko__vis rv">
      <figure class="pko__img"><img src="assets/img/prokool/broilers.jpg" alt="Flock of broiler chickens" loading="lazy"></figure>
      <figure class="pko__img pko__img--sm"><img src="assets/img/prokool/chicks.jpg" alt="Young chicks huddled together" loading="lazy"></figure>
      <span class="pko__badge"><svg><use href="#pk-drop"/></svg>ProKooL®</span>
    </div>
    <div class="pko__copy rv">
      <p class="kicker">ProKooL®</p>
      <h2 class="h2">Product <span class="tint">Overview</span></h2>
      <p class="pko__text">{OVERVIEW}</p>
      <figure class="pko__water">
        <img src="assets/img/prokool/water-drop.jpg" alt="A water drop rippling across a clear blue surface" loading="lazy">
        <figcaption class="pko__tags"><span><svg><use href="#pk-drop"/></svg>Highly water-soluble</span><span><svg><use href="#pk-func"/></svg>Formulation stability</span></figcaption>
      </figure>
    </div>
  </div>
</section>

<!-- ============ KEY BENEFITS ============ -->
<section class="sec pkb" id="benefits">
  <div class="pkb__glow" aria-hidden="true"></div>
  <div class="wrap">
    <header class="pkb__head rv">
      <div>
        <p class="kicker kicker--l">ProKooL®</p>
        <h2 class="h2">Key <span class="tint">Benefits</span></h2>
      </div>
      <div class="pkb__ctrl">
        <button class="pkb__arrow" type="button" id="pkPrev" aria-label="Previous benefit"><svg class="ic ic--sm"><use href="#i-arrow-l"/></svg></button>
        <span class="pkb__count"><b id="pkNum">01</b> / 0{len(BENEFITS)}</span>
        <button class="pkb__arrow" type="button" id="pkNext" aria-label="Next benefit"><svg class="ic ic--sm"><use href="#i-arrow"/></svg></button>
      </div>
    </header>
    <div class="pkx rv" id="pkBen" role="tablist" aria-label="Key benefits">
        {panels}
    </div>
  </div>
</section>

<!-- ============ TECHNICAL SPECIFICATIONS ============ -->
<section class="sec pks" id="specs">
  <div class="wrap">
    <div class="pks__panel rv">
      <div class="pks__show" aria-hidden="true">
        <span class="pks__rings"><i></i><i></i><i></i></span>
        <img class="pks__bottle" src="assets/img/products/prokool-cutout.png" alt="" loading="lazy">
        <span class="pks__badge"><b>1 L</b>Packaging</span>
      </div>
      <div class="pks__sheet">
        <header class="pks__head">
          <p class="kicker">ProKooL®</p>
          <h2 class="h2">Technical <span class="tint">Specifications</span></h2>
        </header>
        <dl class="pks__rows">
          <div class="pks__row" style="--i:0">
            <span class="pks__ic"><svg><use href="#pk-species"/></svg></span>
            <dt>Target Species</dt>
            <dd>Poultry, Swine and Cattle<ul class="pks__sp">{''.join(f'<li><span class="pk-sp__art" style="--m:url(/assets/img/species/{art}.png)"></span>{n}</li>' for n, art in SPECIES)}</ul></dd>
          </div>
          <div class="pks__row" style="--i:1">
            <span class="pks__ic"><svg><use href="#pk-cat"/></svg></span>
            <dt>Product Category</dt>
            <dd>Phytogenic anti-stress formulation</dd>
          </div>
          <div class="pks__row" style="--i:2">
            <span class="pks__ic"><svg><use href="#pk-func"/></svg></span>
            <dt>Primary Functional Areas</dt>
            <dd>Oxygenation support, cardiovascular function, circulatory efficiency and environmental stress management.</dd>
          </div>
          <div class="pks__row" style="--i:3">
            <span class="pks__ic"><svg><use href="#pk-pack"/></svg></span>
            <dt>Packaging</dt>
            <dd>1 L</dd>
          </div>
        </dl>
      </div>
    </div>
  </div>
</section>

<!-- ============ MORE SOLUTIONS ============ -->
<section class="sec pkm">
  <div class="wrap">
    <header class="pkm__head rv">
      <div><p class="kicker">Solutions</p><h2 class="h2">Explore More <span class="tint">Solutions</span></h2></div>
      <a class="btn btn--line" href="solutions.html">View All <svg class="ic ic--sm"><use href="#i-arrow"/></svg></a>
    </header>
    <ul class="pkm__grid rv">{more}</ul>
  </div>
</section>

<!-- ============ HELP CTA (same as the home page) ============ -->
{cta}

</main>
'''

head = '''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>ProKooL® — Solutions — Nutranovel Additives</title>
  <meta name="description" content="ProKooL®: phytogenic anti-stress and oxygenation support for poultry and livestock — a cost-effective formulation combining phytogenic extracts and water-soluble prebiotics.">
  <meta name="theme-color" content="#0B3A4A">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="preload" as="image" href="assets/img/products/prokool-cutout.png">
  <link rel="stylesheet" href="assets/css/style.css?v=58">
  <link rel="stylesheet" href="assets/css/prokool.css?v=9">
  <script>document.documentElement.classList.add('js');</script>
</head>
<body class="pk-page">

'''
tail = '''

<a class="totop" id="totop" href="#top" aria-label="Back to top"><svg class="totop__ring" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" pathLength="1"/></svg><svg class="ic ic--sm totop__ic"><use href="#i-arrow"/></svg></a>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script src="assets/js/chrome.js?v=1" defer></script>
<script src="assets/js/prokool.js?v=2" defer></script>
</body>
</html>
'''
page = head + sprite + '\n\n<a class="skip" href="#main">Skip to content</a>\n<div class="progress" id="progress" aria-hidden="true"></div>\n\n' + header + main + '\n' + footer + tail
open('prokool.html', 'w', encoding='utf8').write(page)
print('ok', len(page))
