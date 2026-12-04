import Shell from '../../components/Shell';
import { pageMeta } from '../../lib/seo';
import '../../styles/about.css';
import { preload } from 'react-dom';
import { getSettings } from '../../lib/settings';

export const metadata = pageMeta({"title": "Careers — Nutranovel Additives", "description": "At Nutranovel, we constantly look for individuals with scientific curiosity, professional skills and a commitment to innovation.", "path": "/careers"});

export default async function CareersPage() {
  const s = await getSettings();
  preload("/assets/img/rd-lab.jpg", { as: 'image' });
  return (
    <Shell pageClass="about-page careers-page" active="About Us" toast scripts={["chrome", "about", "news"]}>
      <main id="main">
        <section className="abh abh--sub" id="top" data-hero>
          <div className="abh__media" aria-hidden="true">
            <img src="/assets/img/rd-lab.jpg" alt="" />
          </div>
          <div className="abh__shade" aria-hidden="true" />
          <div className="wrap abh__grid">
            <div className="abh__copy">
              <nav className="abh__crumbs up" style={{ "--d": "1" }} aria-label="Breadcrumb">
                <a href="/">Home</a>
                <span aria-hidden="true">/</span>
                <a href="/about-us">About Us</a>
                <span aria-hidden="true">/</span>
                <span>Careers</span>
              </nav>
              <p className="kicker kicker--l abh__kick up" style={{ "--d": "2" }}>Careers</p>
              <h1 className="abh__title up" style={{ "--d": "3" }}>
                Be Part of Innovation in{" "}
                <span className="tint">Animal Health and Nutrition</span>
              </h1>
              <div className="abh__ctas up" style={{ "--d": "4" }}>
                <a className="btn btn--leaf" href={`mailto:${s.hrEmail}?subject=Career%20Enquiry`}>
                  Share Your CV{" "}
                  <svg className="ic ic--sm">
                    <use href="#i-mail" />
                  </svg>
                </a>
                {" "}
                <a className="btn btn--glass" href="#careers">
                  For career enquiries{" "}
                  <svg className="ic ic--sm">
                    <use href="#i-down" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </section>
        <section className="sec car car--page" id="careers">
          <div className="wrap">
            <div className="car__card rv">
              <div className="car__glow" aria-hidden="true" />
              <div className="car__copy">
                <p>
                  At Nutranovel, we constantly look for individuals with scientific curiosity, professional skills and a commitment to innovation. If you are interested in contributing to the fast-growing fields of phytogenic solutions, animal nutrition and the poultry/livestock industry, please share your CVs at{" "}
                  <a href={`mailto:${s.hrEmail}`}>{s.hrEmail}</a>
                </p>
                <p>
                  We offer exciting opportunities for those who are keen to develop meaningful industry solutions through their technical knowledge and collaborative approach.
                </p>
              </div>
              <div className="car__box">
                <span className="car__ic" aria-hidden="true">
                  <svg>
                    <use href="#x-case" />
                  </svg>
                </span>
                <p className="car__lbl">For career enquiries:</p>
                <p className="car__mail">
                  Email:{" "}
                  <a href={`mailto:${s.hrEmail}`}>{s.hrEmail}</a>
                </p>
                <div className="car__ctas">
                  <a className="btn btn--leaf" href={`mailto:${s.hrEmail}?subject=Career%20Enquiry`}>
                    Share Your CV{" "}
                    <svg className="ic ic--sm">
                      <use href="#i-mail" />
                    </svg>
                  </a>
                  {" "}
                  <button type="button" className="btn btn--glass" id="copyMail" data-mail={`${s.hrEmail}`}>
                    <svg className="ic ic--sm">
                      <use href="#x-copy" />
                    </svg>
                    Copy Email
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Shell>
  );
}
