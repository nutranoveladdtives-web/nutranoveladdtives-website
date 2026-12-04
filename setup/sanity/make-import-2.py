"""One-off: moves products, scientific publications, posters, distribution countries and contact details into Sanity.
Reads the site as it was before the move (git commit 53da032) and writes setup/sanity/import-2.ndjson.
Run from the repo root:  python3 setup/sanity/make-import-2.py
then  (cd studio && npx sanity dataset import ../setup/sanity/import-2.ndjson --dataset production --replace)"""
import json, re, os, subprocess, html, uuid

ROOT = os.getcwd()
PUB = os.path.join(ROOT, 'public')
BEFORE = '53da032'
key = lambda: uuid.uuid4().hex[:12]
old = lambda path: subprocess.run(['git', 'show', f'{BEFORE}:{path}'], capture_output=True, text=True, check=True).stdout

def upload(kind, src):
    path = os.path.join(PUB, src.split('?')[0].lstrip('/'))
    assert os.path.exists(path), path
    return {'_type': kind, '_sanityAsset': f'{kind}@file://{path}'}

def image(src, alt=None):
    a = upload('image', src)
    if alt is not None: a['alt'] = alt
    return a

# ---- tiny HTML -> Portable Text (paragraphs, bullet lists, i/em/strong/sup/sub) ----
MARK = {'i': 'em', 'em': 'em', 'strong': 'strong', 'b': 'strong', 'sup': 'sup', 'sub': 'sub'}
def inline(h):
    """'<i>a</i> b' -> spans"""
    out, marks = [], []
    for tok in re.split(r'(<[^>]+>)', h):
        if not tok: continue
        m = re.match(r'<(/?)(\w+)[^>]*>', tok)
        if m:
            t = MARK.get(m[2])
            if t: (marks.remove(t) if m[1] and t in marks else (None if m[1] else marks.append(t)))
            continue
        out.append({'_type': 'span', '_key': key(), 'text': html.unescape(tok), 'marks': list(marks)})
    # merge neighbours with the same marks
    merged = []
    for s in out:
        if merged and merged[-1]['marks'] == s['marks']: merged[-1]['text'] += s['text']
        else: merged.append(s)
    return merged or [{'_type': 'span', '_key': key(), 'text': '', 'marks': []}]

def block(h, listItem=None):
    b = {'_type': 'block', '_key': key(), 'style': 'normal', 'markDefs': [], 'children': inline(h.strip())}
    if listItem: b['listItem'] = listItem; b['level'] = 1
    return b

def blocks(h):
    out = []
    for m in re.finditer(r'<p>(.*?)</p>|<ul>(.*?)</ul>', h, re.S):
        if m[1] is not None: out.append(block(m[1]))
        else: out += [block(li, 'bullet') for li in re.findall(r'<li>(.*?)</li>', m[2], re.S)]
    assert out, h
    return out

docs = []

# ---- contact details ----
docs.append({'_id': 'siteSettings', '_type': 'siteSettings', 'phone': '+91 98926 27362', 'salesEmail': 'sales@nutranovel.com',
             'hrEmail': 'hr@nutranovel.com', 'address': 'Babosa Industrial Park, A-8, Building A, B, C, Bhiwandi, Maharashtra 421302, India',
             'linkedin': 'https://www.linkedin.com/company/70073176'})

# ---- products ----
pj = json.loads(old('content/products.json'))
sol = old('app/solutions/page.jsx')
sd = json.loads(json.loads('"' + re.search(r'id="solData" dangerouslySetInnerHTML=\{\{ __html: "((?:[^"\\]|\\.)*)" \}\}', sol)[1] + '"'))
SCHEME = {'prokool': 'teal', 'lamissure': 'pink', 'lamissure-plus': 'violet', 'immunance': 'amber', 'metasync': 'blue', 'nutra1': 'cyan', 'nutra8': 'green', 'pathoblock': 'sky'}
BROCHURE = {r: f'/assets/docs/brochures/{r}-brochure.pdf' for r in SCHEME}
BROCHURE['metasync'] = '/assets/docs/metasync-brochure.pdf'
for n, route in enumerate(pj['order'], 1):
    p = pj['products'][route]; c = sd['products'][p['key']]
    assert c['page'] == f'/{route}'
    display = html.unescape(re.sub(r'<[^>]+>', '', p['name']))
    d = {
        '_id': f'product-{route}', '_type': 'product',
        'name': c['name'], 'mark': c['mark'], 'slug': {'_type': 'slug', 'current': route}, 'order': n,
        'tag': html.unescape(c['tag']), 'colour': SCHEME[route], 'summary': c['sub'], 'description': c['desc'], 'highlights': c['ticks'],
        'species': c['species'],
        'headline': html.unescape(p['headline']), 'lead': html.unescape(p['lead']), 'pageSpecies': p['species'],
        'composition': [block(p['composition'])], 'indication': html.unescape(p['indication']), 'moa': html.unescape(p['moa']),
        'packaging': html.unescape(p['packaging']), 'seoDescription': p['description'],
        'benefits': [{'_type': 'benefit', '_key': key(), 'title': html.unescape(b['title']), 'chip': html.unescape(b['chip']),
                      'icon': p['benefitIcons'][i], 'body': blocks(b['html'])} for i, b in enumerate(p['benefits'])],
        'packImages': [{'_type': 'pack', '_key': key(), 'image': image(src), 'shape': cls.replace('pk--', '')} for cls, src in c['imgs']],
        'cutouts': [dict(image(h.split('?')[0].replace('.webp', '.png')), _key=key()) for h in p['hero']],
        'brochure': upload('file', BROCHURE[route]),
    }
    if display != c['name'] + c['mark']: d['pageName'] = display
    assert p['title'] == f'{display} — Solutions — Nutranovel Additives', p['title']
    docs.append(d)

# ---- scientific publications ----
pub = old('app/scientific-publications/page.jsx')
seen_year = {}
for a in re.findall(r'<article className="spc[^"]*" data-year="(\d+)">(.*?)</article>', pub, re.S):
    year, body = int(a[0]), a[1]
    src, alt = re.search(r'<img src="([^"]+)" alt="([^"]*)"', body).groups()
    journal = re.search(r'<p className="spc__j">.*?</svg>\s*(.*?)\s*</p>', body, re.S)[1]
    t = re.search(r'<h2 className="spc__t">\s*<button type="button" data-lead="([^"]+)" data-file="([^"]+)">', body)
    title, file = html.unescape(t[1]), t[2]
    authors = re.search(r'<p className="spc__a">.*?</svg>\s*(.*?)\s*</p>', body, re.S)[1]
    kws = [k.strip() for k in re.findall(r'>\s*#([^<]+?)\s*</button>', body)]
    name = os.path.basename(file)[:-4]
    seen_year[year] = seen_year.get(year, 0) + 1
    docs.append({'_id': f'publication-{name}', '_type': 'publication', 'title': title, 'journal': html.unescape(journal), 'year': year,
                 'authors': html.unescape(authors), 'keywords': kws, 'image': image(src, html.unescape(alt)), 'pdf': upload('file', file),
                 'fileName': {'_type': 'slug', 'current': name}, 'order': seen_year[year]})

# ---- posters ----
pst = old('app/posters/page.jsx')
jsx = lambda s: html.unescape(json.loads(s[1:-1]) if s.startswith('{"') else s.strip('"'))
for n, body in enumerate(re.findall(r'<article className="psi rv">(.*?)</article>', pst, re.S), 1):
    cover = re.search(r'<figure className="psi__cover">\s*<img src="([^"]+)" alt="([^"]*)"', body)
    ad = re.search(r'data-zoom="[^"]+"[^>]*>\s*<img src="([^"]+)" alt=(\{"[^}]*"\}|"[^"]*")', body)
    year = int(''.join(re.search(r'<span className="psi__yr"[^>]*>\s*<b>(\d+)</b>\s*<b>(\d+)</b>', body).groups()))
    issn = re.search(r'<p className="psi__kick">.*?</svg>\s*(.*?)\s*</p>', body, re.S)
    t = re.search(r'<h2 className="psi__t">\s*<button type="button" data-lead=(\{"[^}]*"\}|"[^"]*") data-file="([^"]+)">\s*(.*?)\s*</button>', body, re.S)
    summary = re.search(r'<p className="psi__x">\s*(.*?)\s*</p>', body, re.S)[1]
    pages = [x.strip() for x in re.findall(r'<p className="psi__pg">.*?</svg>\s*(.*?)\s*</p>', body, re.S)]
    prod = re.search(r'<a className="btn btn--line" href="/([a-z0-9-]+)">', body)[1]
    name = os.path.basename(t[2])[:-4]
    d = {'_id': f'poster-{name}', '_type': 'poster', 'magazine': html.unescape(t[3]), 'year': year, 'summary': html.unescape(summary),
         'pages': pages, 'request': jsx(t[1]), 'advert': image(ad[1], jsx(ad[2])), 'product': {'_type': 'reference', '_ref': f'product-{prod}'},
         'pdf': upload('file', t[2]), 'fileName': {'_type': 'slug', 'current': name}, 'order': n}
    if issn: d['issn'] = issn[1]
    if cover: d['cover'] = image(cover[1], html.unescape(cover[2]))
    docs.append(d)

# ---- distribution countries ----
dn = old('app/distribution-network/page.jsx')
codes = dict((n, c) for c, n in re.findall(r'<b>([A-Z]{2})</b>\s*<span>([^<]+)</span>', dn))
for n, m in enumerate(re.finditer(r'<g className="gmap__pin" style=\{\{ "--i": "\d" \}\} transform="translate\(([\d.]+) ([\d.]+)\)" data-country="([^"]+)">\s*'
                                  r'.*?<g className="gmap__tag" transform="translate\((-?[\d.]+) (-?[\d.]+)\)">.*?<rect x="[^"]+" y="-10" width="(\d+)"', dn, re.S), 1):
    x, y, name, tx, ty, w = float(m[1]), float(m[2]), m[3], float(m[4]), float(m[5]), int(m[6])
    assert w == int(len(name) * 6.5 + 17), (name, w)
    if ty == 24: pos, nudge = 'below', tx
    elif ty == 4: pos, nudge = ('right', tx - (w / 2 + 6)) if tx > 0 else ('left', tx + (w / 2 + 6))
    else: pos, nudge = 'above', tx
    d = {'_id': f'country-{name.lower()}', '_type': 'distributionCountry', 'country': name, 'code': codes[name], 'order': n,
         'labelPosition': pos, 'pinX': x, 'pinY': y}
    if nudge: d['labelNudge'] = nudge
    docs.append(d)

out = os.path.join(ROOT, 'setup/sanity/import-2.ndjson')
with open(out, 'w') as f:
    for d in docs: f.write(json.dumps(d, ensure_ascii=False) + '\n')
from collections import Counter
print(Counter(d['_type'] for d in docs), '->', out)
