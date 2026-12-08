import Shell from '../../components/Shell';
import ExpertCta from '../../components/ExpertCta';
import { pageMeta } from '../../lib/seo';
import '../../styles/pubs.css';
import { preload } from 'react-dom';
import { getPublications } from '../../lib/research';

export const viewport = { themeColor: '#0B3A33' };
export const metadata = pageMeta({"title": "Scientific Publications & Research | Nutranovel", "description": "Explore Nutranovel Additives' scientific publications on phytogenic feed additives, poultry gut health, heat stress and animal nutrition. Read our research!", "path": "/scientific-publications"});

export default async function ScientificPublicationsPage() {
  const pubs = await getPublications();
  const journals = [...new Set(pubs.map(p => p.journal))];
  const years = [...new Set(pubs.map(p => p.year))].sort((a, b) => b - a);
  const span = years.length > 1 ? `${years.at(-1)}–${years[0]}` : String(years[0] || '');
  preload("/assets/img/rd-lab.jpg", { as: 'image' });
  return (
    <Shell pageClass="sp-page" active="Knowledge Hub" toast scripts={["chrome", "pubs", "news"]}
      afterToTop={<>
      <dialog className="lead" id="lead" aria-labelledby="leadTitle">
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
          <h3 className="lead__t" id="leadTitle">Request the Full Paper</h3>
          <p className="lead__doc" id="leadDoc" />
          <p className="lead__sub">Share a few details and we’ll email you the PDF of this paper.</p>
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
            Email Me the Paper{" "}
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
      </>}>
      <main id="main">
        <section className="sph" id="top" data-hero>
          <img className="sph__img" src="/assets/img/rd-lab.jpg" alt="Nutranovel Additives Research and Development Laboratory for Phytogenic Feed Additive Innovation" />
          {" "}
          <span className="sph__shade" aria-hidden="true" />
          <div className="wrap sph__in">
            <div className="sph__copy">
              <nav className="sp-crumbs up" style={{ "--d": "1" }} aria-label="Breadcrumb">
                <a href="/">Home</a>
                <span aria-hidden="true">/</span>
                <a href="/scientific-publications">Knowledge Hub</a>
                <span aria-hidden="true">/</span>
                <span>Scientific Publications</span>
              </nav>
              <p className="sph__kick up" style={{ "--d": "2" }}>
                <span className="sph__ic" aria-hidden="true">
                  <svg>
                    <use href="#sp-atom" />
                  </svg>
                </span>
                Knowledge Hub
              </p>
              <h1 className="sph__h up" style={{ "--d": "3" }}>
                Scientific{" "}
                <span>Publications</span>
              </h1>
              <ul className="sph__stats up" style={{ "--d": "4" }}>
                <li>
                  <b>{pubs.length}</b>
                  <span>Publications</span>
                </li>
                <li>
                  <b>{journals.length}</b>
                  <span>Journals</span>
                </li>
                <li>
                  <b>{span}</b>
                  <span>Years</span>
                </li>
              </ul>
              <div className="sph__ctas up" style={{ "--d": "5" }}>
                <a className="btn btn--leaf" href="#publications">
                  Browse Publications{" "}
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
              <p className="sph__more up" style={{ "--d": "6" }}>
                More from the Knowledge Hub:{" "}
                <a href="/blog">Blog</a>
                <a href="/posters">Posters</a>
              </p>
            </div>
            <aside className="sph__panel up" style={{ "--d": "4" }} aria-label="Journals">
              <p className="sph__ph">
                <svg>
                  <use href="#sp-journal" />
                </svg>
                Published in
              </p>
              <ul className="sph__j">
                {journals.map(j => <li key={j}>{j}</li>)}
              </ul>
            </aside>
          </div>
          <svg className="sph__wave" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 70C180 30 360 30 540 62s360 50 540 18S1320 20 1440 44V120H0z" />
          </svg>
        </section>
        <section className="spl" id="publications">
          <div className="wrap">
            <div className="spf rv" role="group" aria-label="Filter by year">
              <button type="button" className="is-on" aria-pressed="true" data-y="all">
                All{" "}
                <i>{pubs.length}</i>
              </button>
              {years.map(y => (
                <button type="button" aria-pressed="false" data-y={y} key={y}>
                  {y}{" "}
                  <i>{pubs.filter(p => p.year === y).length}</i>
                </button>
              ))}
            </div>
            <div className="spl__list" id="spList">
              {pubs.map((p, i) => (
                <article className={`spc spc--${i % 2 ? 'r' : 'l'} rv`} data-year={p.year} key={p.file}>
                  <figure className="spc__pic">
                    <img src={p.src} alt={p.alt} loading="lazy" />
                  </figure>
                  <div className="spc__card">
                    <span className="spc__yr" aria-label={`Published ${p.year}`}>
                      <b>{String(p.year).slice(0, 2)}</b>
                      <b>{String(p.year).slice(2)}</b>
                    </span>
                    <p className="spc__j">
                      <svg>
                        <use href="#sp-journal" />
                      </svg>
                      {p.journal}
                    </p>
                    <h2 className="spc__t">
                      <button type="button" data-lead={p.title} data-file={p.path}>
                        {p.title}
                      </button>
                    </h2>
                    <p className="spc__a">
                      <svg>
                        <use href="#sp-people" />
                      </svg>
                      {p.authors}
                    </p>
                    <i className="spc__rule" aria-hidden="true" />
                    {p.keywords.length > 0 && (
                      <ul className="spc__tags" aria-label="Keywords">
                        {p.keywords.map(k => (
                          <li key={k}>
                            <button type="button" data-lead={p.title} data-file={p.path}>
                              #{k.replace(/^#/, '')}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                    <button className="spc__get" type="button" data-lead={p.title} data-file={p.path} aria-label={`Request the full paper: ${p.journal} (${p.year})`}>
                      <svg>
                        <use href="#sp-mail" />
                      </svg>
                      Request Full Paper
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <ExpertCta id="help" />
      </main>
    </Shell>
  );
}
