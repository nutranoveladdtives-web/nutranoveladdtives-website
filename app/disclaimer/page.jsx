import Shell from '../../components/Shell';
import { pageMeta } from '../../lib/seo';
import { getSettings } from '../../lib/settings';

export const metadata = pageMeta({"title": "Disclaimer — Nutranovel Additives", "description": "Important information about the content on this website.", "path": "/disclaimer"});

export default async function DisclaimerPage() {
  const s = await getSettings();
  return (
    <Shell pageClass="legal-page" legal scripts={["news"]}>
      <main id="main">
        <section className="legal__hero">
          <div className="wrap">
            <nav className="legal__crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span aria-hidden="true">/</span>
              <span>Disclaimer</span>
            </nav>
            <h1>Disclaimer</h1>
            <p>Important information about the content on this website.</p>
            <p className="legal__meta">Last updated: 12 October 2026</p>
          </div>
        </section>
        <div className="wrap legal">
          <aside className="legal__side">
            <nav aria-label="On this page">
              <p className="legal__label">On this page</p>
              <ol>
                <li>
                  <a href="#general-information">General information</a>
                </li>
                <li>
                  <a href="#not-veterinary-advice">Not veterinary advice</a>
                </li>
                <li>
                  <a href="#research-and-trial-results">Research and trial results</a>
                </li>
                <li>
                  <a href="#regulatory-status">Regulatory status</a>
                </li>
                <li>
                  <a href="#contact">Contact</a>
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
                  <a href="/cookie-policy">Cookie Policy</a>
                </li>
                <li>
                  <a href="/disclaimer" aria-current="page">Disclaimer</a>
                </li>
              </ul>
            </nav>
          </aside>
          <article className="legal__body">
            <section id="general-information">
              <h2>General information</h2>
              <p>
                The content on this website is provided for general information about Nutranovel and its phytogenic feed-additive solutions. While we work to keep it accurate and up to date, we make no warranties about its completeness or suitability for any particular purpose.
              </p>
            </section>
            <section id="not-veterinary-advice">
              <h2>Not veterinary advice</h2>
              <p>
                Information on this website is not a substitute for advice from a qualified veterinarian or animal nutritionist. Feeding programmes should be designed and supervised by qualified professionals and comply with local regulations.
              </p>
            </section>
            <section id="research-and-trial-results">
              <h2>Research and trial results</h2>
              <p>
                Trial results, publications and posters reflect specific study conditions. Results in the field can vary depending on species, management, feed composition, health status and environment.
              </p>
            </section>
            <section id="regulatory-status">
              <h2>Regulatory status</h2>
              <p>
                Product availability and approved claims may differ between countries. Please contact us to confirm the regulatory status of a product in your market.
              </p>
            </section>
            <section id="contact">
              <h2>Contact</h2>
              <p>
                If you have questions about this disclaimer, contact us at{" "}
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
