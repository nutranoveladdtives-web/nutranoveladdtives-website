import { preload } from 'react-dom';
import Shell from './Shell';
import ExpertCta from './ExpertCta';
import LeadDialog from './LeadDialog';
import data from '../content/products.json';
import { getProduct, getProducts } from '../lib/products';
import JsonLd from './JsonLd';
import { productSchema } from '../lib/schema';

/* One template for every product page under Solutions (ProKooL, Lamissure …).
   Products are edited in Sanity (lib/products.js); content/products.json only holds the banner bubbles and species artwork. */
const html = s => ({ dangerouslySetInnerHTML: { __html: s } });

export async function productMeta(route) {
  const p = await getProduct(route);
  return p && { title: p.title, description: p.description, path: `/${route}` };
}

function Species({ list, iconsOnly = false }) {
  return list.map(s => (iconsOnly ? (
    <li key={s} title={s}>
      <span className="pk-sp__art" style={{ '--m': `url(/assets/img/species/${data.speciesArt[s] || 'hen'}.png)` }} />
      <span className="sr">{s}</span>
    </li>
  ) : (
    <li key={s}>
      <span className="pk-sp__art" style={{ '--m': `url(/assets/img/species/${data.speciesArt[s] || 'hen'}.png)` }} />
      {s}
    </li>
  )));
}

function Benefit({ b, i, side }) {
  if (!b) return null;
  return (
    <article className={`pkg__c pkg__c--${side} rv`} style={{ '--i': String(i) }}>
      <div className="pkg__gfx" aria-hidden="true">
        <span className="pkg__orbit"><i /></span>
        <span className="pkg__ico"><svg><use href={`#${b.icon}`} /></svg></span>
        <span className="pkg__n">{`0${i + 1}`}</span>
        <span className="pkg__chip"><i />{b.chip}</span>
      </div>
      <div className="pkg__body">
        <h3>{b.title}</h3>
        <div className="pkg__d" {...html(b.html)} />
      </div>
      <span className="pkg__link" aria-hidden="true"><i /></span>
    </article>
  );
}

export default async function ProductPage({ route }) {
  const [p, all] = await Promise.all([getProduct(route), getProducts()]);
  const name = p.display;
  const duo = p.hero.length === 2;
  const b = p.benefits;
  if (p.hero[0]) preload(p.hero[0], { as: 'image' });

  return (
    <>
    <JsonLd data={productSchema(p)} />
    <Shell pageClass="pk-page" style={p.theme || undefined} active="Solutions" toast scripts={['chrome', 'product', 'lead', 'news']}
      afterToTop={<LeadDialog />}>
      <main id="main">
        {/* Banner */}
        <section className="pkh" id="top" data-hero>
          <div className="pkh__bg" aria-hidden="true">
            <span className="pkh__aurora pkh__aurora--a" />
            <span className="pkh__aurora pkh__aurora--b" />
            <span className="pkh__grid" />
            <span className="pkh__bubbles">
              {data.bubbles.map((u, k) => <i key={k} style={{ '--x': u.x, '--s': u.s, '--d': u.d, '--t': u.t }} />)}
            </span>
          </div>
          <div className="wrap pkh__in">
            <div className="pkh__copy">
              <nav className="pk-crumbs up" style={{ '--d': '1' }} aria-label="Breadcrumb">
                <a href="/">Home</a>
                <span aria-hidden="true">/</span>
                <a href="/solutions">Solutions</a>
                <span aria-hidden="true">/</span>
                <span>{name}</span>
              </nav>
              <h1 className={`pkh__name${p.long ? ' pkh__name--long' : ''} up`} style={{ '--d': '2' }}>
                <span {...html(p.h1)} />
              </h1>
              <p className="pkh__head up" style={{ '--d': '3' }}>{p.headline}</p>
              <p className="pkh__lead up" style={{ '--d': '4' }}>{p.lead}</p>
              <ul className="pk-sp up" style={{ '--d': '5' }} aria-label="Target species">
                <Species list={p.pageSpecies} />
              </ul>
              <div className="pkh__ctas up" style={{ '--d': '6' }}>
                <a className="btn btn--leaf" href="#" data-lead={p.brochure}>
                  Download Brochure{' '}
                  <svg className="ic ic--sm"><use href="#i-down" /></svg>
                </a>
                {' '}
                <a className="btn btn--glass" href="#help">
                  Talk to Our Experts{' '}
                  <svg className="ic ic--sm"><use href="#i-chat" /></svg>
                </a>
              </div>
            </div>
            <div className="pkh__stage up" style={{ '--d': '3' }} id="pkStage">
              <span className="pkh__halo" aria-hidden="true" />
              {' '}
              <span className="pkh__ring" aria-hidden="true" />
              <span className="pkh__ring pkh__ring--2" aria-hidden="true" />
              <span className="pkh__ring pkh__ring--3" aria-hidden="true" />
              <div className={`pkh__bottle${duo ? ' is-duo' : ''}`} id="pkBottle">
                <img src={p.hero[0]} alt={`${name} pack`} />
                {duo && <img className="pkh__back" src={p.hero[1]} alt="" aria-hidden="true" />}
              </div>
              <span className="pkh__floor" aria-hidden="true" />
            </div>
          </div>
          <svg className="pkh__wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 70C180 30 360 30 540 62s360 50 540 18S1320 20 1440 44V120H0z" />
          </svg>
        </section>

        {/* Technical specifications */}
        <section className="sec pks" id="specs">
          <div className="wrap">
            <div className="pks__panel rv">
              <div className="pks__show" aria-hidden="true">
                <span className="pks__rings"><i /><i /><i /></span>
                <img className="pks__bottle" src={duo ? p.hero[1] : p.hero[0]} alt="" loading="lazy" />
              </div>
              <div className="pks__sheet">
                <header className="pks__head">
                  <p className="kicker">{name}</p>
                  <h2 className="h2">Technical <span className="tint">Specifications</span></h2>
                </header>
                <dl className="pks__rows">
                  <div className="pks__row" style={{ '--i': '0' }}>
                    <span className="pks__ic"><svg><use href="#pk-species" /></svg></span>
                    <dt>Target Species</dt>
                    <dd>
                      <ul className="pks__sp pks__sp--ic" aria-label={p.speciesText}>
                        <Species list={p.pageSpecies} iconsOnly />
                      </ul>
                    </dd>
                  </div>
                  {[['Composition', 'pk-leaf', p.composition, true], ['Indication', 'pk-target', p.indication],
                    ['Mechanism of Action', 'pk-cog', p.moa], ['Packaging', 'pk-pack', p.packaging]].map(([label, icon, value, isHtml], k) => (
                    <div className="pks__row" style={{ '--i': String(k + 1) }} key={label}>
                      <span className="pks__ic"><svg><use href={`#${icon}`} /></svg></span>
                      <dt>{label}</dt>
                      {isHtml ? <dd {...html(value)} /> : <dd>{value}</dd>}
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Key benefits: four cards around the pack */}
        <section className="sec pkb pkb--hub" id="benefits">
          <div className="pkb__glow" aria-hidden="true" />
          <div className="wrap">
            <header className="pkb__head pkb__head--c rv">
              <p className="kicker kicker--l">{name}</p>
              <h2 className="h2">Key <span className="tint">Benefits</span></h2>
            </header>
            <div className="pkg">
              <Benefit b={b[0]} i={0} side="l" />
              <div className="pkg__hub rv" aria-hidden="true">
                <span className="pkg__rings"><i /><i /><i /></span>
                <span className="pkg__glow" />
                <img className="pkg__pack" src={p.hero[0]} alt="" />
              </div>
              <Benefit b={b[2]} i={2} side="r" />
              <Benefit b={b[1]} i={1} side="l" />
              <Benefit b={b[3]} i={3} side="r" />
            </div>
          </div>
        </section>

        {/* Every other product */}
        <section className="sec pkm">
          <div className="wrap">
            <header className="pkm__head rv">
              <div>
                <p className="kicker">Solutions</p>
                <h2 className="h2">Explore More <span className="tint">Solutions</span></h2>
              </div>
              <a className="btn btn--line" href="/solutions">
                View All{' '}
                <svg className="ic ic--sm"><use href="#i-arrow" /></svg>
              </a>
            </header>
            <ul className="pkm__grid rv">
              {all.filter(c => c.route !== p.route).map(c => (
                <li key={c.route}>
                  <a className="pkm__card" href={`/${c.route}`} style={{ '--pack': c.pack }}>
                    <span className="pkm__img">{c.cardImg && <img src={c.cardImg.src} alt={c.name} loading="lazy" />}</span>
                    <span className="pkm__body">
                      <span className={`tag ${c.tagCls}`}>{c.tag}</span>
                      <b>{c.name}</b>
                      <small>{c.sub}</small>
                      <span className="pkm__go">
                        View Product{' '}
                        <svg className="ic ic--sm"><use href="#i-arrow" /></svg>
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <ExpertCta id="help" />
      </main>
    </Shell>
    </>
  );
}
