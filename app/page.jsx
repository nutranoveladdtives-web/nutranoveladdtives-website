import Shell from '../components/Shell';
import ExpertCta from '../components/ExpertCta';
import { pageMeta } from '../lib/seo';
import { preload } from 'react-dom';
import LeadDialog from '../components/LeadDialog';

export const metadata = pageMeta({"title": "Nutranovel Additives — Naturally Effective. Scientifically Proven.", "description": "Nutranovel Additives develops phytogenic feed-additive solutions for poultry, cattle, swine, aquaculture and companion animals.", "path": "/"});

export default function HomePage() {
  preload("/assets/img/hero-hen-sunrise.jpg", { as: 'image' });
  return (
    <Shell active="Home" home loader toast scripts={["home", "news"]}
      afterToTop={<>
      <LeadDialog />
      </>}>
      <main id="main">
        <section className="hero" id="top">
          <div className="hero__media" aria-hidden="true">
            <div className="hero__blob">
              <img src="/assets/img/hero-hen-sunrise.jpg" alt="" />
            </div>
          </div>
          <div className="hero__shade" aria-hidden="true" />
          <div className="wrap hero__copy">
            <h1 className="hero__title up" style={{ "--d": "1" }}>
              <span className="tint">Naturally Effective.</span>
              <br />
              Scientifically Proven.
            </h1>
            <p className="hero__lead up" style={{ "--d": "2" }}>
              Explore our expertise in phytogenic feed additives, where innovation meets advanced animal nutrition.
            </p>
            <div className="hero__ctas up" style={{ "--d": "3" }}>
              <a className="btn btn--leaf" href="#species">
                Explore Solutions{" "}
                <svg className="ic ic--sm">
                  <use href="#i-arrow" />
                </svg>
              </a>
              {" "}
              <a className="btn btn--glass" href="#" data-lead="Product Catalogue">
                Download Catalogue{" "}
                <svg className="ic ic--sm">
                  <use href="#i-down" />
                </svg>
              </a>
            </div>
          </div>
          <div className="wrap hero__strip up" style={{ "--d": "4" }}>
            <ul className="pillars">
              <li>
                <span className="pillars__ic">
                  <i className="ic-m ic-m--natural" aria-hidden="true" />
                </span>
                <div>
                  <h3>Plant Powered</h3>
                  <p>Nature-Derived Phytogenic Solutions</p>
                </div>
              </li>
              <li>
                <span className="pillars__ic">
                  <i className="ic-m ic-m--science" aria-hidden="true" />
                </span>
                <div>
                  <h3>Science Backed</h3>
                  <p>Research-Driven Formulations and Technical Expertise</p>
                </div>
              </li>
              <li>
                <span className="pillars__ic">
                  <svg>
                    <use href="#i-target" />
                  </svg>
                </span>
                <div>
                  <h3>Performance with Purpose</h3>
                  <p>Solutions Designed for Practical Value</p>
                </div>
              </li>
              <li>
                <span className="pillars__ic">
                  <svg>
                    <use href="#i-globe" />
                  </svg>
                </span>
                <div>
                  <h3>Made in India</h3>
                  <p>Indian Roots. Global Impact</p>
                </div>
              </li>
            </ul>
          </div>
        </section>
        <section className="sec species" id="species">
          <div className="wrap">
            <header className="sec__head sec__head--c">
              <h2 className="h2">
                Our Expertise{" "}
                <span className="tint">Across Species</span>
              </h2>
              <p className="sec__lead">Phytogenic solutions tailored to the nutritional and performance needs of different animal species.</p>
            </header>
            <ul className="sp-grid">
              <li className="sp">
                <a href="/solutions?species=poultry#products">
                  <figure className="sp__img">
                    <div className="sp__draw sp__draw--hen" role="img" aria-label="Line illustration of a rooster">
                      <i className="sp__sun" />
                      <i className="sp__fig" style={{ "--m": "url(/assets/img/species/hen.png)" }} />
                    </div>
                  </figure>
                  <div className="sp__body">
                    <span className="sp__badge">
                      <svg>
                        <use href="#s-poultry" />
                      </svg>
                    </span>
                    <h3>Poultry</h3>
                  </div>
                </a>
              </li>
              <li className="sp">
                <a href="/solutions?species=swine#products">
                  <figure className="sp__img">
                    <div className="sp__draw sp__draw--pig" role="img" aria-label="Line illustration of a pig">
                      <i className="sp__sun" />
                      <i className="sp__fig" style={{ "--m": "url(/assets/img/species/pig.png)" }} />
                    </div>
                  </figure>
                  <div className="sp__body">
                    <span className="sp__badge">
                      <svg>
                        <use href="#s-pig" />
                      </svg>
                    </span>
                    <h3>Swine</h3>
                  </div>
                </a>
              </li>
              <li className="sp">
                <a href="/solutions?species=cattle#products">
                  <figure className="sp__img">
                    <div className="sp__draw sp__draw--cow" role="img" aria-label="Line illustration of a cow">
                      <i className="sp__sun" />
                      <i className="sp__fig" style={{ "--m": "url(/assets/img/species/cow.png)" }} />
                    </div>
                  </figure>
                  <div className="sp__body">
                    <span className="sp__badge">
                      <svg>
                        <use href="#s-cattle" />
                      </svg>
                    </span>
                    <h3>Cattle</h3>
                  </div>
                </a>
              </li>
              <li className="sp">
                <a href="/solutions?species=aquaculture#products">
                  <figure className="sp__img">
                    <div className="sp__draw sp__draw--aqua" role="img" aria-label="Line illustration of a fish">
                      <i className="sp__sun" />
                      <i className="sp__fig" style={{ "--m": "url(/assets/img/species/fish-right.png)" }} />
                    </div>
                  </figure>
                  <div className="sp__body">
                    <span className="sp__badge">
                      <svg>
                        <use href="#s-aqua" />
                      </svg>
                    </span>
                    <h3>Aquaculture</h3>
                  </div>
                </a>
              </li>
              <li className="sp">
                <a href="/solutions?species=companion#products">
                  <figure className="sp__img">
                    <div className="sp__draw sp__draw--dog" role="img" aria-label="Line illustration of a dog">
                      <i className="sp__sun" />
                      <i className="sp__fig" style={{ "--m": "url(/assets/img/species/dog.png)" }} />
                    </div>
                  </figure>
                  <div className="sp__body">
                    <span className="sp__badge">
                      <svg>
                        <use href="#s-dog" />
                      </svg>
                    </span>
                    <h3>Companion Animal</h3>
                  </div>
                </a>
              </li>
            </ul>
          </div>
        </section>
        <section className="sec featured" id="featured">
          <div className="wrap">
            <div className="fcard" id="fcard" aria-roledescription="carousel" aria-label="Hero products">
              <div className="fcard__top">
                <span className="fcard__count" id="fCount">01 / 08</span>
              </div>
              <div className="fslides">
                <article className="fslide is-on" aria-roledescription="slide" aria-label="ProKooL">
                  <div className="fslide__vis" style={{ "--pack": "#DCE8F8" }}>
                    <img className="pk pk--bottle" src="/assets/img/products/prokool-bottle.jpg" alt="ProKooL bottle pack" loading="lazy" />
                  </div>
                  <div className="fslide__copy">
                    <span className="tag tag--teal">Anti-Stress</span>
                    <h2 className="fslide__name">
                      ProKooL
                      <sup>®</sup>
                    </h2>
                    <p className="fslide__sub">The preventive anti-stress solution</p>
                    <p>
                      ProKooL® is an anti-stress solution which is novel, natural and cost-effective in protecting poultry and livestock from environmental and oxidative stress. It is composed of a unique blend of natural extracts and water-soluble prebiotics.
                    </p>
                    <ul className="ticks">
                      <li>Prevents production-associated stress and improves feed consumption</li>
                      <li>Acts on blood oxygenation, cardiovascular health and inflammatory stress</li>
                      <li>Highly water-soluble and stable at fluctuating extreme temperatures</li>
                    </ul>
                    <ul className="fslide__for" aria-label="Suitable for">
                      <li>
                        <svg aria-hidden="true">
                          <use href="#s-poultry" />
                        </svg>
                        Poultry
                      </li>
                      <li>
                        <svg aria-hidden="true">
                          <use href="#s-pig" />
                        </svg>
                        Swine
                      </li>
                      <li>
                        <svg aria-hidden="true">
                          <use href="#s-cattle" />
                        </svg>
                        Cattle
                      </li>
                    </ul>
                    <div className="fslide__ctas">
                      <a className="btn btn--solid" href="/prokool">
                        Explore Solution{" "}
                        <svg className="ic ic--sm">
                          <use href="#i-arrow" />
                        </svg>
                      </a>
                      {" "}
                      <a className="btn btn--ghost" href="#" data-lead="ProKooL Brochure">
                        Product Brochure{" "}
                        <svg className="ic ic--sm">
                          <use href="#i-down" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </article>
                <article className="fslide" aria-roledescription="slide" aria-label="Lamissure">
                  <div className="fslide__vis fslide__vis--duo" style={{ "--pack": "#F7DCE7" }}>
                    <img className="pk pk--sack" src="/assets/img/products/lamissure-sack.jpg" alt="Lamissure sack pack" loading="lazy" />
                    {" "}
                    <img className="pk pk--bottle" src="/assets/img/products/lamissure-bottle.jpg" alt="Lamissure bottle pack" loading="lazy" />
                  </div>
                  <div className="fslide__copy">
                    <span className="tag tag--pink">Gut Health</span>
                    <h2 className="fslide__name">
                      Lamissure
                      <sup>®</sup>
                    </h2>
                    <p className="fslide__sub">The gut health solution</p>
                    <p>
                      Lamissure®, as the name suggests, has its main action on protecting the lamina propria by improved barrier protection and potent anti-inflammatory action.
                    </p>
                    <ul className="ticks">
                      <li>Enhances gut health, improves nutrient absorption and maintains integrity</li>
                      <li>Two separate strategies for the small and large intestine</li>
                      <li>Phytogenic actives that emulate endogenously secreted antibacterials of the small intestine</li>
                    </ul>
                    <ul className="fslide__for" aria-label="Suitable for">
                      <li>
                        <svg aria-hidden="true">
                          <use href="#s-poultry" />
                        </svg>
                        Poultry
                      </li>
                      <li>
                        <svg aria-hidden="true">
                          <use href="#s-pig" />
                        </svg>
                        Swine
                      </li>
                      <li>
                        <svg aria-hidden="true">
                          <use href="#s-cattle" />
                        </svg>
                        Cattle
                      </li>
                    </ul>
                    <div className="fslide__ctas">
                      <a className="btn btn--solid" href="/lamissure">
                        Explore Solution{" "}
                        <svg className="ic ic--sm">
                          <use href="#i-arrow" />
                        </svg>
                      </a>
                      {" "}
                      <a className="btn btn--ghost" href="#" data-lead="Lamissure Brochure">
                        Product Brochure{" "}
                        <svg className="ic ic--sm">
                          <use href="#i-down" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </article>
                <article className="fslide" aria-roledescription="slide" aria-label="Lamissure Plus">
                  <div className="fslide__vis fslide__vis--duo" style={{ "--pack": "#EADFF5" }}>
                    <img className="pk pk--sack" src="/assets/img/products/lamissure-plus-sack.jpg" alt="Lamissure Plus sack pack" loading="lazy" />
                    {" "}
                    <img className="pk pk--bottle" src="/assets/img/products/lamissure-plus-bottle.jpg" alt="Lamissure Plus bottle pack" loading="lazy" />
                  </div>
                  <div className="fslide__copy">
                    <span className="tag tag--violet">Gut Health</span>
                    <h2 className="fslide__name">
                      Lamissure Plus
                      <sup>®</sup>
                    </h2>
                    <p className="fslide__sub">The Natural Gut Defense</p>
                    <p>
                      A targeted phytogenic formulation designed to help control pathogenic microflora, support intestinal barrier integrity and strengthen gut resilience against enteric challenges in poultry and swine.
                    </p>
                    <ul className="ticks">
                      <li>Supports defense against pathogenic microflora</li>
                      <li>Supports mucin production and tight junction integrity</li>
                      <li>Promotes gut health, growth performance and survivability</li>
                    </ul>
                    <ul className="fslide__for" aria-label="Suitable for">
                      <li>
                        <svg aria-hidden="true">
                          <use href="#s-poultry" />
                        </svg>
                        Poultry
                      </li>
                      <li>
                        <svg aria-hidden="true">
                          <use href="#s-pig" />
                        </svg>
                        Swine
                      </li>
                    </ul>
                    <div className="fslide__ctas">
                      <a className="btn btn--solid" href="/lamissure-plus">
                        Explore Solution{" "}
                        <svg className="ic ic--sm">
                          <use href="#i-arrow" />
                        </svg>
                      </a>
                      {" "}
                      <a className="btn btn--ghost" href="#" data-lead="Lamissure Plus Brochure">
                        Product Brochure{" "}
                        <svg className="ic ic--sm">
                          <use href="#i-down" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </article>
                <article className="fslide" aria-roledescription="slide" aria-label="Immunance">
                  <div className="fslide__vis fslide__vis--duo" style={{ "--pack": "#FBEFCF" }}>
                    <img className="pk pk--sack" src="/assets/img/products/immunance-sack.jpg" alt="Immunance sack pack" loading="lazy" />
                    {" "}
                    <img className="pk pk--bottle" src="/assets/img/products/immunance-bottle.jpg" alt="Immunance bottle pack" loading="lazy" />
                  </div>
                  <div className="fslide__copy">
                    <span className="tag tag--amber">Immunity</span>
                    <h2 className="fslide__name">
                      Immunance
                      <sup>™</sup>
                    </h2>
                    <p className="fslide__sub">Immunity enhancer and pathogen defence for cattle and poultry</p>
                    <p>
                      Immunance® is a phytogenic origin immunity enhancer. It is the combination of naturally derived stabilized ascorbates having analogous properties to vitamin C.
                    </p>
                    <ul className="ticks">
                      <li>Enhances immunity and helps prevent diseases</li>
                      <li>Stable polyphenolic compounds reach the gut and escape feed manufacturing losses</li>
                      <li>Modulates M1/M2 macrophage-biased effect through a species-specific formulation</li>
                    </ul>
                    <ul className="fslide__for" aria-label="Suitable for">
                      <li>
                        <svg aria-hidden="true">
                          <use href="#s-poultry" />
                        </svg>
                        Poultry
                      </li>
                      <li>
                        <svg aria-hidden="true">
                          <use href="#s-pig" />
                        </svg>
                        Swine
                      </li>
                      <li>
                        <svg aria-hidden="true">
                          <use href="#s-cattle" />
                        </svg>
                        Cattle
                      </li>
                    </ul>
                    <div className="fslide__ctas">
                      <a className="btn btn--solid" href="/immunance">
                        Explore Solution{" "}
                        <svg className="ic ic--sm">
                          <use href="#i-arrow" />
                        </svg>
                      </a>
                      {" "}
                      <a className="btn btn--ghost" href="#" data-lead="Immunance Brochure">
                        Product Brochure{" "}
                        <svg className="ic ic--sm">
                          <use href="#i-down" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </article>
                <article className="fslide" aria-roledescription="slide" aria-label="Metasync">
                  <div className="fslide__vis" style={{ "--pack": "#DCE9F7" }}>
                    <img className="pk pk--sack" src="/assets/img/products/metasync-sack.jpg" alt="Metasync sack pack" loading="lazy" />
                  </div>
                  <div className="fslide__copy">
                    <span className="tag tag--blue">Growth &amp; Immunity</span>
                    <h2 className="fslide__name">
                      Metasync
                      <sup>™</sup>
                    </h2>
                    <p className="fslide__sub">Growth promoter and immunomodulator</p>
                    <p>
                      METASYNC™ is a natural extract of purified polyphenols and saponin-based phytogenic derivatives. Its unique stabilization methodology ensures high-temperature stability without affecting bioavailability in short transit-time digestive systems.
                    </p>
                    <ul className="ticks">
                      <li>Helps shrimp and fish tolerate fluctuations in water temperature</li>
                      <li>Improves hepato-pancreatic efficiency and amino acid turnover</li>
                      <li>Supports immune responses and resilience under EHP challenge conditions</li>
                    </ul>
                    <ul className="fslide__for" aria-label="Suitable for">
                      <li>
                        <svg aria-hidden="true">
                          <use href="#s-aqua" />
                        </svg>
                        Aquaculture
                      </li>
                    </ul>
                    <div className="fslide__ctas">
                      <a className="btn btn--solid" href="/metasync">
                        Explore Solution{" "}
                        <svg className="ic ic--sm">
                          <use href="#i-arrow" />
                        </svg>
                      </a>
                      {" "}
                      <a className="btn btn--ghost" href="#" data-lead="Metasync Brochure">
                        Product Brochure{" "}
                        <svg className="ic ic--sm">
                          <use href="#i-down" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </article>
                <article className="fslide" aria-roledescription="slide" aria-label="Nutra1">
                  <div className="fslide__vis" style={{ "--pack": "#D8F1F6" }}>
                    <img className="pk pk--bottle" src="/assets/img/products/nutra1-bottle.jpg" alt="Nutra1 bottle pack" loading="lazy" />
                  </div>
                  <div className="fslide__copy">
                    <span className="tag tag--cyan">Nutrition</span>
                    <h2 className="fslide__name">Nutra1</h2>
                    <p className="fslide__sub">Phytogenic Choline Replacer</p>
                    <p>
                      A specialized blend of water-soluble phospholipids, phosphatidylcholine, natural antioxidants and phytogenic extracts designed to support lipid metabolism, nutrient utilization and liver health.
                    </p>
                    <ul className="ticks">
                      <li>Supports choline bioavailability and nutrient delivery</li>
                      <li>Promotes efficient lipid metabolism and liver function</li>
                      <li>Supports intestinal nutrient absorption and utilization</li>
                    </ul>
                    <ul className="fslide__for" aria-label="Suitable for">
                      <li>
                        <svg aria-hidden="true">
                          <use href="#s-poultry" />
                        </svg>
                        Poultry
                      </li>
                      <li>
                        <svg aria-hidden="true">
                          <use href="#s-pig" />
                        </svg>
                        Swine
                      </li>
                      <li>
                        <svg aria-hidden="true">
                          <use href="#s-cattle" />
                        </svg>
                        Cattle
                      </li>
                    </ul>
                    <div className="fslide__ctas">
                      <a className="btn btn--solid" href="/nutra1">
                        Explore Solution{" "}
                        <svg className="ic ic--sm">
                          <use href="#i-arrow" />
                        </svg>
                      </a>
                      {" "}
                      <a className="btn btn--ghost" href="#" data-lead="Nutra1 Brochure">
                        Product Brochure{" "}
                        <svg className="ic ic--sm">
                          <use href="#i-down" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </article>
                <article className="fslide" aria-roledescription="slide" aria-label="Nutra8">
                  <div className="fslide__vis" style={{ "--pack": "#D9F2EC" }}>
                    <img className="pk pk--sack" src="/assets/img/products/nutra8-sack.jpg" alt="Nutra8 sack pack" loading="lazy" />
                  </div>
                  <div className="fslide__copy">
                    <span className="tag tag--green">Nutrition</span>
                    <h2 className="fslide__name">Nutra8</h2>
                    <p className="fslide__sub">Phytogenic Choline Replacer</p>
                    <p>
                      A phospholipid-based formulation combining lecithin, plant extracts and antioxidant components to support choline availability, intestinal nutrient uptake and efficient lipid metabolism.
                    </p>
                    <ul className="ticks">
                      <li>Supports choline bioavailability and sustained nutrient delivery</li>
                      <li>Facilitates intestinal nutrient absorption</li>
                      <li>Supports antioxidant protection and normal liver function</li>
                    </ul>
                    <ul className="fslide__for" aria-label="Suitable for">
                      <li>
                        <svg aria-hidden="true">
                          <use href="#s-poultry" />
                        </svg>
                        Poultry
                      </li>
                      <li>
                        <svg aria-hidden="true">
                          <use href="#s-pig" />
                        </svg>
                        Swine
                      </li>
                      <li>
                        <svg aria-hidden="true">
                          <use href="#s-cattle" />
                        </svg>
                        Cattle
                      </li>
                    </ul>
                    <div className="fslide__ctas">
                      <a className="btn btn--solid" href="/nutra8">
                        Explore Solution{" "}
                        <svg className="ic ic--sm">
                          <use href="#i-arrow" />
                        </svg>
                      </a>
                      {" "}
                      <a className="btn btn--ghost" href="#" data-lead="Nutra8 Brochure">
                        Product Brochure{" "}
                        <svg className="ic ic--sm">
                          <use href="#i-down" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </article>
                <article className="fslide" aria-roledescription="slide" aria-label="PathOBlock">
                  <div className="fslide__vis" style={{ "--pack": "#E1EEF8" }}>
                    <img className="pk pk--spray" src="/assets/img/products/pathoblock-spray.jpg" alt="PathOBlock spray pack" loading="lazy" />
                  </div>
                  <div className="fslide__copy">
                    <span className="tag tag--sky">Wound Care</span>
                    <h2 className="fslide__name">PathOBlock</h2>
                    <p className="fslide__sub">Wound Healing Spray</p>
                    <p>
                      A blend of natural oils and phytogenic ingredients formulated to provide protective wound coverage and support the natural tissue-repair process in dogs.
                    </p>
                    <ul className="ticks">
                      <li>Forms an adherent, gel-like protective barrier over wounds</li>
                      <li>Helps retain phytogenic actives at the application site</li>
                      <li>Supports healing of acute and chronic wounds</li>
                    </ul>
                    <ul className="fslide__for" aria-label="Suitable for">
                      <li>
                        <svg aria-hidden="true">
                          <use href="#s-dog" />
                        </svg>
                        Companion Animal
                      </li>
                    </ul>
                    <div className="fslide__ctas">
                      <a className="btn btn--solid" href="/pathoblock">
                        Explore Solution{" "}
                        <svg className="ic ic--sm">
                          <use href="#i-arrow" />
                        </svg>
                      </a>
                      {" "}
                      <a className="btn btn--ghost" href="#" data-lead="PathOBlock Brochure">
                        Product Brochure{" "}
                        <svg className="ic ic--sm">
                          <use href="#i-down" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </article>
              </div>
              <div className="fcard__foot">
                <span className="fcard__bar" aria-hidden="true">
                  <i id="fBar" />
                </span>
                {" "}
                <button className="rbtn" id="fPrev" aria-label="Previous product">
                  <svg className="ic ic--sm">
                    <use href="#i-arrow-l" />
                  </svg>
                </button>
                <div className="ftabs" role="tablist" aria-label="Choose product">
                  <button role="tab" aria-selected="true" className="is-on">ProKooL</button>
                  {" "}
                  <button role="tab" aria-selected="false">Lamissure</button>
                  {" "}
                  <button role="tab" aria-selected="false">Lamissure Plus</button>
                  {" "}
                  <button role="tab" aria-selected="false">Immunance</button>
                  {" "}
                  <button role="tab" aria-selected="false">Metasync</button>
                  {" "}
                  <button role="tab" aria-selected="false">Nutra1</button>
                  {" "}
                  <button role="tab" aria-selected="false">Nutra8</button>
                  {" "}
                  <button role="tab" aria-selected="false">PathOBlock</button>
                </div>
                <button className="rbtn" id="fNext" aria-label="Next product">
                  <svg className="ic ic--sm">
                    <use href="#i-arrow" />
                  </svg>
                </button>
                <div className="leafdots" aria-hidden="true">
                  <i className="is-on" />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="sec about" id="about">
          <svg className="about__wave about__wave--top" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 0H1440V34C1290 74 1130 88 940 70 760 53 640 18 450 22 270 26 140 62 0 54Z" />
          </svg>
          <div className="spores" id="spores" aria-hidden="true" />
          <div className="wrap">
            <header className="sec__head sec__head--c">
              <p className="kicker">About Us</p>
              <h2 className="h2">
                Inspired by Nature.{" "}
                <span className="tint">Powered by Innovation.</span>
              </h2>
              <p className="sec__lead">
                Nutranovel Additives is committed to advancing phytogenic innovation through dedicated research and technical expertise. Our focus is on developing nature-inspired solutions that support poultry and livestock performance, animal well-being, and progress in modern animal nutrition.
              </p>
            </header>
            <div className="leaves" id="leaves">
              <article className="leaf leaf--l">
                <svg className="leaf__edge" aria-hidden="true">
                  <path className="leaf__run" pathLength="1" />
                  <path className="leaf__run" pathLength="1" />
                </svg>
                <p className="kicker kicker--l">Our Vision</p>
                <ol className="mission mission--vision">
                  <li>
                    <span>01</span>
                    <div className="mission__t">To become a leading agri-innovation company.</div>
                  </li>
                  <li>
                    <span>02</span>
                    <div className="mission__t">To promote Economical and Eco-Sustainable (E2) growth.</div>
                  </li>
                  <li>
                    <span>03</span>
                    <div className="mission__t">
                      To provide innovative and sustainable phytogenic solutions for agriculture, livestock, poultry, and companion animals.
                    </div>
                  </li>
                </ol>
              </article>
              <article className="leaf leaf--r">
                <svg className="leaf__edge" aria-hidden="true">
                  <path className="leaf__run" pathLength="1" />
                  <path className="leaf__run" pathLength="1" />
                </svg>
                <p className="kicker">Our Mission</p>
                <ol className="mission mission--goals">
                  <li>
                    <span>01</span>
                    <div className="mission__t">To develop innovative solutions for the agri-livestock industry.</div>
                  </li>
                  <li>
                    <span>02</span>
                    <div className="mission__t">To deliver practical and sustainable benefits to our customers.</div>
                  </li>
                  <li>
                    <span>03</span>
                    <div className="mission__t">
                      To provide high-quality, scientifically proven, and effective solutions for livestock, poultry, and companion animals.
                    </div>
                  </li>
                </ol>
              </article>
            </div>
          </div>
          <svg className="about__wave about__wave--bot" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 90H1440V40C1300 14 1160 6 980 24 800 42 660 76 470 70 280 64 150 34 0 46Z" />
          </svg>
        </section>
        <section className="sec why" id="why">
          <div className="wrap">
            <header className="sec__head sec__head--c">
              <h2 className="h2">
                Why Farmers and Veterinarians{" "}
                <span className="tint">Trust Nutranovel</span>
              </h2>
            </header>
            <ul className="why__grid">
              <li className="wcard">
                <span className="wcard__ic">
                  <i className="ic-m ic-m--science" aria-hidden="true" />
                </span>
                <h3>Phytogenic Innovation Backed by Science</h3>
                <p>Research-driven phytogenic feed additive formulations focused on quality, consistency, and performance.</p>
              </li>
              <li className="wcard">
                <span className="wcard__ic">
                  <i className="ic-m ic-m--iso" aria-hidden="true" />
                </span>
                <h3>ISO-Certified Quality. GMP-Aligned Practices.</h3>
                <p>Quality-focused operations that support formulation consistency and reliable product performance.</p>
              </li>
              <li className="wcard">
                <span className="wcard__ic">
                  <i className="ic-m ic-m--natural" aria-hidden="true" />
                </span>
                <h3>100% Natural Ingredients</h3>
                <p>Plant-derived extracts to support animal health and performance.</p>
              </li>
              <li className="wcard">
                <span className="wcard__ic">
                  <svg>
                    <use href="#i-user" />
                  </svg>
                </span>
                <h3>Expert Technical Support</h3>
                <p>Professional guidance on product selection, application, and field-level challenges.</p>
              </li>
              <li className="wcard">
                <span className="wcard__ic">
                  <i className="ic-m ic-m--agri" aria-hidden="true" />
                </span>
                <h3>Smarter Solutions for Modern Agriculture</h3>
                <p>Research-driven innovations to address evolving industry needs.</p>
              </li>
            </ul>
          </div>
        </section>
        <ExpertCta />
      </main>
    </Shell>
  );
}
