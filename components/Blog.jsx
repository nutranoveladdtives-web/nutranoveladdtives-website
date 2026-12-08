import { preload } from 'react-dom';
import Shell from './Shell';
import ExpertCta from './ExpertCta';
import { sanity, img } from '../lib/sanity';
import { PortableText, toc, minutes } from './PortableText';
import JsonLd from './JsonLd';
import { postSchema } from '../lib/schema';
import { getProducts } from '../lib/products';

/* Blog listing + article pages. Articles are edited in Sanity (studio/schemas/post.js);
   the URL of each article is /blog-<slug>. */
const CATEGORIES = ['Poultry', 'Swine', 'Aquaculture', 'One Health'];
// species names in titles are set in italics, as in the original articles
const Title = ({ t }) => t.split(/(E\. coli)/).map((x, i) => (i % 2 ? <em key={i}>{x}</em> : x));

// product cards in articles point at a product document; older ones stored the product's web address
const FIELDS = `title, "slug": slug.current, _updatedAt, category, badge, excerpt, mainImage, publishedAt, mins,
  body[]{ ..., _type == "productCard" => { "product": coalesce(productRef->slug.current, product) } }`;
export async function getPosts() {
  const list = await sanity(`*[_type == "post" && defined(slug.current)] | order(publishedAt desc, order asc) { ${FIELDS} }`);
  return list.map(p => ({
    ...p,
    route: `blog-${p.slug}`,
    cat: p.category,
    titlePlain: p.title,
    mins: p.mins || minutes(p.body),
    img: img(p.mainImage, { w: 1600 }),
    thumb: img(p.mainImage, { w: 720, h: 450 }),
  }));
}
export async function getPost(route) {
  const posts = await getPosts();
  const k = posts.findIndex(q => q.route === route);
  return { posts, k, p: posts[k] };
}

export async function blogMeta(route) {
  const { p } = await getPost(route);
  if (!p) return {};
  return { title: `${p.titlePlain} — Blog — Nutranovel Additives`, description: p.excerpt, path: `/${route}`, image: img(p.mainImage, { w: 1200, h: 630 }) };
}

function Crumbs({ children }) {
  return (
    <nav className="b-crumbs up" style={{ '--d': '1' }} aria-label="Breadcrumb">
      <a href="/">Home</a>
      <span aria-hidden="true">/</span>
      <a href="/scientific-publications">Knowledge Hub</a>
      <span aria-hidden="true">/</span>
      {children}
    </nav>
  );
}

function BannerBg() {
  return (
    <div className="bh__bg" aria-hidden="true">
      <span className="bh__orb bh__orb--a" />
      <span className="bh__orb bh__orb--b" />
      <span className="bh__grid" />
    </div>
  );
}

export function BlogCard({ p }) {
  return (
    <li className="bcard" data-cat={p.cat} data-q={`${p.titlePlain} ${p.excerpt} ${p.cat}`.toLowerCase()}>
      <a className="bcard__a" href={`/${p.route}`}>
        <span className="bcard__img">
          <img src={p.thumb} alt="" loading="lazy" />
          {p.badge && <span className="btag">{p.badge}</span>}
        </span>
        <span className="bcard__body">
          <span className="bmeta">
            <svg><use href="#bl-clock" /></svg>
            {`${p.mins} min read`}
          </span>
          <b className="bcard__t"><Title t={p.title} /></b>
          <span className="bcard__x">{p.excerpt}</span>
          <span className="bmore">
            Read Article{' '}
            <svg className="ic ic--sm"><use href="#i-arrow" /></svg>
          </span>
        </span>
      </a>
    </li>
  );
}

export async function BlogListPage() {
  // newest first (the order of "Published on" dates in Sanity)
  const posts = await getPosts();
  const grid = posts;
  const counts = CATEGORIES.map(c => [c, posts.filter(p => p.cat === c).length]).filter(([, n]) => n);
  if (grid[0]) preload(grid[0].thumb, { as: 'image' });
  return (
    <Shell pageClass="bl-page" active="Knowledge Hub" toast scripts={['chrome', 'blog', 'news']}>
      <main id="main">
        <section className="bh" id="top" data-hero>
          <BannerBg />
          <div className="wrap bh__in">
            <Crumbs><span>Blog</span></Crumbs>
            <h1 className="bh__h up" style={{ '--d': '2' }}>
              Nutranovel <span>Blog</span>
            </h1>
            <p className="bh__sub up" style={{ '--d': '3' }}>Insights on phytogenics</p>
            <label className="bsearch up" style={{ '--d': '4' }}>
              <svg aria-hidden="true"><use href="#bl-search" /></svg>
              <span className="sr">Search articles</span>
              <input id="bSearch" type="search" placeholder="Search articles…" autoComplete="off" />
            </label>
          </div>
        </section>
        <section className="sec blist" id="articles">
          <div className="wrap">
            <header className="blist__head rv">
              <div>
                <p className="kicker">Knowledge Hub</p>
                <h2 className="h2">Latest <span className="tint">Articles</span></h2>
              </div>
              <div className="bchips" role="group" aria-label="Filter by topic">
                <button type="button" className="is-on" aria-pressed="true" data-cat="all">All <i>{posts.length}</i></button>
                {counts.map(([c, n]) => (
                  <button type="button" aria-pressed="false" data-cat={c} key={c}>{`${c} `}<i>{n}</i></button>
                ))}
              </div>
            </header>
            <ul className="bgrid" id="bGrid">
              {grid.map(p => <BlogCard p={p} key={p.route} />)}
            </ul>
            <p className="bempty" id="bEmpty" hidden>No articles match your search yet. Try “E. coli”, “heat stress” or “shrimp”.</p>
          </div>
        </section>
        <ExpertCta id="help" />
      </main>
    </Shell>
  );
}

export async function BlogPostPage({ route }) {
  const { posts, k, p } = await getPost(route);
  const contents = toc(p.body);
  const prev = posts[k - 1], next = posts[k + 1];
  const related = posts.filter(q => q !== p)
    .sort((a, b) => (a.cat !== p.cat) - (b.cat !== p.cat) || posts.indexOf(a) - posts.indexOf(b)).slice(0, 3);
  preload(p.img, { as: 'image' });
  // schema images: the article photo, then the pack shots of products featured in the article
  const products = await getProducts();
  const packs = (p.body || []).filter(b => b._type === 'productCard')
    .map(b => products.find(x => x.route === String(b.product || '').replace(/^\/|\/$/g, '').split('/').pop())?.hero.at(-1));
  return (
    <>
    <JsonLd data={postSchema(p, [p.img, ...new Set(packs)])} />
    <Shell pageClass="bl-page bl-post" active="Knowledge Hub" toast scripts={['chrome', 'blog', 'news']}>
      <main id="main">
        <section className="bah" id="top" data-hero>
          <BannerBg />
          <div className="wrap bah__in">
            <Crumbs><a href="/blog">Blog</a></Crumbs>
            <div className="bah__meta up" style={{ '--d': '2' }}>
              {p.badge && <span className="btag btag--l">{p.badge}</span>}
              <span className="bmeta bmeta--l">
                <svg><use href="#bl-clock" /></svg>
                {`${p.mins} min read`}
              </span>
            </div>
            <h1 className="bah__h up" style={{ '--d': '3' }}><Title t={p.title} /></h1>
          </div>
        </section>
        <div className="wrap bah__fig up" style={{ '--d': '4' }} data-hero>
          <figure><img src={p.img} alt={p.titlePlain} /></figure>
        </div>
        <section className="bart">
          <div className="wrap bart__grid">
            <aside className="btoc" aria-label="On this page">
              <div className="btoc__box">
                <p className="btoc__h">
                  <svg><use href="#bl-list" /></svg>
                  On this page
                </p>
                <ol className="btoc__list" id="bToc">
                  {contents.map(t => <li className={`btoc__l${t.level}`} key={t.id}><a href={`#${t.id}`}>{t.text}</a></li>)}
                </ol>
                <p className="btoc__h btoc__h--s">Share</p>
                <div className="bshare" data-title={p.titlePlain}>
                  <a data-share="linkedin" href="#" target="_blank" rel="noopener" aria-label="Share on LinkedIn"><svg><use href="#bl-in" /></svg></a>
                  <a data-share="whatsapp" href="#" target="_blank" rel="noopener" aria-label="Share on WhatsApp"><svg><use href="#bl-wa" /></svg></a>
                  <a data-share="x" href="#" target="_blank" rel="noopener" aria-label="Share on X"><svg><use href="#bl-x" /></svg></a>
                  <button type="button" data-share="copy" aria-label="Copy link"><svg><use href="#bl-link" /></svg></button>
                </div>
              </div>
            </aside>
            <article className="bprose" id="bProse"><PortableText value={p.body} /></article>
          </div>
          <div className="wrap">
            <nav className="bnav" aria-label="More articles">
              {prev ? (
                <a className="bnav__a" href={`/${prev.route}`}>
                  <small><svg className="ic ic--sm"><use href="#i-arrow-l" /></svg> Previous</small>
                  <b><Title t={prev.title} /></b>
                </a>
              ) : <span />}
              {next && (
                <a className="bnav__a bnav__a--n" href={`/${next.route}`}>
                  <small>Next <svg className="ic ic--sm"><use href="#i-arrow" /></svg></small>
                  <b><Title t={next.title} /></b>
                </a>
              )}
            </nav>
          </div>
        </section>
        <section className="sec blist blist--rel">
          <div className="wrap">
            <header className="blist__head rv">
              <div>
                <p className="kicker">Keep Reading</p>
                <h2 className="h2">Related <span className="tint">Articles</span></h2>
              </div>
              <a className="btn btn--line" href="/blog">
                View All{' '}
                <svg className="ic ic--sm"><use href="#i-arrow" /></svg>
              </a>
            </header>
            <ul className="bgrid">
              {related.map(q => <BlogCard p={q} key={q.route} />)}
            </ul>
          </div>
        </section>
        <ExpertCta id="help" />
      </main>
    </Shell>
    </>
  );
}
