import Shell from '../../components/Shell';
import ExpertCta from '../../components/ExpertCta';
import { pageMeta } from '../../lib/seo';
import '../../styles/pubs.css';
import '../../styles/posters.css';

export const viewport = { themeColor: '#0B3A33' };
export const metadata = pageMeta({"title": "Posters — Knowledge Hub — Nutranovel Additives", "description": "Nutranovel Additives features in trade magazines and at livestock and poultry events.", "path": "/posters"});

export default function PostersPage() {
  return (
    <Shell pageClass="sp-page ps-page" active="Knowledge Hub" toast scripts={["chrome", "pubs", "news"]}
      afterToTop={<>
      <dialog className="lead" id="lead" data-what="magazine" aria-labelledby="leadTitle">
        <button className="icon-btn lead__x" type="button" data-lead-close aria-label="Close">
          <svg className="ic">
            <use href="#i-close" />
          </svg>
        </button>
        <form className="lead__step" id="leadForm" noValidate>
          <span className="lead__ic" aria-hidden="true">
            <svg className="ic">
              <use href="#sp-mail" />
            </svg>
          </span>
          <h3 className="lead__t" id="leadTitle">View the Advertisement</h3>
          <p className="lead__doc" id="leadDoc" />
          <p className="lead__sub">Share a few details and we’ll email you the PDF of the magazine.</p>
          <div className="lead__grid">
            <label className="lead__f">
              <span>
                Name
                <i>*</i>
              </span>
              <input name="name" type="text" autoComplete="name" required maxLength="100" />
              <small>Please enter your name.</small>
            </label>
            {" "}
            <label className="lead__f">
              <span>
                Email
                <i>*</i>
              </span>
              <input name="email" type="email" autoComplete="email" required maxLength="150" />
              <small>Please enter a valid email address.</small>
            </label>
            {" "}
            <label className="lead__f">
              <span>Phone Number</span>
              <input name="phone" type="tel" autoComplete="tel" maxLength="20" inputMode="tel" />
              <small>Please enter a valid phone number.</small>
            </label>
            {" "}
            <label className="lead__f">
              <span>Company Name</span>
              <input name="company" type="text" autoComplete="organization" maxLength="120" />
            </label>
            {" "}
            <label className="lead__hp" aria-hidden="true">
              Website
              <input name="website" type="text" tabIndex="-1" autoComplete="off" />
            </label>
          </div>
          <button className="btn btn--solid btn--block" type="submit">
            Email Me the Magazine{" "}
            <svg className="ic ic--sm">
              <use href="#i-arrow" />
            </svg>
          </button>
          <p className="lead__note">
            We respect your privacy. Read our{" "}
            <a href="/privacy-policy">Privacy Policy</a>
            .
          </p>
        </form>
        <div className="lead__step lead__done" id="leadDone" hidden>
          <span className="lead__ic lead__ic--ok" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <h3 className="lead__t">Thank you!</h3>
          <p className="lead__sub" id="leadMsg">Your download has started.</p>
          <button className="btn btn--line btn--block" type="button" data-lead-close>Close</button>
        </div>
      </dialog>
      <dialog className="pszoom" id="psZoom" aria-label="Advertisement preview">
        <button className="icon-btn pszoom__x" type="button" aria-label="Close">
          <svg className="ic">
            <use href="#i-close" />
          </svg>
        </button>
        <img alt="" />
      </dialog>
      </>}>
      <main id="main">
        <section className="psh" id="top" data-hero>
          <div className="psh__bg" aria-hidden="true">
            <span className="psh__orb psh__orb--a" />
            <span className="psh__orb psh__orb--b" />
            <span className="psh__grid" />
          </div>
          <div className="wrap psh__in">
            <nav className="ps-crumbs up" style={{ "--d": "1" }} aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span aria-hidden="true">/</span>
              <a href="/scientific-publications">Knowledge Hub</a>
              <span aria-hidden="true">/</span>
              <span>Posters</span>
            </nav>
            <h1 className="psh__h up" style={{ "--d": "2" }}>Posters</h1>
            <p className="psh__sub up" style={{ "--d": "3" }}>Featured at GA, Livestock &amp; Poultry</p>
          </div>
        </section>
        <section className="psl" id="posters">
          <div className="wrap">
            <article className="psi rv">
              <div className="psi__stage">
                <figure className="psi__cover">
                  <img src="/assets/img/posters/gulf-agriculture-2025-sep-oct-cover.jpg" alt="Cover of Gulf Agriculture" loading="lazy" />
                </figure>
                <figure className="psi__ad">
                  <button type="button" className="psi__zoom" data-zoom="/assets/img/posters/prokool-gulf-agriculture-ad.jpg" aria-label="Enlarge the advertisement preview">
                    <img src="/assets/img/posters/prokool-gulf-agriculture-ad.jpg" alt="ProKooL advertisement in Gulf Agriculture" loading="lazy" />
                    {" "}
                    <span className="psi__zoomic">
                      <svg>
                        <use href="#ps-zoom" />
                      </svg>
                    </span>
                  </button>
                </figure>
                <span className="psi__yr" aria-label="Published 2025">
                  <b>20</b>
                  <b>25</b>
                </span>
              </div>
              <div className="psi__card">
                <p className="psi__kick">
                  <svg>
                    <use href="#ps-mag" />
                  </svg>
                  ISSN 1151-8407
                </p>
                <h2 className="psi__t">
                  <button type="button" data-lead="Gulf Agriculture (September- October 2025) — ProKooL advertisement, page 10" data-file="/assets/docs/papers/gulf-agriculture-2025-sep-oct.pdf">
                    Gulf Agriculture
                  </button>
                </h2>
                <p className="psi__x">ProKooL promotion in an international agricultural trade magazine.</p>
                <div className="psi__pgs">
                  <p className="psi__pg">
                    <svg>
                      <use href="#ps-page" />
                    </svg>
                    Page- 10
                  </p>
                </div>
                <div className="psi__ctas">
                  <button className="psi__get" type="button" data-lead="Gulf Agriculture (September- October 2025) — ProKooL advertisement, page 10" data-file="/assets/docs/papers/gulf-agriculture-2025-sep-oct.pdf">
                    <svg>
                      <use href="#sp-mail" />
                    </svg>
                    View Advertisement
                  </button>
                  {" "}
                  <a className="btn btn--line" href="/prokool">
                    Explore ProKooL®{" "}
                    <svg className="ic ic--sm">
                      <use href="#i-arrow" />
                    </svg>
                  </a>
                </div>
              </div>
            </article>
            <article className="psi rv">
              <div className="psi__stage psi__stage--solo">
                <figure className="psi__ad">
                  <button type="button" className="psi__zoom" data-zoom="/assets/img/posters/lamissure-livestock-poultry-mea-2026.jpg" aria-label="Enlarge the advertisement preview">
                    <img src="/assets/img/posters/lamissure-livestock-poultry-mea-2026.jpg" alt={"Lamissure\u00ae editorial feature in Livestock & Poultry Middle East & Asia"} loading="lazy" />
                    {" "}
                    <span className="psi__zoomic">
                      <svg>
                        <use href="#ps-zoom" />
                      </svg>
                    </span>
                  </button>
                </figure>
                <span className="psi__yr" aria-label="Published 2026">
                  <b>20</b>
                  <b>26</b>
                </span>
              </div>
              <div className="psi__card">
                <h2 className="psi__t">
                  <button type="button" data-lead={"Livestock & Poultry Middle East & Asia (2026) \u2014 ProKooL advertisement, page 9; Lamissure editorial, page 23"} data-file="/assets/docs/papers/livestock-poultry-mea-2026.pdf">
                    Livestock &amp; Poultry Middle East &amp; Asia
                  </button>
                </h2>
                <p className="psi__x">
                  Product advertisement for ProKooL® and Editorial feature on Lamissure® in an international livestock and poultry industry magazine.
                </p>
                <div className="psi__pgs">
                  <p className="psi__pg">
                    <svg>
                      <use href="#ps-page" />
                    </svg>
                    Page- 9
                  </p>
                  <p className="psi__pg">
                    <svg>
                      <use href="#ps-page" />
                    </svg>
                    Page – 23
                  </p>
                </div>
                <div className="psi__ctas">
                  <button className="psi__get" type="button" data-lead={"Livestock & Poultry Middle East & Asia (2026) \u2014 ProKooL advertisement, page 9; Lamissure editorial, page 23"} data-file="/assets/docs/papers/livestock-poultry-mea-2026.pdf">
                    <svg>
                      <use href="#sp-mail" />
                    </svg>
                    View Advertisement
                  </button>
                  {" "}
                  <a className="btn btn--line" href="/lamissure">
                    Explore Lamissure®{" "}
                    <svg className="ic ic--sm">
                      <use href="#i-arrow" />
                    </svg>
                  </a>
                </div>
              </div>
            </article>
          </div>
        </section>
        <ExpertCta id="help" />
      </main>
    </Shell>
  );
}
