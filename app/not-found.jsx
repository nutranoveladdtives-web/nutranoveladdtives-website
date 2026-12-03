import Shell from '../components/Shell';
import { pageMeta } from '../lib/seo';

export const viewport = { themeColor: '#0B3A33' };
export const metadata = pageMeta({"title": "Page not found — Nutranovel Additives", "description": "The page you were looking for could not be found.", "path": "/404", "robots": "noindex"});

export default function NotFound() {
  return (
    <Shell pageClass="nf-page" noToTop toast scripts={["chrome", "news"]}>
      <main id="main">
        <section className="nf" id="top">
          <div className="wrap nf__in">
            <p className="nf__code" aria-hidden="true">404</p>
            <h1 className="nf__h">This page has wandered off the farm.</h1>
            <p className="nf__p">The link may be old or mistyped. Try one of these instead:</p>
            <div className="nf__ctas">
              <a className="btn btn--solid" href="/">
                Go to Home{" "}
                <svg className="ic ic--sm">
                  <use href="#i-arrow" />
                </svg>
              </a>
              {" "}
              <a className="btn btn--line" href="/solutions">Browse Solutions</a>
              {" "}
              <a className="btn btn--line" href="mailto:sales@nutranovel.com">Contact Sales</a>
            </div>
          </div>
        </section>
      </main>
    </Shell>
  );
}
