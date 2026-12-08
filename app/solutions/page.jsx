import Shell from '../../components/Shell';
import ExpertCta from '../../components/ExpertCta';
import { pageMeta } from '../../lib/seo';
import '../../styles/sol.css';
import { preload } from 'react-dom';
import { getSettings, tel } from '../../lib/settings';
import { getProducts, SPECIES } from '../../lib/products';
import JsonLd from '../../components/JsonLd';
import { solutionsSchema } from '../../lib/schema';

/* Data for the product pop-up (lib/behaviours/sol.js). */
const solData = products => JSON.stringify({
  products: Object.fromEntries(products.map(p => [p.key, {
    name: p.name, mark: p.mark, tag: p.tag, tagCls: p.tagCls, sub: p.sub, desc: p.desc, ticks: p.ticks,
    imgs: p.imgs.map(m => [m.cls, m.src]), species: p.species, pack: p.pack, page: `/${p.route}`,
  }])),
  species: Object.fromEntries(Object.entries(SPECIES).map(([k, v]) => [k, [v.label, v.icon]])),
}).replace(/</g, '\\u003c');

export const metadata = pageMeta({"title": "Phytogenic Feed Additives & Solutions | Nutranovel", "description": "Explore Nutranovel Additives' range of phytogenic feed additives for poultry, cattle, swine and aquaculture. Discover our solutions and enquire today!", "path": "/solutions"});

export default async function SolutionsPage() {
  const [s, products] = await Promise.all([getSettings(), getProducts()]);
  const count = k => products.filter(p => p.species.includes(k)).length;
  preload("/assets/img/pasture.jpg", { as: 'image' });
  return (
    <>
    <JsonLd data={solutionsSchema(metadata, products)} />
    <Shell pageClass="sol-page" active="Solutions" toast scripts={["sol", "news"]}
      afterMain={<>
      <dialog className="pmodal" id="pmodal" aria-labelledby="pmName">
        <button className="icon-btn pmodal__x" type="button" data-close aria-label="Close">
          <svg className="ic">
            <use href="#i-close" />
          </svg>
        </button>
        <div className="pmodal__in">
          <div className="pmodal__vis" id="pmVis" />
          <div className="pmodal__copy">
            <span className="tag" id="pmTag" />
            <h2 className="pmodal__name" id="pmName" />
            <p className="pmodal__sub" id="pmSub" />
            <p className="pmodal__desc" id="pmDesc" />
            <ul className="ticks" id="pmTicks" />
            <ul className="fslide__for" id="pmFor" aria-label="Suitable for" />
            <div className="pmodal__ctas">
              <a className="btn btn--solid" href={`mailto:${s.salesEmail}`} id="pmAsk">
                Talk to Our Experts{" "}
                <svg className="ic ic--sm">
                  <use href="#i-chat" />
                </svg>
              </a>
              {" "}
              <a className="btn btn--line" href={tel(s.phone)}>
                <svg className="ic ic--sm">
                  <use href="#i-phone" />
                </svg>
                {s.phone}
              </a>
            </div>
          </div>
        </div>
      </dialog>
      <script type="application/json" id="solData" dangerouslySetInnerHTML={{ __html: solData(products) }} />
      </>}>
      <main id="main">
        <section className="solh" id="top">
          <div className="solh__media" aria-hidden="true">
            <img src="/assets/img/pasture.jpg" alt="Sustainable Livestock Farming and Animal Nutrition by Nutranovel Additives" />
          </div>
          <div className="solh__shade" aria-hidden="true" />
          <div className="wrap solh__grid">
            <div className="solh__copy">
              <nav className="dnh__crumbs up" style={{ "--d": "1" }} aria-label="Breadcrumb">
                <a href="/">Home</a>
                <span aria-hidden="true">/</span>
                <span>Solutions</span>
              </nav>
              <p className="kicker kicker--l solh__kick up" style={{ "--d": "2" }}>Solutions</p>
              <h1 className="solh__title up" style={{ "--d": "3" }}>
                Phytogenic Excellence{" "}
                <span className="tint">for a Healthier Tomorrow</span>
              </h1>
              <p className="solh__lead up" style={{ "--d": "4" }}>Phytogenic for Healthier, More Productive Animals</p>
              <div className="solh__ctas up" style={{ "--d": "5" }}>
                <a className="btn btn--leaf" href="#products">
                  Explore Products{" "}
                  <svg className="ic ic--sm">
                    <use href="#i-arrow" />
                  </svg>
                </a>
                {" "}
                <a className="btn btn--glass" href="#help">
                  Talk to Our Experts{" "}
                  <svg className="ic ic--sm">
                    <use href="#i-chat" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="solh__card up" style={{ "--d": "4" }}>
              <p className="solh__card-t">
                <svg className="ic ic--sm">
                  <use href="#i-leaf" />
                </svg>
                Species
              </p>
              <ul className="solh__species">
                <li>
                  <a href="#products" data-filter="poultry">
                    <span className="solh__art" style={{ "--m": "url(/assets/img/species/hen.png)" }} />
                    <b>Poultry</b>
                  </a>
                </li>
                <li>
                  <a href="#products" data-filter="cattle">
                    <span className="solh__art" style={{ "--m": "url(/assets/img/species/cow.png)" }} />
                    <b>Cattle</b>
                  </a>
                </li>
                <li>
                  <a href="#products" data-filter="aquaculture">
                    <span className="solh__art" style={{ "--m": "url(/assets/img/species/fish-right.png)" }} />
                    <b>Aquaculture</b>
                  </a>
                </li>
                <li>
                  <a href="#products" data-filter="swine">
                    <span className="solh__art" style={{ "--m": "url(/assets/img/species/pig.png)" }} />
                    <b>Swine</b>
                  </a>
                </li>
                <li>
                  <a href="#products" data-filter="companion">
                    <span className="solh__art" style={{ "--m": "url(/assets/img/species/dog.png)" }} />
                    <b>Companion Animal</b>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section className="sec sol" id="products">
          <div className="wrap">
            <header className="sol__head rv">
              <div>
                <p className="kicker">Species</p>
                <h2 className="h2">
                  Our{" "}
                  <span className="tint">Solutions</span>
                </h2>
              </div>
              <p className="sol__count" aria-live="polite">
                <b id="solCount">{products.length}</b>
                {" "}products
              </p>
            </header>
            <ul className="spfs rv" aria-label="Filter products by species">
              <li>
                <button className="spf is-on" type="button" data-filter="all" aria-pressed="true">
                  <span className="spf__ic spf__ic--all">
                    <svg>
                      <use href="#i-leaf" />
                    </svg>
                  </span>
                  <b>All Products</b>
                  <em>{products.length}</em>
                </button>
              </li>
              <li>
                <button className="spf" type="button" data-filter="poultry" aria-pressed="false">
                  <span className="spf__ic" style={{ "--m": "url(/assets/img/species/hen.png)" }} />
                  <b>Poultry</b>
                  <em>{count("poultry")}</em>
                </button>
              </li>
              <li>
                <button className="spf" type="button" data-filter="cattle" aria-pressed="false">
                  <span className="spf__ic" style={{ "--m": "url(/assets/img/species/cow.png)" }} />
                  <b>Cattle</b>
                  <em>{count("cattle")}</em>
                </button>
              </li>
              <li>
                <button className="spf" type="button" data-filter="aquaculture" aria-pressed="false">
                  <span className="spf__ic" style={{ "--m": "url(/assets/img/species/fish-right.png)" }} />
                  <b>Aquaculture</b>
                  <em>{count("aquaculture")}</em>
                </button>
              </li>
              <li>
                <button className="spf" type="button" data-filter="swine" aria-pressed="false">
                  <span className="spf__ic" style={{ "--m": "url(/assets/img/species/pig.png)" }} />
                  <b>Swine</b>
                  <em>{count("swine")}</em>
                </button>
              </li>
              <li>
                <button className="spf" type="button" data-filter="companion" aria-pressed="false">
                  <span className="spf__ic" style={{ "--m": "url(/assets/img/species/dog.png)" }} />
                  <b>Companion Animal</b>
                  <em>{count("companion")}</em>
                </button>
              </li>
            </ul>
            <div className="pgrid" id="pgrid">
              {products.map((p, i) => (
                <article className="pcard" data-species={p.species.join(' ')} data-slug={p.key} style={{ "--pack": p.pack, "--i": String(i) }} key={p.route}>
                  <a className="pcard__btn" href={`/${p.route}`} aria-label={`View ${p.name} product page`} />
                  <div className={p.imgs.length > 1 ? "pcard__vis pcard__vis--duo" : "pcard__vis"}>
                    {p.imgs.map((m, k) => <img className={`pk ${m.cls}`} src={m.src} alt={m.alt} loading="lazy" key={k} />)}
                  </div>
                  <div className="pcard__band">
                    <h3>
                      {p.name}
                      {p.mark && <sup>{p.mark}</sup>}
                    </h3>
                  </div>
                  <div className="pcard__body">
                    <span className={`tag ${p.tagCls}`}>{p.tag}</span>
                    <p className="pcard__sub">{p.sub}</p>
                    <div className="pcard__foot">
                      <ul className="pcard__sp" aria-label="Suitable for">
                        {Object.keys(SPECIES).filter(k => p.species.includes(k)).map(k => (
                          <li title={SPECIES[k].label} key={k}>
                            <svg aria-hidden="true">
                              <use href={`#${SPECIES[k].icon}`} />
                            </svg>
                            <span className="sr">{SPECIES[k].label}</span>
                          </li>
                        ))}
                      </ul>
                      <span className="pcard__more">
                        View Details{" "}
                        <svg className="ic ic--sm">
                          <use href="#i-arrow" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="sol__empty" id="solEmpty" hidden>
              <span className="sol__empty-ic" aria-hidden="true">
                <svg>
                  <use href="#i-chat" />
                </svg>
              </span>
              <p>
                <b>Products for this species are coming soon.</b>
                {" "}Talk to our experts for the right solution in the meantime.
              </p>
              <a className="btn btn--solid btn--sm" href="#help">
                Talk to Our Experts{" "}
                <svg className="ic ic--sm">
                  <use href="#i-arrow" />
                </svg>
              </a>
            </div>
          </div>
        </section>
        <ExpertCta id="help" />
      </main>
    </Shell>
    </>
  );
}
