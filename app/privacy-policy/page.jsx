import Shell from '../../components/Shell';
import { pageMeta } from '../../lib/seo';
import { getSettings } from '../../lib/settings';

export const metadata = pageMeta({"title": "Privacy Policy — Nutranovel Additives", "description": "How we collect, use and protect the information you share with us.", "path": "/privacy-policy"});

export default async function PrivacyPolicyPage() {
  const s = await getSettings();
  return (
    <Shell pageClass="legal-page" legal scripts={["news"]}>
      <main id="main">
        <section className="legal__hero">
          <div className="wrap">
            <nav className="legal__crumbs" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span aria-hidden="true">/</span>
              <span>Privacy Policy</span>
            </nav>
            <h1>Privacy Policy</h1>
            <p>How we collect, use and protect the information you share with us.</p>
            <p className="legal__meta">Last updated: 12 October 2026</p>
          </div>
        </section>
        <div className="wrap legal">
          <aside className="legal__side">
            <nav aria-label="On this page">
              <p className="legal__label">On this page</p>
              <ol>
                <li>
                  <a href="#who-we-are">Who we are</a>
                </li>
                <li>
                  <a href="#information-we-collect">Information we collect</a>
                </li>
                <li>
                  <a href="#how-we-use-it">How we use it</a>
                </li>
                <li>
                  <a href="#sharing-your-information">Sharing your information</a>
                </li>
                <li>
                  <a href="#data-retention">Data retention</a>
                </li>
                <li>
                  <a href="#your-rights">Your rights</a>
                </li>
                <li>
                  <a href="#security">Security</a>
                </li>
                <li>
                  <a href="#changes-to-this-policy">Changes to this policy</a>
                </li>
              </ol>
            </nav>
            <nav aria-label="Legal pages">
              <p className="legal__label">Legal</p>
              <ul>
                <li>
                  <a href="/privacy-policy" aria-current="page">Privacy Policy</a>
                </li>
                <li>
                  <a href="/terms-and-conditions">Terms &amp; Conditions</a>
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
            <section id="who-we-are">
              <h2>Who we are</h2>
              <p>
                This website is operated by Nutranovel Additives Pvt Ltd (“Nutranovel”, “we”, “us”), a manufacturer of phytogenic feed-additive solutions, registered at Babosa Industrial Park, A-8, Building A, B, C, Bhiwandi, Maharashtra 421302, India. This policy explains how we handle personal information collected through this website and related enquiries.
              </p>
            </section>
            <section id="information-we-collect">
              <h2>Information we collect</h2>
              <p>We collect only what we need to respond to you and run the website:</p>
              <ul>
                <li>
                  <strong>Information you give us</strong>
                  {" "}— your name, company, email address, phone number and the content of messages or enquiries you send.
                </li>
                <li>
                  <strong>Newsletter sign-ups</strong>
                  {" "}— the email address you submit for product updates.
                </li>
                <li>
                  <strong>Technical data</strong>
                  {" "}— browser type, device, pages visited and approximate location, collected through cookies and similar technologies (see our{" "}
                  <a href="/cookie-policy">Cookie Policy</a>
                  ).
                </li>
              </ul>
            </section>
            <section id="how-we-use-it">
              <h2>How we use it</h2>
              <ul>
                <li>To answer enquiries, provide quotations and support our customers and distributors.</li>
                <li>To send product updates and research news you have asked for — you can unsubscribe at any time.</li>
                <li>To maintain, secure and improve the website.</li>
                <li>To meet legal, regulatory and accounting obligations.</li>
              </ul>
              <p>We do not sell your personal information.</p>
            </section>
            <section id="sharing-your-information">
              <h2>Sharing your information</h2>
              <p>
                We share information only with service providers who help us operate our business (for example email, hosting and analytics providers), with group companies or authorised distributors where needed to fulfil your request, or where required by law. These parties are bound to protect your data and use it only for the purpose we specify.
              </p>
            </section>
            <section id="data-retention">
              <h2>Data retention</h2>
              <p>
                We keep personal information only for as long as needed for the purposes above, or as required by law. Enquiry records are reviewed periodically and deleted or anonymised when no longer needed.
              </p>
            </section>
            <section id="your-rights">
              <h2>Your rights</h2>
              <p>
                Subject to applicable law, including India’s Digital Personal Data Protection Act, 2023, you may request access to, correction of, or deletion of your personal data, withdraw consent, or raise a grievance. Contact us at{" "}
                <a href={`mailto:${s.salesEmail}`}>{s.salesEmail}</a>
                {" "}and we will respond within a reasonable time.
              </p>
            </section>
            <section id="security">
              <h2>Security</h2>
              <p>
                We use reasonable technical and organisational measures to protect your information. No method of transmission over the internet is completely secure, so we cannot guarantee absolute security.
              </p>
            </section>
            <section id="changes-to-this-policy">
              <h2>Changes to this policy</h2>
              <p>We may update this policy from time to time. The “last updated” date at the top of this page shows when it was last revised.</p>
            </section>
          </article>
        </div>
      </main>
    </Shell>
  );
}
