import Shell from '../../components/Shell';
import { pageMeta } from '../../lib/seo';
import { getSettings } from '../../lib/settings';

export const metadata = pageMeta({"title": "Cookie Policy — Nutranovel Additives", "description": "What cookies we use and how you can control them.", "path": "/cookie-policy"});

export default async function CookiePolicyPage() {
  const s = await getSettings();
  return (
    <Shell pageClass="legal-page" legal scripts={["news"]}>
      <main id="main">
        <section className="legal__hero">
          <div className="wrap">
            <nav className="legal__crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span aria-hidden="true">/</span>
              <span>Cookie Policy</span>
            </nav>
            <h1>Cookie Policy</h1>
            <p>What cookies we use and how you can control them.</p>
            <p className="legal__meta">Last updated: 12 October 2026</p>
          </div>
        </section>
        <div className="wrap legal">
          <aside className="legal__side">
            <nav aria-label="On this page">
              <p className="legal__label">On this page</p>
              <ol>
                <li>
                  <a href="#what-are-cookies">What are cookies?</a>
                </li>
                <li>
                  <a href="#cookies-we-use">Cookies we use</a>
                </li>
                <li>
                  <a href="#managing-cookies">Managing cookies</a>
                </li>
                <li>
                  <a href="#more-information">More information</a>
                </li>
              </ol>
            </nav>
            <nav aria-label="Legal pages">
              <p className="legal__label">Legal</p>
              <ul>
                <li>
                  <a href="/privacy-policy">Privacy Policy</a>
                </li>
                <li>
                  <a href="/terms-and-conditions">Terms &amp; Conditions</a>
                </li>
                <li>
                  <a href="/cookie-policy" aria-current="page">Cookie Policy</a>
                </li>
                <li>
                  <a href="/disclaimer">Disclaimer</a>
                </li>
              </ul>
            </nav>
          </aside>
          <article className="legal__body">
            <section id="what-are-cookies">
              <h2>What are cookies?</h2>
              <p>
                Cookies are small text files placed on your device when you visit a website. They help the site work, remember your preferences and tell us how the site is used.
              </p>
            </section>
            <section id="cookies-we-use">
              <h2>Cookies we use</h2>
              <ul>
                <li>
                  <strong>Strictly necessary</strong>
                  {" "}— required for the website to function, such as remembering your choices during a visit. These cannot be switched off.
                </li>
                <li>
                  <strong>Analytics</strong>
                  {" "}— help us understand how visitors use the site so we can improve it. Information is collected in aggregate.
                </li>
                <li>
                  <strong>Functional</strong>
                  {" "}— remember preferences such as forms you have started.
                </li>
              </ul>
              <p>We do not use cookies to sell advertising.</p>
            </section>
            <section id="managing-cookies">
              <h2>Managing cookies</h2>
              <p>
                You can block or delete cookies through your browser settings. Blocking some cookies may affect how the website works. Most browsers also let you browse in a private mode that clears cookies when you close the window.
              </p>
            </section>
            <section id="more-information">
              <h2>More information</h2>
              <p>
                For details on how we handle personal data, see our{" "}
                <a href="/privacy-policy">Privacy Policy</a>
                , or contact us at{" "}
                <a href={`mailto:${s.salesEmail}`}>{s.salesEmail}</a>
                .
              </p>
            </section>
          </article>
        </div>
      </main>
    </Shell>
  );
}
