import Shell from '../../components/Shell';
import { pageMeta } from '../../lib/seo';

export const metadata = pageMeta({"title": "Research & Development — Nutranovel Additives", "description": "Research trials, scientific posters, publications and insights behind Nutranovel's phytogenic feed-additive solutions.", "path": "/research-and-development"});

export default function ResearchAndDevelopmentPage() {
  return (
    <Shell pageClass="rd-page" legal toast scripts={["research", "news"]}>
      <main id="main">
        <section className="legal__hero">
          <div className="wrap">
            <nav className="legal__crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span aria-hidden="true">/</span>
              <span>Research &amp; Development</span>
            </nav>
            <h1>Research &amp; Development</h1>
            <p>In vitro and field trials, scientific posters and publications behind every Nutranovel formulation.</p>
          </div>
        </section>
        <section className="sec research" id="research">
          <div className="wrap">
            <div className="rd">
              <div className="rd__intro">
                <p className="kicker">Research &amp; Development</p>
                <h2 className="h2">
                  Driven by Research.{" "}
                  <span className="tint">Proven in the Field.</span>
                </h2>
                <ul className="rd__points">
                  <li>
                    <svg className="ic">
                      <use href="#i-arrow" />
                    </svg>
                    <div>
                      <h3>Trial Research</h3>
                      <p>In vitro and field research trials that shape how our formulations are developed and applied.</p>
                    </div>
                  </li>
                  <li>
                    <svg className="ic">
                      <use href="#i-arrow" />
                    </svg>
                    <div>
                      <h3>Posters</h3>
                      <p>
                        Featured on{" "}
                        <strong>GA</strong>
                        {" "}&amp;{" "}
                        <strong>Livestock &amp; Poultry</strong>
                        .
                      </p>
                    </div>
                  </li>
                </ul>
                <figure className="rd__img">
                  <img src="/assets/img/rd-lab.jpg" alt="Laboratory bench with research equipment" loading="lazy" />
                </figure>
              </div>
              <div className="rd__lib">
                <div className="rtabs" role="tablist" aria-label="Research library">
                  <button role="tab" aria-selected="true" className="is-on" data-k="trials">Research Trial</button>
                  {" "}
                  <button role="tab" aria-selected="false" data-k="blog">Blog</button>
                  {" "}
                  <button role="tab" aria-selected="false" data-k="posters">Posters</button>
                  {" "}
                  <button role="tab" aria-selected="false" data-k="articles">Article Publish</button>
                  {" "}
                  <i className="rtabs__ind" aria-hidden="true" />
                </div>
                <div className="rlist" id="rList" role="tabpanel" aria-live="polite" />
                <a className="link" href="#research">
                  View all research{" "}
                  <svg className="ic ic--sm">
                    <use href="#i-arrow" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Shell>
  );
}
