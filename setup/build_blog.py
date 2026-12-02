"""Builds blog.html and one page per article (blog-<slug>.html) from the Word files in setup/blog-src/.

    python3 setup/build_blog.py

Article text is converted word-for-word (setup/docx2html.py). The only things left out are the article's
own title (shown in the banner) and an internal editor's note in the poultry-immunity draft.
Header images come from "Blog Header.zip" (assets/img/blog/).
"""
import html
import math
import re
import sys

sys.path.insert(0, 'setup')
import chrome  # noqa: E402
from chrome import parts, mark_active  # noqa: E402
from docx2html import convert, to_html  # noqa: E402
from build_product import PRODUCTS  # noqa: E402

SRC = 'setup/blog-src/'
POSTS = [  # order from "Scientific Publications , Poster and Blogs.docx"; `product` = featured solution + badge (23.11.26)
    dict(slug='antimicrobial-resistance-phytogenics', doc='Antimicrobial Resistance.docx', cat='One Health', product='immunance'),  # 26.11.26: Immunance, listed last
    dict(slug='stress-biomarkers-heat-shock-proteins-broilers', doc='Biomarkers of Stress Response and the Role of Heat Shock Proteins in Broiler Chickens.docx', cat='Poultry', product='prokool'),
    dict(slug='heat-stress-in-poultry', doc='Heat Stress in Poultry.docx', cat='Poultry', product='prokool', key='ProKool'),
    dict(slug='how-to-improve-poultry-immunity', doc='How to Improve Poultry Immunity - Track changes file.docx', cat='Poultry', product='immunance', key='IMMUNANCE'),
    dict(slug='india-antibiotic-free-poultry-nutrition', doc='Indias New Direction on Antibiotic-Free Poultry.docx', cat='Poultry', product='lamissure'),
    dict(slug='phytogenic-solutions-farmed-shrimp', doc='Phytogenic Solutions for Enhancing Growth and Health in Farmed Shrimp.docx', cat='Aquaculture', product='metasync'),
    dict(slug='economic-impact-e-coli-poultry', doc='The Economic Impact of E. coli in Poultry.docx', cat='Poultry', product='lamissureplus'),
    dict(slug='phytogenics-against-e-coli-swine', doc='Phytogenics Against E. coli Reducing Post-Weaning Diarrhea in Swine.docx', cat='Swine', product='lamissureplus'),
    dict(slug='preventing-e-coli-diarrhea-piglets', doc='Protecting Piglets from E coli PostWeaning Diarrhea.docx', cat='Swine', product='lamissureplus'),
]
CATS = ['Poultry', 'Swine', 'Aquaculture', 'One Health']

ICONS = '''    <symbol id="bl-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M12 7v5l3.5 2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></symbol>
    <symbol id="bl-list" viewBox="0 0 24 24"><path d="M9 6h11M9 12h11M9 18h11" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="4.5" cy="6" r="1.4" fill="currentColor"/><circle cx="4.5" cy="12" r="1.4" fill="currentColor"/><circle cx="4.5" cy="18" r="1.4" fill="currentColor"/></symbol>
    <symbol id="bl-link" viewBox="0 0 24 24"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></symbol>
    <symbol id="bl-in" viewBox="0 0 24 24"><path d="M6.5 9.5v8M6.5 6.5v.01M10.5 17.5v-5a3 3 0 0 1 6 0v5M10.5 9.5v8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></symbol>
    <symbol id="bl-wa" viewBox="0 0 24 24"><path d="M4 20l1.2-4A8 8 0 1 1 8 18.8z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.6-2-1-1 .8a5 5 0 0 1-2.7-2.7l.8-1-1-2z" fill="currentColor"/></symbol>
    <symbol id="bl-x" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/></symbol>
    <symbol id="bl-book" viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></symbol>
    <symbol id="bl-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M16 16l4.5 4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></symbol>
'''

plain = lambda s: html.unescape(re.sub(r'<[^>]+>', '', s)).strip()


def slugify(s):
    return re.sub(r'[^a-z0-9]+', '-', plain(s).lower()).strip('-')[:60]


def load(p):
    blocks, media, _ = convert(SRC + p['doc'])
    title = blocks[0][1]
    assert blocks[0][0] == 'h', p['doc']
    blocks = blocks[1:]
    # internal note to the writer in the immunity draft, not article content
    blocks = [b for b in blocks if not (b[0] == 'p' and plain(b[1]).startswith('Note – Include'))]
    body = to_html(blocks, lambda k: 'assets/img/blog/one-health-framework-poultry.jpg')
    # figure + its "(Source : …)" line become one captioned figure
    body = re.sub(r'<figure><img src="([^"]+)" alt="" loading="lazy"></figure>\s*<p>(\(Source.*?)</p>',
                  r'<figure class="bfig"><img src="\1" alt="One Health Framework for Poultry Health" loading="lazy"><figcaption>\2</figcaption></figure>', body, flags=re.S)
    words = len(plain(body).split()) + len(plain(title).split())
    first_p = plain(re.search(r'<p>(.*?)</p>', body, re.S)[1])
    excerpt = first_p if len(first_p) <= 175 else first_p[:175].rsplit(' ', 1)[0].rstrip(',;:') + '…'
    badge = p.get('badge') or re.sub(r'<[^>]+>', '', PRODUCTS[p['product']]['name'])
    return dict(p, badge=badge, title=title, body=body, mins=max(1, math.ceil(words / 200)), excerpt=excerpt,
                file=f'blog-{p["slug"]}.html', img=f'assets/img/blog/{p["slug"]}.jpg', thumb=f'assets/img/blog/{p["slug"]}-sm.jpg')


def enrich(post):
    """ids + table of contents, references and FAQ blocks, product call-out."""
    body, toc = re.sub(r'ProKool\b', 'ProKooL', post['body']), []

    # References: collapsible list
    def refs(m):
        n = m.group(2).count('<li>')
        return (f'<details class="bref" id="references"><summary><span class="bref__ic"><svg><use href="#bl-book"/></svg></span>'
                f'<span><b>{m.group(1).strip()}</b><small>{n} sources</small></span><i aria-hidden="true"></i></summary>{m.group(2)}</details>')
    body = re.sub(r'<h2>((?:Key )?References?\s*)</h2>\s*(<ol.*?</ol>)', refs, body, flags=re.S)

    # FAQ: question/answer accordion
    def faq(m):
        items = re.findall(r'<h3>(.*?)</h3>\s*((?:<p>.*?</p>\s*)+)', m.group(1), re.S)
        qa = ''.join(f'<details class="bfaq__q"><summary>{q}<i aria-hidden="true"></i></summary><div>{a.strip()}</div></details>' for q, a in items)
        return f'<h2>FAQ</h2><div class="bfaq">{qa}</div>'
    body = re.sub(r'<h2>FAQ</h2>\s*((?:<h3>.*?</h3>\s*(?:<p>.*?</p>\s*)+)+)', faq, body, flags=re.S)

    # product call-out at the end of the section that introduces it
    if post.get('product'):
        P = PRODUCTS[post['product']]
        href, name, line = P['file'], P['name'], P['headline']
        img = P['hero'][0].replace('.png', '.webp') + '?v=2'
        m = re.search(r'<h2>[^<]*' + post['key'] + r'.*?</h2>', body, re.I) if post.get('key') else None
        if m:  # end of the section that introduces the product
            nxt = body.find('<h2>', m.end())
        else:  # otherwise just before the conclusion / FAQ / references, or at the end
            nxt = min([i for i in (body.find('<h2>Conclusion'), body.find('<h2>FAQ'), body.find('<h2>References'), body.find('<h2>Key References'), body.find('<details class="bref"')) if i >= 0], default=-1)
        if True:
            nxt = len(body) if nxt < 0 else nxt
            card = (f'<a class="bprod" href="{href}"><span class="bprod__img"><img src="{img}" alt="{plain(name)} pack" loading="lazy"></span>'
                    f'<span class="bprod__txt"><small>Featured Solution</small><b>{name}</b><span>{line}</span>'
                    f'<em>View Product <svg class="ic ic--sm"><use href="#i-arrow"/></svg></em></span></a>')
            body = body[:nxt] + card + body[nxt:]

    # ids for every h2 + table of contents
    def h2(m):
        t = m.group(1)
        i = slugify(t) or f's{len(toc)}'
        toc.append((i, t, 2))
        return f'<h2 id="{i}">{t}</h2>'
    body = re.sub(r'<h2>(.*?)</h2>', h2, body)

    # numbered sub-sections ("1. …") also get ids and appear indented in the table of contents
    def h3(m):
        t = m.group(1)
        i = slugify(t)
        toc.append((i, t, 3))
        return f'<h3 id="{i}">{t}</h3>'
    body = re.sub(r'<h3>(\d+\..*?)</h3>', h3, body)
    order = {i: body.find(f'id="{i}"') for i, *_ in toc}
    toc.sort(key=lambda x: order[x[0]])
    if 'id="references"' in body:
        toc.append(('references', 'References', 2))
    return body, toc


def page(title, desc, css, js, body_cls, sprite, header, main, footer, preload):
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{title}</title>
  <meta name="description" content="{html.escape(desc)}">
  <meta name="theme-color" content="#0B3A33">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <link rel="preload" as="image" href="{preload}">
  <link rel="stylesheet" href="assets/css/style.css?v=61">
  <link rel="stylesheet" href="assets/css/blog.css?v=5">
  <script>document.documentElement.classList.add('js');</script>
</head>
<body class="{body_cls}">

{sprite}

<a class="skip" href="#main">Skip to content</a>
<div class="progress" id="progress" aria-hidden="true"></div>

{header}{main}
{footer}

<a class="totop" id="totop" href="#top" aria-label="Back to top"><svg class="totop__ring" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" pathLength="1"/></svg><svg class="ic ic--sm totop__ic"><use href="#i-arrow"/></svg></a>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script src="assets/js/chrome.js?v=9" defer></script>
<script src="assets/js/blog.js?v=1" defer></script>
</body>
</html>
'''


def card(p, cls='bcard'):
    t = plain(p['title'])
    return f'''<li class="{cls}" data-cat="{p['cat']}" data-q="{html.escape((t + ' ' + p['excerpt'] + ' ' + p['cat']).lower())}">
        <a class="{cls}__a" href="{p['file']}">
          <span class="{cls}__img"><img src="{p['thumb'] if cls == 'bcard' else p['img']}" alt="" loading="lazy"><span class="btag">{p['badge']}</span></span>
          <span class="{cls}__body">
            <span class="bmeta"><svg><use href="#bl-clock"/></svg>{p['mins']} min read</span>
            <b class="{cls}__t">{p['title']}</b>
            <span class="{cls}__x">{p['excerpt']}</span>
            <span class="bmore">Read Article <svg class="ic ic--sm"><use href="#i-arrow"/></svg></span>
          </span>
        </a>
      </li>'''


def main():
    idx = open('index.html', encoding='utf8').read()
    sprite, header0, footer = parts(idx)
    sprite = sprite.replace('  </defs>\n</svg>', ICONS + '  </defs>\n</svg>')
    cta = re.search(r'<section class="sec sec--tight" id="contact">.*?</section>', idx, re.S)[0].replace('id="contact"', 'id="help"')
    posts = [load(p) for p in POSTS]

    # ---------- listing ----------
    chrome.ACTIVE['blog.html'] = 'Knowledge Hub'
    header = mark_active(header0, 'blog.html')
    # 26.11.26: no featured article at the top; the Antimicrobial Resistance post goes to the end of the list
    grid = posts[1:] + posts[:1]
    counts = {c: sum(p['cat'] == c for p in posts) for c in CATS}
    chips = f'<button type="button" class="is-on" aria-pressed="true" data-cat="all">All <i>{len(posts)}</i></button>' + ''.join(
        f'<button type="button" aria-pressed="false" data-cat="{c}">{c} <i>{n}</i></button>' for c, n in counts.items() if n)
    listing = f'''<main id="main">

<!-- ============ BANNER ============ -->
<section class="bh" id="top" data-hero>
  <div class="bh__bg" aria-hidden="true"><span class="bh__orb bh__orb--a"></span><span class="bh__orb bh__orb--b"></span><span class="bh__grid"></span></div>
  <div class="wrap bh__in">
    <nav class="b-crumbs up" style="--d:1" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span><a href="scientific-publications.html">Knowledge Hub</a><span aria-hidden="true">/</span><span>Blog</span></nav>
    <h1 class="bh__h up" style="--d:2">Nutranovel <span>Blog</span></h1>
    <p class="bh__sub up" style="--d:3">Insights on phytogenics</p>
    <label class="bsearch up" style="--d:4"><svg aria-hidden="true"><use href="#bl-search"/></svg><span class="sr">Search articles</span><input id="bSearch" type="search" placeholder="Search articles…" autocomplete="off"></label>
  </div>
</section>

<!-- ============ ALL ARTICLES ============ -->
<section class="sec blist" id="articles">
  <div class="wrap">
    <header class="blist__head rv">
      <div><p class="kicker">Knowledge Hub</p><h2 class="h2">Latest <span class="tint">Articles</span></h2></div>
      <div class="bchips" role="group" aria-label="Filter by topic">{chips}</div>
    </header>
    <ul class="bgrid" id="bGrid">{''.join(card(p) for p in grid)}
    </ul>
    <p class="bempty" id="bEmpty" hidden>No articles match your search yet. Try “E. coli”, “heat stress” or “shrimp”.</p>
  </div>
</section>

{cta}

</main>
'''
    open('blog.html', 'w', encoding='utf8').write(page('Blog — Knowledge Hub — Nutranovel Additives', 'Insights on phytogenics from Nutranovel Additives.',
                                                       'blog', 'blog', 'bl-page', sprite, header, listing, footer, grid[0]['thumb']))
    print('built blog.html')

    # ---------- articles ----------
    for k, p in enumerate(posts):
        body, toc = enrich(p)
        chrome.ACTIVE[p['file']] = 'Knowledge Hub'
        header = mark_active(header0, p['file'])
        toc_li = ''.join(f'<li class="btoc__l{lv}"><a href="#{i}">{t}</a></li>' for i, t, lv in toc)
        related = sorted([q for q in posts if q is not p], key=lambda q: (q['cat'] != p['cat'], posts.index(q)))[:3]
        t = plain(p['title'])
        prev_p, next_p = posts[k - 1] if k else None, posts[k + 1] if k + 1 < len(posts) else None
        nav = ''
        if prev_p:
            nav += f'<a class="bnav__a" href="{prev_p["file"]}"><small><svg class="ic ic--sm"><use href="#i-arrow-l"/></svg> Previous</small><b>{prev_p["title"]}</b></a>'
        else:
            nav += '<span></span>'
        if next_p:
            nav += f'<a class="bnav__a bnav__a--n" href="{next_p["file"]}"><small>Next <svg class="ic ic--sm"><use href="#i-arrow"/></svg></small><b>{next_p["title"]}</b></a>'
        art = f'''<main id="main">

<!-- ============ ARTICLE BANNER ============ -->
<section class="bah" id="top" data-hero>
  <div class="bh__bg" aria-hidden="true"><span class="bh__orb bh__orb--a"></span><span class="bh__orb bh__orb--b"></span><span class="bh__grid"></span></div>
  <div class="wrap bah__in">
    <nav class="b-crumbs up" style="--d:1" aria-label="Breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span><a href="scientific-publications.html">Knowledge Hub</a><span aria-hidden="true">/</span><a href="blog.html">Blog</a></nav>
    <div class="bah__meta up" style="--d:2"><span class="btag btag--l">{p['badge']}</span><span class="bmeta bmeta--l"><svg><use href="#bl-clock"/></svg>{p['mins']} min read</span></div>
    <h1 class="bah__h up" style="--d:3">{p['title']}</h1>
  </div>
</section>
<div class="wrap bah__fig up" style="--d:4" data-hero><figure><img src="{p['img']}" alt="{html.escape(t)}"></figure></div>

<!-- ============ ARTICLE ============ -->
<section class="bart">
  <div class="wrap bart__grid">
    <aside class="btoc" aria-label="On this page">
      <div class="btoc__box">
        <p class="btoc__h"><svg><use href="#bl-list"/></svg>On this page</p>
        <ol class="btoc__list" id="bToc">{toc_li}</ol>
        <p class="btoc__h btoc__h--s">Share</p>
        <div class="bshare" data-title="{html.escape(t)}">
          <a data-share="linkedin" href="#" target="_blank" rel="noopener" aria-label="Share on LinkedIn"><svg><use href="#bl-in"/></svg></a>
          <a data-share="whatsapp" href="#" target="_blank" rel="noopener" aria-label="Share on WhatsApp"><svg><use href="#bl-wa"/></svg></a>
          <a data-share="x" href="#" target="_blank" rel="noopener" aria-label="Share on X"><svg><use href="#bl-x"/></svg></a>
          <button type="button" data-share="copy" aria-label="Copy link"><svg><use href="#bl-link"/></svg></button>
        </div>
      </div>
    </aside>
    <article class="bprose" id="bProse">
{body}
    </article>
  </div>
  <div class="wrap"><nav class="bnav" aria-label="More articles">{nav}</nav></div>
</section>

<!-- ============ RELATED ============ -->
<section class="sec blist blist--rel">
  <div class="wrap">
    <header class="blist__head rv">
      <div><p class="kicker">Keep Reading</p><h2 class="h2">Related <span class="tint">Articles</span></h2></div>
      <a class="btn btn--line" href="blog.html">View All <svg class="ic ic--sm"><use href="#i-arrow"/></svg></a>
    </header>
    <ul class="bgrid">{''.join(card(q) for q in related)}
    </ul>
  </div>
</section>

{cta}

</main>
'''
        open(p['file'], 'w', encoding='utf8').write(page(f'{t} — Blog — Nutranovel Additives', p['excerpt'], 'blog', 'blog', 'bl-page bl-post',
                                                         sprite, header, art, footer, p['img']))
        print('built', p['file'], p['mins'], 'min', len(toc), 'toc')


if __name__ == '__main__':
    main()
