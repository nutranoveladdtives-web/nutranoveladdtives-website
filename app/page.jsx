import Shell from '../components/Shell';
import ExpertCta from '../components/ExpertCta';
import { pageMeta } from '../lib/seo';
import { preload } from 'react-dom';
import LeadDialog from '../components/LeadDialog';
import Featured from '../components/Featured';
import { getProducts } from '../lib/products';
import JsonLd from '../components/JsonLd';
import { homeSchema } from '../lib/schema';
import { getSettings } from '../lib/settings';

export const metadata = pageMeta({"title": "Nutranovel - Phytogenic Feed Additives Manufacturer", "description": "Discover Nutranovel Additives' science-backed phytogenic feed additives for poultry, cattle, swine and aquaculture. Explore our solutions. Enquire today!", "path": "/"});

export default async function HomePage() {
  const products = await getProducts();
  const s = await getSettings();
  preload("/assets/img/hero-hen-sunrise.jpg", { as: 'image' });
  return (
    <>
    <JsonLd data={homeSchema(s)} />
    <Shell active="Home" home loader toast scripts={["home", "news"]}
      afterToTop={<>
      <LeadDialog />
      </>}>
      <main id="main">
        <section className="hero" id="top">
          <div className="hero__media" aria-hidden="true">
            <div className="hero__blob">
              <img src="/assets/img/hero-hen-sunrise.jpg" alt="Natural Poultry Nutrition and Phytogenic Innovation by Nutranovel Additives" />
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
        <Featured products={products} />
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
                <h3 className="kicker kicker--l">Our Vision</h3>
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
                <h3 className="kicker">Our Mission</h3>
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
    </>
  );
}
