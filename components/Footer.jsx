import { getSettings, tel } from '../lib/settings';
/* Site footer (newsletter, links, contact). */
export default async function Footer() {
  const s = await getSettings();
  return (
    <footer className="ftr">
      <div className="ftr__glow" aria-hidden="true" />
      <div className="wrap">
        <div className="ftr__top">
          <div className="ftr__brand">
            <a className="ftr__logo" href="/" aria-label="Nutranovel Additives — back to top">
              <span className="brand__crop brand__crop--lg">
                <img src="/assets/img/logo.png" alt="Nutranovel Additives Official Logo – Phytogenic Feed Additives and Animal Nutrition Solutions" width="600" height="378" />
              </span>
            </a>
            <p className="ftr__tag">Additives that express naturally</p>
            <div className="ftr__socials">
              <a className="ftr__social" href={s.linkedin} target="_blank" rel="noopener" aria-label="Nutranovel on LinkedIn">
                <svg className="ic">
                  <use href="#i-linkedin" />
                </svg>
              </a>
              {" "}
              <a className="ftr__social" href={`mailto:${s.salesEmail}`} aria-label="Email Nutranovel">
                <svg className="ic">
                  <use href="#i-mail" />
                </svg>
              </a>
              {" "}
              <a className="ftr__social" href={tel(s.phone)} aria-label="Call Nutranovel">
                <svg className="ic">
                  <use href="#i-phone" />
                </svg>
              </a>
              {" "}
              <a className="ftr__social" href="#" data-todo="youtube" aria-label="Nutranovel on YouTube">
                <svg className="ic">
                  <use href="#i-youtube" />
                </svg>
              </a>
            </div>
          </div>
          <form className="news" id="news" noValidate>
            <label htmlFor="nlEmail" className="news__t">Product Updates</label>
            <p className="news__sub">New solutions, trial results and research — straight to your inbox.</p>
            <div className="news__field">
              <svg className="ic ic--sm news__mail" aria-hidden="true">
                <use href="#i-mail" />
              </svg>
              {" "}
              <input id="nlEmail" type="email" placeholder="Your email address" autoComplete="email" required />
              {" "}
              <button className="btn btn--solid btn--sm" type="submit">
                Join{" "}
                <svg className="ic ic--sm">
                  <use href="#i-arrow" />
                </svg>
              </button>
            </div>
            <p className="news__msg" id="newsMsg" role="status">No spam. Unsubscribe anytime.</p>
          </form>
        </div>
        <div className="ftr__cols">
          <div className="ftr__col">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <a href="/solutions">Solutions</a>
              </li>
              <li>
                <a href="/distribution-network">Distribution Network</a>
              </li>
              <li>
                <a href="/about-us">About Us</a>
              </li>
              <li>
                <a href={`mailto:${s.salesEmail}`}>Reach Us</a>
              </li>
            </ul>
          </div>
          <div className="ftr__col">
            <h4>Knowledge Hub</h4>
            <ul>
              <li>
                <a href="/scientific-publications">Scientific Publication</a>
              </li>
              <li>
                <a href="/blog">Blog</a>
              </li>
              <li>
                <a href="/posters">Posters</a>
              </li>
            </ul>
          </div>
          <div className="ftr__col">
            <h4>Useful Links</h4>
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
                <a href="/disclaimer">Disclaimer</a>
              </li>
            </ul>
          </div>
          <div className="ftr__col ftr__contact">
            <h4>Get in Touch</h4>
            <ul>
              <li>
                <span className="ftr__chip">
                  <svg className="ic ic--sm">
                    <use href="#i-pin" />
                  </svg>
                </span>
                <span>{s.address}</span>
              </li>
              <li>
                <span className="ftr__chip">
                  <svg className="ic ic--sm">
                    <use href="#i-mail" />
                  </svg>
                </span>
                <a href={`mailto:${s.salesEmail}`}>{s.salesEmail}</a>
              </li>
            </ul>
          </div>
        </div>
        <svg className="ftr__mark-fx" width="0" height="0" aria-hidden="true">
          <filter id="markOutline" x="-2%" y="-10%" width="104%" height="120%">
            <feMorphology in="SourceAlpha" operator="dilate" radius="1.5" result="grow" />
            <feComposite in="grow" in2="SourceAlpha" operator="out" result="ring" />
            <feFlood floodColor="#80D9BD" floodOpacity=".6" />
            <feComposite in2="ring" operator="in" />
          </filter>
        </svg>
        <p className="ftr__mark" aria-hidden="true">
          <span className="ftr__mark-fill" />
          <span className="ftr__mark-line">
            <i />
          </span>
        </p>
        <div className="ftr__bot">
          <div className="ftr__copy">
            <p>
              ©{" "}
              <span id="yr">2026</span>
              {" "}Nutranovel Additives Pvt Ltd. All rights reserved.
            </p>
          </div>
          <nav className="ftr__legal" aria-label="Legal">
            <a href="/privacy-policy">Privacy Policy</a>
            {" "}
            <a href="/terms-and-conditions">Terms &amp; Conditions</a>
            {" "}
            <a href="/cookie-policy">Cookie Policy</a>
            {" "}
            <a href="/disclaimer">Disclaimer</a>
          </nav>
          <p className="ftr__credit">
            Designed by{" "}
            <a href="https://syspree.com" target="_blank" rel="noopener">Syspree Digital</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
