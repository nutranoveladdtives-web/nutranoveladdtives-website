import Shell from '../../components/Shell';
import { pageMeta } from '../../lib/seo';
import { getSettings } from '../../lib/settings';

export const metadata = pageMeta({"title": "Terms & Conditions — Nutranovel Additives", "description": "The terms that apply when you use the Nutranovel website.", "path": "/terms-and-conditions"});

export default async function TermsAndConditionsPage() {
  const s = await getSettings();
  return (
    <Shell pageClass="legal-page" legal scripts={["news"]}>
      <main id="main">
        <section className="legal__hero">
          <div className="wrap">
            <nav className="legal__crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span aria-hidden="true">/</span>
              <span>Terms &amp; Conditions</span>
            </nav>
            <h1>Terms &amp; Conditions</h1>
            <p>The terms that apply when you use the Nutranovel website.</p>
            <p className="legal__meta">Last updated: 12 October 2026</p>
          </div>
        </section>
        <div className="wrap legal">
          <aside className="legal__side">
            <nav aria-label="On this page">
              <p className="legal__label">On this page</p>
              <ol>
                <li>
                  <a href="#acceptance-of-terms">Acceptance of terms</a>
                </li>
                <li>
                  <a href="#use-of-the-website">Use of the website</a>
                </li>
                <li>
                  <a href="#product-information">Product information</a>
                </li>
                <li>
                  <a href="#intellectual-property">Intellectual property</a>
                </li>
                <li>
                  <a href="#third-party-links">Third-party links</a>
                </li>
                <li>
                  <a href="#limitation-of-liability">Limitation of liability</a>
                </li>
                <li>
                  <a href="#governing-law">Governing law</a>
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
                  <a href="/terms-and-conditions" aria-current="page">Terms &amp; Conditions</a>
                </li>
                <li>
                  <a href="/cookie-policy">Cookie Policy</a>
                </li>
                <li>
                  <a href="/disclaimer">Disclaimer</a>
                </li>
              </ul>
            </nav>
          </aside>
          <article className="legal__body">
            <section id="acceptance-of-terms">
              <h2>Acceptance of terms</h2>
              <p>
                By accessing or using this website you agree to these terms. If you do not agree, please do not use the website. The website is operated by Nutranovel Additives Pvt Ltd.
              </p>
            </section>
            <section id="use-of-the-website">
              <h2>Use of the website</h2>
              <p>
                You may use this website for lawful purposes only. You must not misuse it, attempt to gain unauthorised access, interfere with its operation, or use automated means to collect content without our permission.
              </p>
            </section>
            <section id="product-information">
              <h2>Product information</h2>
              <p>
                Product descriptions, specifications, dosages and trial results on this website are provided for general information for the animal-nutrition industry. They are not an offer for sale. Recommendations should be confirmed with our technical team for your specific species, feed formulation and local regulations.
              </p>
            </section>
            <section id="intellectual-property">
              <h2>Intellectual property</h2>
              <p>
                All content on this website — including text, graphics, logos, product names, images and research material — is owned by or licensed to Nutranovel and protected by intellectual-property laws. You may not reproduce, distribute or modify it without our prior written consent.
              </p>
            </section>
            <section id="third-party-links">
              <h2>Third-party links</h2>
              <p>
                This website may link to external sites. We are not responsible for their content, policies or practices, and a link does not imply endorsement.
              </p>
            </section>
            <section id="limitation-of-liability">
              <h2>Limitation of liability</h2>
              <p>
                To the fullest extent permitted by law, Nutranovel is not liable for any indirect or consequential loss arising from your use of, or inability to use, this website or reliance on its content.
              </p>
            </section>
            <section id="governing-law">
              <h2>Governing law</h2>
              <p>
                These terms are governed by the laws of India. Any disputes are subject to the exclusive jurisdiction of the courts of Mumbai, Maharashtra.
              </p>
            </section>
            <section id="contact">
              <h2>Contact</h2>
              <p>
                Questions about these terms can be sent to{" "}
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
