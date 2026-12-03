import Shell from '../../components/Shell';
import { pageMeta } from '../../lib/seo';
import '../../styles/about.css';
import { preload } from 'react-dom';

export const metadata = pageMeta({"title": "Our Locations — Nutranovel Additives", "description": "Nutranovel operates manufacturing facilities in Bhiwandi and Ambernath, with its corporate office located in Thane, Maharashtra, India.", "path": "/locations"});

export default function LocationsPage() {
  preload("/assets/img/dn/containers.jpg", { as: 'image' });
  return (
    <Shell pageClass="about-page locations-page" active="About Us" toast scripts={["chrome", "about", "news"]}>
      <main id="main">
        <section className="abh abh--sub" id="top" data-hero>
          <div className="abh__media" aria-hidden="true">
            <img src="/assets/img/dn/containers.jpg" alt="" />
          </div>
          <div className="abh__shade" aria-hidden="true" />
          <div className="wrap abh__grid">
            <div className="abh__copy">
              <nav className="abh__crumbs up" style={{ "--d": "1" }} aria-label="Breadcrumb">
                <a href="/">Home</a>
                <span aria-hidden="true">/</span>
                <a href="/about-us">About Us</a>
                <span aria-hidden="true">/</span>
                <span>Our Locations</span>
              </nav>
              <p className="kicker kicker--l abh__kick up" style={{ "--d": "2" }}>About Us</p>
              <h1 className="abh__title up" style={{ "--d": "3" }}>
                Our{" "}
                <span className="tint">Locations</span>
              </h1>
              <p className="abh__lead up" style={{ "--d": "4" }}>
                Nutranovel operates manufacturing facilities in Bhiwandi and Ambernath, with its corporate office located in Thane, Maharashtra, India.
              </p>
              <ul className="abh__facts up" style={{ "--d": "5" }} aria-label="Our locations">
                <li>
                  <a href="#locations" data-loc="0">
                    <span className="abh__ic">
                      <svg>
                        <use href="#x-factory" />
                      </svg>
                    </span>
                    <div>
                      <b>Bhiwandi</b>
                      <span>Manufacturing Facility</span>
                    </div>
                  </a>
                </li>
                <li>
                  <a href="#locations" data-loc="1">
                    <span className="abh__ic">
                      <svg>
                        <use href="#x-factory" />
                      </svg>
                    </span>
                    <div>
                      <b>Ambernath</b>
                      <span>Manufacturing Facility</span>
                    </div>
                  </a>
                </li>
                <li>
                  <a href="#locations" data-loc="2">
                    <span className="abh__ic">
                      <svg>
                        <use href="#x-building" />
                      </svg>
                    </span>
                    <div>
                      <b>Thane</b>
                      <span>Corporate Office</span>
                    </div>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section className="sec loc loc--page" id="locations">
          <div className="wrap">
            <div className="loc__grid">
              <div className="loc__list" role="tablist" aria-label="Nutranovel locations">
                <h2 className="loc__grp rv">Manufacturing Facility</h2>
                <div className="loc__card rv is-on" role="tab" tabIndex="0" aria-selected="true" aria-controls="locMap" data-q="Babosa Industrial Park, Sonale, Bhiwandi, Maharashtra 421302">
                  <span className="loc__ic">
                    <svg>
                      <use href="#x-factory" />
                    </svg>
                  </span>
                  <div>
                    <span className="loc__city">Bhiwandi</span>
                    <h3>Nutranovel – Manufacturing Unit</h3>
                    <p>Building No. A8, Unit No. ABC, Babosa Industrial Park, Sonale, Bhiwandi, Maharashtra – 421302, India.</p>
                    <a className="loc__link" href="https://share.google/McYEeGPtbrQt7Zusn" target="_blank" rel="noopener">
                      View Location on Google Maps{" "}
                      <svg className="ic ic--sm">
                        <use href="#i-arrow" />
                      </svg>
                    </a>
                  </div>
                </div>
                <div className="loc__card rv" role="tab" tabIndex="-1" aria-selected="false" aria-controls="locMap" data-q="Konark Business Park, Ambernath West MIDC, Kalyan-Badlapur Road, Maharashtra 421505">
                  <span className="loc__ic">
                    <svg>
                      <use href="#x-factory" />
                    </svg>
                  </span>
                  <div>
                    <span className="loc__city">Ambernath</span>
                    <p>
                      Plot No. 28/18 Konark Business Park, Ambernath (W) MIDC, Ladi Naka, Kalyan-Badlapur Road, Mauje Morivali and Chikhloli, Taluka Ambernath, District Thane, Maharashtra - 421505
                    </p>
                    <a className="loc__link" href={"https://www.google.com/maps/search/?api=1&query=Konark+Business+Park+Ambernath+MIDC+Maharashtra+421505"} target="_blank" rel="noopener">
                      View Location on Google Maps{" "}
                      <svg className="ic ic--sm">
                        <use href="#i-arrow" />
                      </svg>
                    </a>
                  </div>
                </div>
                <h2 className="loc__grp rv">Corporate Office</h2>
                <div className="loc__card rv" role="tab" tabIndex="-1" aria-selected="false" aria-controls="locMap" data-q="NUTRANOVEL ADDITIVES, Kolshet Rd, Sandoz Baug, Thane West, Maharashtra 400607">
                  <span className="loc__ic">
                    <svg>
                      <use href="#x-building" />
                    </svg>
                  </span>
                  <div>
                    <span className="loc__city">Thane</span>
                    <h3>Nutranovel – Corporate Office</h3>
                    <p>1213A, Lodha Supremus, Tower B, District 2, Kolshet Industrial Area, Thane West, Maharashtra – 400607, India.</p>
                    <a className="loc__link" href="https://share.google/bm09IP1P6SPVBDirV" target="_blank" rel="noopener">
                      View Location on Google Maps{" "}
                      <svg className="ic ic--sm">
                        <use href="#i-arrow" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
              <div className="loc__map rv" id="locMap" role="tabpanel">
                <iframe id="locFrame" title="Map: Nutranovel – Manufacturing Unit, Bhiwandi" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={"https://maps.google.com/maps?q=Babosa%20Industrial%20Park%2C%20Sonale%2C%20Bhiwandi%2C%20Maharashtra%20421302&z=14&output=embed"} />
                <span className="loc__pin" id="locPin">
                  <svg className="ic ic--sm">
                    <use href="#i-pin" />
                  </svg>
                  <b>Bhiwandi</b>
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Shell>
  );
}
