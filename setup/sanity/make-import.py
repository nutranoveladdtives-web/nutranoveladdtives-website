"""One-off: converts content/blog.json + the About Us page into a Sanity import file (setup/sanity/import.ndjson).
Run from the repo root:  python3 setup/sanity/make-import.py  then  (cd studio && npx sanity dataset import ../setup/sanity/import.ndjson production --replace)"""
import json, re, os, uuid, html
from html.parser import HTMLParser

ROOT = os.getcwd()
PUB = os.path.join(ROOT, 'public')
key = lambda: uuid.uuid4().hex[:12]

def asset(src, alt=None):
    path = os.path.join(PUB, src.split('?')[0].lstrip('/'))
    assert os.path.exists(path), path
    a = {'_type': 'image', '_sanityAsset': f'image@file://{path}'}
    if alt is not None: a['alt'] = alt
    return a

MARKS = {'em': 'em', 'i': 'em', 'strong': 'strong', 'b': 'strong', 'sup': 'sup', 'sub': 'sub'}

class Node:
    def __init__(s, tag, attrs, parent=None): s.tag, s.attrs, s.kids, s.parent = tag, dict(attrs), [], parent
VOID = {'br', 'img', 'use', 'input', 'hr'}
class Tree(HTMLParser):
    def __init__(s):
        super().__init__(convert_charrefs=True); s.root = Node('root', []); s.cur = s.root
    def handle_starttag(s, t, a):
        n = Node(t, a, s.cur); s.cur.kids.append(n)
        if t not in VOID: s.cur = n
    def handle_endtag(s, t):
        n = s.cur
        while n is not s.root and n.tag != t: n = n.parent
        if n is not s.root: s.cur = n.parent
    def handle_data(s, d): s.cur.kids.append(d)
def parse(h): t = Tree(); t.feed(h); return t.root

def spans(node, marks=(), defs=None):
    """inline children -> list of (text, marks)"""
    out = []
    for k in node.kids:
        if isinstance(k, str): out.append((k, marks)); continue
        if k.tag == 'br': out.append(('\n', marks)); continue
        if k.tag in ('svg', 'use', 'img'): continue
        m = marks
        if k.tag in MARKS: m = marks + (MARKS[k.tag],)
        elif k.tag == 'a':
            lk = key(); defs.append({'_key': lk, '_type': 'link', 'href': k.attrs.get('href', '')}); m = marks + (lk,)
        out += spans(k, m, defs)
    return out

def block(node, style='normal', listItem=None, level=None):
    defs = []; sp = spans(node, (), defs)
    # tidy: drop leading/trailing newlines & spaces, collapse whitespace runs
    sp = [(re.sub(r'[ \t\r\f\v]+', ' ', t), m) for t, m in sp]
    while sp and not sp[0][0].strip(): sp.pop(0)
    while sp and not sp[-1][0].strip(): sp.pop()
    if sp: sp[0] = (sp[0][0].lstrip(), sp[0][1]); sp[-1] = (sp[-1][0].rstrip(), sp[-1][1])
    merged = []
    for t, m in sp:
        if merged and merged[-1][1] == m: merged[-1] = (merged[-1][0] + t, m)
        else: merged.append((t, m))
    if not merged: return None
    b = {'_type': 'block', '_key': key(), 'style': style, 'markDefs': defs,
         'children': [{'_type': 'span', '_key': key(), 'text': t, 'marks': list(m)} for t, m in merged]}
    if listItem: b['listItem'] = listItem; b['level'] = level
    return b

def lists(node, kind, level=1):
    out = []
    for li in node.kids:
        if isinstance(li, str) or li.tag != 'li': continue
        sub = [k for k in li.kids if not isinstance(k, str) and k.tag in ('ul', 'ol')]
        for s in sub: li.kids.remove(s)
        b = block(li, listItem=kind, level=level)
        if b: out.append(b)
        for s in sub: out += lists(s, 'bullet' if s.tag == 'ul' else 'number', level + 1)
    return out

def find(node, tag, cls=None):
    for k in node.kids:
        if isinstance(k, str): continue
        if k.tag == tag and (cls is None or cls in k.attrs.get('class', '').split()): return k
        r = find(k, tag, cls)
        if r: return r

def convert(h):
    out = []
    for n in parse(h).kids:
        if isinstance(n, str):
            assert not n.strip(), repr(n[:80]); continue
        t, cls = n.tag, n.attrs.get('class', '')
        if t in ('p', 'h2', 'h3', 'h4'):
            # sub-headings that were left out of the "On this page" list (no id) become Heading 4
            style = 'normal' if t == 'p' else ('h4' if t == 'h3' and 'id' not in n.attrs else t)
            b = block(n, style)
            if b: out.append(b)
        elif t in ('ul', 'ol'): out += lists(n, 'bullet' if t == 'ul' else 'number')
        elif t == 'figure':
            im = find(n, 'img'); cap = find(n, 'figcaption')
            a = asset(im.attrs['src'], im.attrs.get('alt', '')); a['_key'] = key()
            if cap: a['caption'] = ''.join(t for t, _ in spans(cap, (), [])).strip()
            out.append(a)
        elif t == 'a' and 'bprod' in cls:
            out.append({'_type': 'productCard', '_key': key(), 'product': n.attrs['href'].strip('/')})
        elif t == 'details' and 'bref' in cls:
            title = find(find(n, 'summary'), 'b'); ol = find(n, 'ol')
            items = [block(li) for li in ol.kids if not isinstance(li, str)]
            out.append({'_type': 'references', '_key': key(), 'title': ''.join(title.kids).strip(), 'items': [i for i in items if i]})
        elif t == 'div' and 'bfaq' in cls:
            items = []
            for d in n.kids:
                if isinstance(d, str) or d.tag != 'details': continue
                q = find(d, 'summary'); a = find(d, 'div')
                ans = [block(p) for p in a.kids if not isinstance(p, str) and p.tag == 'p']
                items.append({'_type': 'qa', '_key': key(), 'question': ''.join(x for x in q.kids if isinstance(x, str)).strip(),
                              'answer': [x for x in ans if x]})
            out.append({'_type': 'faq', '_key': key(), 'items': items})
        elif t == 'img':
            a = asset(n.attrs['src'], n.attrs.get('alt', '')); a['_key'] = key(); out.append(a)
        else:
            raise SystemExit(f'unhandled <{t} class="{cls}">')
    return out

DATES = {  # spread over the past months, newest first = current list order (the AMR post stays last via its date)
}
docs = []
data = json.load(open('content/blog.json'))
posts = data['posts']
order = posts[1:] + posts[:1]  # the list shows the AMR post last
for i, p in enumerate(order):
    slug = p['route'][len('blog-'):]
    docs.append({
        '_id': f'post-{slug}', '_type': 'post', 'title': html.unescape(re.sub('<[^>]+>', '', p['title'])),
        'slug': {'_type': 'slug', 'current': slug}, 'category': p['cat'], 'badge': html.unescape(p['badge']),
        'publishedAt': f'2026-11-{25 - i:02d}', 'order': i, 'mins': p['mins'],
        'mainImage': asset(p['img']), 'excerpt': html.unescape(p['excerpt']), 'body': convert(p['body']),
    })

# About Us: copy the words straight out of the current page
import subprocess
src = subprocess.run(['git', 'show', '8a508d5:app/about-us/page.jsx'], capture_output=True, text=True, check=True).stdout  # the page before it moved to Sanity
def ptext(cls_or_marker):
    m = re.search(cls_or_marker + r'[^>]*>\s*(.*?)\s*</p>', src, re.S); assert m, cls_or_marker
    return html.unescape(re.sub(r'\s+', ' ', m.group(1)).strip())
paras = [html.unescape(re.sub(r'\s+', ' ', x).strip()) for x in re.findall(r'<p(?: className="[^"]*")?>\s*([^<{][^<]*?)\s*</p>', src)]
def para_after(anchor, n=0):
    i = src.index(anchor); seg = src[i:]
    ps = [x for x in re.findall(r'<p(?: className="([^"]*)")?>\s*([^<{][^<]*?)\s*</p>', seg) if 'kicker' not in x[0]]
    return html.unescape(re.sub(r'\s+', ' ', ps[n][1]).strip())
meta_desc = re.search(r'"description": "([^"]+)"', src).group(1)
board = [
    ('Dr. Amit Kini', 'CEO', '/assets/img/team/amit-kini.jpg'),
    ('S. D. Gaonkar', 'Director of Finance', '/assets/img/team/sd-gaonkar.jpg'),
    ('S. S. More', 'Director of Quality Control', '/assets/img/team/ss-more.jpg'),
    ('S. D. More', 'Director of Operations', '/assets/img/team/sd-more.jpg'),
]
about = {
    '_id': 'aboutPage', '_type': 'aboutPage',
    'heroHeading': 'Innovation Rooted in Nature.', 'heroAccent': 'Driven by Science.',
    'heroImage': asset('/assets/img/vision-leaf.jpg', ''),
    'established': '2018', 'factories': 'Bhiwandi & Ambernath', 'office': 'Thane',
    'overviewHeading': 'Innovation Rooted in Nature.', 'overviewAccent': 'Driven by Science.',
    'overviewLead': para_after('id="overview"', 0), 'overviewBody': para_after('id="overview"', 1),
    'disciplines': ['Agriculturists', 'Veterinarians', 'Chemists', 'Food Scientists'],
    'overviewImageA': asset('/assets/img/rd-lab2.jpg', 'Plant samples growing in laboratory flasks'),
    'overviewImageB': asset('/assets/img/intro-herbs.jpg', 'Dried botanical herbs and flowers'),
    'valueHeading': 'Science That Delivers', 'valueAccent': 'Practical Value',
    'valueIntro': para_after('id="value"', 0),
    'valuePoints': ['Respond to market needs.', 'Support animal nutrition objectives.', 'Improve operational efficiency', 'Contribute to better commercial outcomes.'],
    'valueQuote': para_after('className="val__txt"', 0), 'valueBody': para_after('className="val__txt"', 1),
    'valueImage': asset('/assets/img/rd-lab.jpg', 'Nutranovel laboratory equipment'),
    'partnershipsHeading': 'Building Partnerships', 'partnershipsAccent': 'Across Markets',
    'partnershipsBody': para_after('id="partnerships"', 0),
    'partnershipsImage': asset('/assets/img/dn/port-team.jpg', ''),
    'phytogenicsHeading': 'Why', 'phytogenicsAccent': 'Phytogenics?',
    'phytogenicsBody1': para_after('id="phytogenics"', 0), 'phytogenicsBody2': para_after('id="phytogenics"', 1),
    'phytogenicsImage': asset('/assets/img/ins-herbs.jpg', 'Medicinal herbs and roots drying'),
    'commitmentHeading': 'Our', 'commitmentAccent': 'Commitment',
    'commitmentLead': para_after('id="commitment"', 0), 'commitmentBody': para_after('id="commitment"', 1),
    'commitmentImage': asset('/assets/img/pasture.jpg', ''),
    'board': [{'_type': 'director', '_key': key(), 'name': n, 'role': r, 'photo': asset(ph)} for n, r, ph in board],
    'seoDescription': meta_desc,
}
docs.append(about)
out = os.path.join(ROOT, 'setup/sanity/import.ndjson')
with open(out, 'w') as f:
    for d in docs: f.write(json.dumps(d, ensure_ascii=False) + '\n')
print(len(docs), 'documents ->', out)
for k in ['overviewLead', 'overviewBody', 'valueIntro', 'valueQuote', 'valueBody', 'partnershipsBody', 'phytogenicsBody1', 'phytogenicsBody2', 'commitmentLead', 'commitmentBody']:
    print(k, '|', about[k][:70])
