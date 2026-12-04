import { img } from '../lib/sanity';
import data from '../content/products.json';

/* Renders Sanity rich text (blog articles) to the same HTML the original articles used, so blog.css still applies. */
// same anchors as the original articles: lowercase, every other character run becomes '-', at most 60 characters
export const slugify = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
export const plain = b => (b.children || []).map(c => c.text).join('');

function Spans({ block }) {
  const defs = Object.fromEntries((block.markDefs || []).map(d => [d._key, d]));
  return (block.children || []).map(c => {
    const lines = c.text.split('\n');
    let node = lines.flatMap((l, i) => (i ? [<br key={i} />, l] : [l]));
    for (const m of c.marks || []) {
      if (m === 'strong') node = <strong>{node}</strong>;
      else if (m === 'em') node = <em>{node}</em>;
      else if (m === 'sup') node = <sup>{node}</sup>;
      else if (m === 'sub') node = <sub>{node}</sub>;
      else if (defs[m]?._type === 'link') {
        const href = defs[m].href || '#';
        const ext = /^https?:/.test(href) && !href.includes('nutranovel.com');
        node = <a href={href} {...(ext ? { target: '_blank', rel: 'noopener' } : {})}>{node}</a>;
      }
    }
    return <span key={c._key} style={{ display: 'contents' }}>{node}</span>;
  });
}

function Block({ b }) {
  const s = b.style || 'normal';
  if (s === 'h2' || s === 'h3') {
    const H = s;
    return <H id={slugify(plain(b))}><Spans block={b} /></H>;
  }
  // Heading 4 looks like Heading 3 but is not listed in "On this page"
  if (s === 'h4') return <h3 id={slugify(plain(b))}><Spans block={b} /></h3>;
  if (s === 'blockquote') return <blockquote><Spans block={b} /></blockquote>;
  return <p><Spans block={b} /></p>;
}

/* group consecutive list items into <ul>/<ol>, nesting by level */
function group(blocks) {
  const out = [];
  let i = 0;
  const list = level => {
    const kind = blocks[i].listItem, items = [];
    while (i < blocks.length && blocks[i].listItem && blocks[i].level >= level) {
      if (blocks[i].level > level) { items[items.length - 1].sub.push(list(blocks[i].level)); continue; }
      if (blocks[i].listItem !== kind && items.length) break;
      items.push({ b: blocks[i], sub: [] }); i++;
    }
    return { _type: 'list', kind, items, _key: items[0].b._key + 'l' };
  };
  while (i < blocks.length) {
    if (blocks[i]._type === 'block' && blocks[i].listItem) out.push(list(blocks[i].level || 1));
    else out.push(blocks[i++]);
  }
  return out;
}

function List({ l }) {
  const L = l.kind === 'number' ? 'ol' : 'ul';
  return <L>{l.items.map(it => <li key={it.b._key}><Spans block={it.b} />{it.sub.map(s => <List l={s} key={s._key} />)}</li>)}</L>;
}

function ProductCard({ product }) {
  const p = data.products[product];
  if (!p) return null;
  return (
    <a className="bprod" href={`/${product}`}>
      <span className="bprod__img"><img src={p.hero[0]} alt={`${p.name.replace(/<[^>]+>/g, '')} pack`} loading="lazy" /></span>
      <span className="bprod__txt">
        <small>Featured Solution</small>
        <b dangerouslySetInnerHTML={{ __html: p.name }} />
        <span>{p.headline}</span>
        <em>View Product <svg className="ic ic--sm"><use href="#i-arrow" /></svg></em>
      </span>
    </a>
  );
}

export function PortableText({ value = [] }) {
  return group(value).map(n => {
    switch (n._type) {
      case 'list': return <List l={n} key={n._key} />;
      case 'block': return <Block b={n} key={n._key} />;
      case 'image': return (
        <figure className="bfig" key={n._key}>
          <img src={img(n, { w: 1400 })} alt={n.alt || ''} loading="lazy" />
          {n.caption && <figcaption>{n.caption}</figcaption>}
        </figure>
      );
      case 'productCard': return <ProductCard product={n.product} key={n._key} />;
      case 'references': return (
        <details className="bref" id="references" key={n._key}>
          <summary>
            <span className="bref__ic"><svg><use href="#bl-book" /></svg></span>
            <span><b>{n.title || 'Key References'}</b><small>{`${(n.items || []).length} sources`}</small></span>
            <i aria-hidden="true" />
          </summary>
          <ol>{(n.items || []).map(b => <li key={b._key}><Spans block={b} /></li>)}</ol>
        </details>
      );
      case 'faq': return (
        <div className="bfaq" key={n._key}>
          {(n.items || []).map(q => (
            <details className="bfaq__q" key={q._key}>
              <summary>{q.question}<i aria-hidden="true" /></summary>
              <div>{(q.answer || []).map(b => <Block b={b} key={b._key} />)}</div>
            </details>
          ))}
        </div>
      );
      default: return null;
    }
  });
}

/* "On this page" list: every Heading 2 / Heading 3 */
export const toc = body => (body || []).flatMap(b => {
  if (b._type === 'block' && ['h2', 'h3'].includes(b.style)) return [{ id: slugify(plain(b)), text: plain(b), level: +b.style[1] }];
  if (b._type === 'references') return [{ id: 'references', text: 'References', level: 2 }];
  return [];
});

/* reading time at ~200 words a minute, rounded up */
export function minutes(body) {
  const words = (body || []).flatMap(b => [b, ...(b.items || []), ...((b.items || []).flatMap(q => q.answer || []))])
    .filter(b => b._type === 'block').map(plain).join(' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}
