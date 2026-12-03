import Shell from '../../components/Shell';
import ExpertCta from '../../components/ExpertCta';
import { pageMeta } from '../../lib/seo';
import '../../styles/sol.css';
import { preload } from 'react-dom';

export const metadata = pageMeta({"title": "Solutions — Nutranovel Additives", "description": "Phytogenic feed-additive solutions from Nutranovel Additives for poultry, cattle, aquaculture, swine and companion animals.", "path": "/solutions"});

export default function SolutionsPage() {
  preload("/assets/img/pasture.jpg", { as: 'image' });
  return (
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
              <a className="btn btn--solid" href="mailto:sales@nutranovel.com" id="pmAsk">
                Talk to Our Experts{" "}
                <svg className="ic ic--sm">
                  <use href="#i-chat" />
                </svg>
              </a>
              {" "}
              <a className="btn btn--line" href="tel:+919892627362">
                <svg className="ic ic--sm">
                  <use href="#i-phone" />
                </svg>
                +91 98926 27362
              </a>
            </div>
          </div>
        </div>
      </dialog>
      <script type="application/json" id="solData" dangerouslySetInnerHTML={{ __html: "{\"products\": {\"prokool\": {\"name\": \"ProKooL\", \"mark\": \"\u00ae\", \"tag\": \"Anti-Stress\", \"tagCls\": \"tag--teal\", \"sub\": \"The preventive anti-stress solution\", \"desc\": \"ProKooL\u00ae is an anti-stress solution which is novel, natural and cost-effective in protecting poultry and livestock from environmental and oxidative stress. It is composed of a unique blend of natural extracts and water-soluble prebiotics.\", \"ticks\": [\"Prevents production-associated stress and improves feed consumption\", \"Acts on blood oxygenation, cardiovascular health and inflammatory stress\", \"Highly water-soluble and stable at fluctuating extreme temperatures\"], \"imgs\": [[\"pk--bottle\", \"/assets/img/products/prokool-bottle.jpg\"]], \"species\": [\"poultry\", \"swine\", \"cattle\"], \"pack\": \"#DCE8F8\", \"page\": \"/prokool\"}, \"lamissure\": {\"name\": \"Lamissure\", \"mark\": \"\u00ae\", \"tag\": \"Gut Health\", \"tagCls\": \"tag--pink\", \"sub\": \"The gut health solution\", \"desc\": \"Lamissure\u00ae, as the name suggests, has its main action on protecting the lamina propria by improved barrier protection and potent anti-inflammatory action.\", \"ticks\": [\"Enhances gut health, improves nutrient absorption and maintains integrity\", \"Two separate strategies for the small and large intestine\", \"Phytogenic actives that emulate endogenously secreted antibacterials of the small intestine\"], \"imgs\": [[\"pk--sack\", \"/assets/img/products/lamissure-sack.jpg\"], [\"pk--bottle\", \"/assets/img/products/lamissure-bottle.jpg\"]], \"species\": [\"poultry\", \"swine\", \"cattle\"], \"pack\": \"#F7DCE7\", \"page\": \"/lamissure\"}, \"lamissureplus\": {\"name\": \"Lamissure Plus\", \"mark\": \"\u00ae\", \"tag\": \"Gut Health\", \"tagCls\": \"tag--violet\", \"sub\": \"The Natural Gut Defense\", \"desc\": \"A targeted phytogenic formulation designed to help control pathogenic microflora, support intestinal barrier integrity and strengthen gut resilience against enteric challenges in poultry and swine.\", \"ticks\": [\"Supports defense against pathogenic microflora\", \"Supports mucin production and tight junction integrity\", \"Promotes gut health, growth performance and survivability\"], \"imgs\": [[\"pk--sack\", \"/assets/img/products/lamissure-plus-sack.jpg\"], [\"pk--bottle\", \"/assets/img/products/lamissure-plus-bottle.jpg\"]], \"species\": [\"poultry\", \"swine\"], \"pack\": \"#EADFF5\", \"page\": \"/lamissure-plus\"}, \"immunance\": {\"name\": \"Immunance\", \"mark\": \"\u2122\", \"tag\": \"Immunity\", \"tagCls\": \"tag--amber\", \"sub\": \"Immunity enhancer and pathogen defence for cattle and poultry\", \"desc\": \"Immunance\u00ae is a phytogenic origin immunity enhancer. It is the combination of naturally derived stabilized ascorbates having analogous properties to vitamin C.\", \"ticks\": [\"Enhances immunity and helps prevent diseases\", \"Stable polyphenolic compounds reach the gut and escape feed manufacturing losses\", \"Modulates M1/M2 macrophage-biased effect through a species-specific formulation\"], \"imgs\": [[\"pk--sack\", \"/assets/img/products/immunance-sack.jpg\"], [\"pk--bottle\", \"/assets/img/products/immunance-bottle.jpg\"]], \"species\": [\"poultry\", \"swine\", \"cattle\"], \"pack\": \"#FBEFCF\", \"page\": \"/immunance\"}, \"metasync\": {\"name\": \"Metasync\", \"mark\": \"\u2122\", \"tag\": \"Growth & Immunity\", \"tagCls\": \"tag--blue\", \"sub\": \"Growth promoter and immunomodulator\", \"desc\": \"METASYNC\u2122 is a natural extract of purified polyphenols and saponin-based phytogenic derivatives. Its unique stabilization methodology ensures high-temperature stability without affecting bioavailability in short transit-time digestive systems.\", \"ticks\": [\"Helps shrimp and fish tolerate fluctuations in water temperature\", \"Improves hepato-pancreatic efficiency and amino acid turnover\", \"Supports immune responses and resilience under EHP challenge conditions\"], \"imgs\": [[\"pk--sack\", \"/assets/img/products/metasync-sack.jpg\"]], \"species\": [\"aquaculture\"], \"pack\": \"#DCE9F7\", \"page\": \"/metasync\"}, \"nutra1\": {\"name\": \"Nutra1\", \"mark\": \"\", \"tag\": \"Nutrition\", \"tagCls\": \"tag--cyan\", \"sub\": \"Phytogenic Choline Replacer\", \"desc\": \"A specialized blend of water-soluble phospholipids, phosphatidylcholine, natural antioxidants and phytogenic extracts designed to support lipid metabolism, nutrient utilization and liver health.\", \"ticks\": [\"Supports choline bioavailability and nutrient delivery\", \"Promotes efficient lipid metabolism and liver function\", \"Supports intestinal nutrient absorption and utilization\"], \"imgs\": [[\"pk--bottle\", \"/assets/img/products/nutra1-bottle.jpg\"]], \"species\": [\"poultry\", \"swine\", \"cattle\"], \"pack\": \"#D8F1F6\", \"page\": \"/nutra1\"}, \"nutra8\": {\"name\": \"Nutra8\", \"mark\": \"\", \"tag\": \"Nutrition\", \"tagCls\": \"tag--green\", \"sub\": \"Phytogenic Choline Replacer\", \"desc\": \"A phospholipid-based formulation combining lecithin, plant extracts and antioxidant components to support choline availability, intestinal nutrient uptake and efficient lipid metabolism.\", \"ticks\": [\"Supports choline bioavailability and sustained nutrient delivery\", \"Facilitates intestinal nutrient absorption\", \"Supports antioxidant protection and normal liver function\"], \"imgs\": [[\"pk--sack\", \"/assets/img/products/nutra8-sack.jpg\"]], \"species\": [\"poultry\", \"swine\", \"cattle\"], \"pack\": \"#D9F2EC\", \"page\": \"/nutra8\"}, \"pathoblock\": {\"name\": \"PathOBlock\", \"mark\": \"\", \"tag\": \"Wound Care\", \"tagCls\": \"tag--sky\", \"sub\": \"Wound Healing Spray\", \"desc\": \"A blend of natural oils and phytogenic ingredients formulated to provide protective wound coverage and support the natural tissue-repair process in dogs.\", \"ticks\": [\"Forms an adherent, gel-like protective barrier over wounds\", \"Helps retain phytogenic actives at the application site\", \"Supports healing of acute and chronic wounds\"], \"imgs\": [[\"pk--spray\", \"/assets/img/products/pathoblock-spray.jpg\"]], \"species\": [\"companion\"], \"pack\": \"#E1EEF8\", \"page\": \"/pathoblock\"}}, \"species\": {\"poultry\": [\"Poultry\", \"s-poultry\"], \"cattle\": [\"Cattle\", \"s-cattle\"], \"aquaculture\": [\"Aquaculture\", \"s-aqua\"], \"swine\": [\"Swine\", \"s-pig\"], \"companion\": [\"Companion Animal\", \"s-dog\"]}}" }} />
      </>}>
      <main id="main">
        <section className="solh" id="top">
          <div className="solh__media" aria-hidden="true">
            <img src="/assets/img/pasture.jpg" alt="" />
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
                <b id="solCount">8</b>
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
                  <em>8</em>
                </button>
              </li>
              <li>
                <button className="spf" type="button" data-filter="poultry" aria-pressed="false">
                  <span className="spf__ic" style={{ "--m": "url(/assets/img/species/hen.png)" }} />
                  <b>Poultry</b>
                  <em>6</em>
                </button>
              </li>
              <li>
                <button className="spf" type="button" data-filter="cattle" aria-pressed="false">
                  <span className="spf__ic" style={{ "--m": "url(/assets/img/species/cow.png)" }} />
                  <b>Cattle</b>
                  <em>5</em>
                </button>
              </li>
              <li>
                <button className="spf" type="button" data-filter="aquaculture" aria-pressed="false">
                  <span className="spf__ic" style={{ "--m": "url(/assets/img/species/fish-right.png)" }} />
                  <b>Aquaculture</b>
                  <em>1</em>
                </button>
              </li>
              <li>
                <button className="spf" type="button" data-filter="swine" aria-pressed="false">
                  <span className="spf__ic" style={{ "--m": "url(/assets/img/species/pig.png)" }} />
                  <b>Swine</b>
                  <em>6</em>
                </button>
              </li>
              <li>
                <button className="spf" type="button" data-filter="companion" aria-pressed="false">
                  <span className="spf__ic" style={{ "--m": "url(/assets/img/species/dog.png)" }} />
                  <b>Companion Animal</b>
                  <em>1</em>
                </button>
              </li>
            </ul>
            <div className="pgrid" id="pgrid">
              <article className="pcard" data-species="poultry swine cattle" data-slug="prokool" style={{ "--pack": "#DCE8F8", "--i": "0" }}>
                <a className="pcard__btn" href="/prokool" aria-label="View ProKooL product page" />
                <div className="pcard__vis">
                  <img className="pk pk--bottle" src="/assets/img/products/prokool-bottle.jpg" alt="ProKooL bottle pack" loading="lazy" />
                </div>
                <div className="pcard__band">
                  <h3>
                    ProKooL
                    <sup>®</sup>
                  </h3>
                </div>
                <div className="pcard__body">
                  <span className="tag tag--teal">Anti-Stress</span>
                  <p className="pcard__sub">The preventive anti-stress solution</p>
                  <div className="pcard__foot">
                    <ul className="pcard__sp" aria-label="Suitable for">
                      <li title="Poultry">
                        <svg aria-hidden="true">
                          <use href="#s-poultry" />
                        </svg>
                        <span className="sr">Poultry</span>
                      </li>
                      <li title="Cattle">
                        <svg aria-hidden="true">
                          <use href="#s-cattle" />
                        </svg>
                        <span className="sr">Cattle</span>
                      </li>
                      <li title="Swine">
                        <svg aria-hidden="true">
                          <use href="#s-pig" />
                        </svg>
                        <span className="sr">Swine</span>
                      </li>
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
              <article className="pcard" data-species="poultry swine cattle" data-slug="lamissure" style={{ "--pack": "#F7DCE7", "--i": "1" }}>
                <a className="pcard__btn" href="/lamissure" aria-label="View Lamissure product page" />
                <div className="pcard__vis pcard__vis--duo">
                  <img className="pk pk--sack" src="/assets/img/products/lamissure-sack.jpg" alt="Lamissure sack pack" loading="lazy" />
                  <img className="pk pk--bottle" src="/assets/img/products/lamissure-bottle.jpg" alt="Lamissure bottle pack" loading="lazy" />
                </div>
                <div className="pcard__band">
                  <h3>
                    Lamissure
                    <sup>®</sup>
                  </h3>
                </div>
                <div className="pcard__body">
                  <span className="tag tag--pink">Gut Health</span>
                  <p className="pcard__sub">The gut health solution</p>
                  <div className="pcard__foot">
                    <ul className="pcard__sp" aria-label="Suitable for">
                      <li title="Poultry">
                        <svg aria-hidden="true">
                          <use href="#s-poultry" />
                        </svg>
                        <span className="sr">Poultry</span>
                      </li>
                      <li title="Cattle">
                        <svg aria-hidden="true">
                          <use href="#s-cattle" />
                        </svg>
                        <span className="sr">Cattle</span>
                      </li>
                      <li title="Swine">
                        <svg aria-hidden="true">
                          <use href="#s-pig" />
                        </svg>
                        <span className="sr">Swine</span>
                      </li>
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
              <article className="pcard" data-species="poultry swine" data-slug="lamissureplus" style={{ "--pack": "#EADFF5", "--i": "2" }}>
                <a className="pcard__btn" href="/lamissure-plus" aria-label="View Lamissure Plus product page" />
                <div className="pcard__vis pcard__vis--duo">
                  <img className="pk pk--sack" src="/assets/img/products/lamissure-plus-sack.jpg" alt="Lamissure Plus sack pack" loading="lazy" />
                  <img className="pk pk--bottle" src="/assets/img/products/lamissure-plus-bottle.jpg" alt="Lamissure Plus bottle pack" loading="lazy" />
                </div>
                <div className="pcard__band">
                  <h3>
                    Lamissure Plus
                    <sup>®</sup>
                  </h3>
                </div>
                <div className="pcard__body">
                  <span className="tag tag--violet">Gut Health</span>
                  <p className="pcard__sub">The Natural Gut Defense</p>
                  <div className="pcard__foot">
                    <ul className="pcard__sp" aria-label="Suitable for">
                      <li title="Poultry">
                        <svg aria-hidden="true">
                          <use href="#s-poultry" />
                        </svg>
                        <span className="sr">Poultry</span>
                      </li>
                      <li title="Swine">
                        <svg aria-hidden="true">
                          <use href="#s-pig" />
                        </svg>
                        <span className="sr">Swine</span>
                      </li>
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
              <article className="pcard" data-species="poultry swine cattle" data-slug="immunance" style={{ "--pack": "#FBEFCF", "--i": "3" }}>
                <a className="pcard__btn" href="/immunance" aria-label="View Immunance product page" />
                <div className="pcard__vis pcard__vis--duo">
                  <img className="pk pk--sack" src="/assets/img/products/immunance-sack.jpg" alt="Immunance sack pack" loading="lazy" />
                  <img className="pk pk--bottle" src="/assets/img/products/immunance-bottle.jpg" alt="Immunance bottle pack" loading="lazy" />
                </div>
                <div className="pcard__band">
                  <h3>
                    Immunance
                    <sup>™</sup>
                  </h3>
                </div>
                <div className="pcard__body">
                  <span className="tag tag--amber">Immunity</span>
                  <p className="pcard__sub">Immunity enhancer and pathogen defence for cattle and poultry</p>
                  <div className="pcard__foot">
                    <ul className="pcard__sp" aria-label="Suitable for">
                      <li title="Poultry">
                        <svg aria-hidden="true">
                          <use href="#s-poultry" />
                        </svg>
                        <span className="sr">Poultry</span>
                      </li>
                      <li title="Cattle">
                        <svg aria-hidden="true">
                          <use href="#s-cattle" />
                        </svg>
                        <span className="sr">Cattle</span>
                      </li>
                      <li title="Swine">
                        <svg aria-hidden="true">
                          <use href="#s-pig" />
                        </svg>
                        <span className="sr">Swine</span>
                      </li>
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
              <article className="pcard" data-species="aquaculture" data-slug="metasync" style={{ "--pack": "#DCE9F7", "--i": "4" }}>
                <a className="pcard__btn" href="/metasync" aria-label="View Metasync product page" />
                <div className="pcard__vis">
                  <img className="pk pk--sack" src="/assets/img/products/metasync-sack.jpg" alt="Metasync sack pack" loading="lazy" />
                </div>
                <div className="pcard__band">
                  <h3>
                    Metasync
                    <sup>™</sup>
                  </h3>
                </div>
                <div className="pcard__body">
                  <span className="tag tag--blue">Growth & Immunity</span>
                  <p className="pcard__sub">Growth promoter and immunomodulator</p>
                  <div className="pcard__foot">
                    <ul className="pcard__sp" aria-label="Suitable for">
                      <li title="Aquaculture">
                        <svg aria-hidden="true">
                          <use href="#s-aqua" />
                        </svg>
                        <span className="sr">Aquaculture</span>
                      </li>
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
              <article className="pcard" data-species="poultry swine cattle" data-slug="nutra1" style={{ "--pack": "#D8F1F6", "--i": "5" }}>
                <a className="pcard__btn" href="/nutra1" aria-label="View Nutra1 product page" />
                <div className="pcard__vis">
                  <img className="pk pk--bottle" src="/assets/img/products/nutra1-bottle.jpg" alt="Nutra1 bottle pack" loading="lazy" />
                </div>
                <div className="pcard__band">
                  <h3>Nutra1</h3>
                </div>
                <div className="pcard__body">
                  <span className="tag tag--cyan">Nutrition</span>
                  <p className="pcard__sub">Phytogenic Choline Replacer</p>
                  <div className="pcard__foot">
                    <ul className="pcard__sp" aria-label="Suitable for">
                      <li title="Poultry">
                        <svg aria-hidden="true">
                          <use href="#s-poultry" />
                        </svg>
                        <span className="sr">Poultry</span>
                      </li>
                      <li title="Cattle">
                        <svg aria-hidden="true">
                          <use href="#s-cattle" />
                        </svg>
                        <span className="sr">Cattle</span>
                      </li>
                      <li title="Swine">
                        <svg aria-hidden="true">
                          <use href="#s-pig" />
                        </svg>
                        <span className="sr">Swine</span>
                      </li>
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
              <article className="pcard" data-species="poultry swine cattle" data-slug="nutra8" style={{ "--pack": "#D9F2EC", "--i": "6" }}>
                <a className="pcard__btn" href="/nutra8" aria-label="View Nutra8 product page" />
                <div className="pcard__vis">
                  <img className="pk pk--sack" src="/assets/img/products/nutra8-sack.jpg" alt="Nutra8 sack pack" loading="lazy" />
                </div>
                <div className="pcard__band">
                  <h3>Nutra8</h3>
                </div>
                <div className="pcard__body">
                  <span className="tag tag--green">Nutrition</span>
                  <p className="pcard__sub">Phytogenic Choline Replacer</p>
                  <div className="pcard__foot">
                    <ul className="pcard__sp" aria-label="Suitable for">
                      <li title="Poultry">
                        <svg aria-hidden="true">
                          <use href="#s-poultry" />
                        </svg>
                        <span className="sr">Poultry</span>
                      </li>
                      <li title="Cattle">
                        <svg aria-hidden="true">
                          <use href="#s-cattle" />
                        </svg>
                        <span className="sr">Cattle</span>
                      </li>
                      <li title="Swine">
                        <svg aria-hidden="true">
                          <use href="#s-pig" />
                        </svg>
                        <span className="sr">Swine</span>
                      </li>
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
              <article className="pcard" data-species="companion" data-slug="pathoblock" style={{ "--pack": "#E1EEF8", "--i": "7" }}>
                <a className="pcard__btn" href="/pathoblock" aria-label="View PathOBlock product page" />
                <div className="pcard__vis">
                  <img className="pk pk--spray" src="/assets/img/products/pathoblock-spray.jpg" alt="PathOBlock spray pack" loading="lazy" />
                </div>
                <div className="pcard__band">
                  <h3>PathOBlock</h3>
                </div>
                <div className="pcard__body">
                  <span className="tag tag--sky">Wound Care</span>
                  <p className="pcard__sub">Wound Healing Spray</p>
                  <div className="pcard__foot">
                    <ul className="pcard__sp" aria-label="Suitable for">
                      <li title="Companion Animal">
                        <svg aria-hidden="true">
                          <use href="#s-dog" />
                        </svg>
                        <span className="sr">Companion Animal</span>
                      </li>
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
  );
}
