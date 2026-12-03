import Shell from '../../components/Shell';
import ExpertCta from '../../components/ExpertCta';
import { pageMeta } from '../../lib/seo';
import '../../styles/pubs.css';
import { preload } from 'react-dom';

export const viewport = { themeColor: '#0B3A33' };
export const metadata = pageMeta({"title": "Scientific Publications — Knowledge Hub — Nutranovel Additives", "description": "Peer-reviewed research papers by the Nutranovel Additives research and development team.", "path": "/scientific-publications"});

export default function ScientificPublicationsPage() {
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
          <img className="sph__img" src="/assets/img/rd-lab.jpg" alt="" aria-hidden="true" />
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
                  <b>5</b>
                  <span>Publications</span>
                </li>
                <li>
                  <b>4</b>
                  <span>Journals</span>
                </li>
                <li>
                  <b>2024–2026</b>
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
                <li>Animal Bioscience</li>
                <li>International Journal of Advanced Biochemistry Research</li>
                <li>Agricultural Science Digest</li>
                <li>International Journal of Poultry Science</li>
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
                <i>5</i>
              </button>
              <button type="button" aria-pressed="false" data-y="2026">
                2026{" "}
                <i>2</i>
              </button>
              <button type="button" aria-pressed="false" data-y="2025">
                2025{" "}
                <i>2</i>
              </button>
              <button type="button" aria-pressed="false" data-y="2024">
                2024{" "}
                <i>1</i>
              </button>
            </div>
            <div className="spl__list" id="spList">
              <article className="spc spc--l rv" data-year="2026">
                <figure className="spc__pic">
                  <img src="/assets/img/pp/lamissureplus-b1.jpg" alt="Bacterial colonies growing in a petri dish" loading="lazy" />
                </figure>
                <div className="spc__card">
                  <span className="spc__yr" aria-label="Published 2026">
                    <b>20</b>
                    <b>26</b>
                  </span>
                  <p className="spc__j">
                    <svg>
                      <use href="#sp-journal" />
                    </svg>
                    Animal Bioscience
                  </p>
                  <h2 className="spc__t">
                    <button type="button" data-lead="Protective and therapeutic efficacy of phytogenic botanical blend and multi-strain probiotic in Avian Pathogenic Escherichia coli-challenged broilers" data-file="/assets/docs/papers/animbio-2026-pbb-apec-broilers.pdf">
                      Protective and therapeutic efficacy of phytogenic botanical blend and multi-strain probiotic in Avian Pathogenic Escherichia coli-challenged broilers
                    </button>
                  </h2>
                  <p className="spc__a">
                    <svg>
                      <use href="#sp-people" />
                    </svg>
                    Guha A. A., Barsinge P. H., Junnuru B. C., Kini A. C.
                  </p>
                  <i className="spc__rule" aria-hidden="true" />
                  <ul className="spc__tags" aria-label="Keywords">
                    <li>
                      <button type="button" data-lead="Protective and therapeutic efficacy of phytogenic botanical blend and multi-strain probiotic in Avian Pathogenic Escherichia coli-challenged broilers" data-file="/assets/docs/papers/animbio-2026-pbb-apec-broilers.pdf">
                        #Avian Pathogenic Escherichia coli
                      </button>
                    </li>
                    <li>
                      <button type="button" data-lead="Protective and therapeutic efficacy of phytogenic botanical blend and multi-strain probiotic in Avian Pathogenic Escherichia coli-challenged broilers" data-file="/assets/docs/papers/animbio-2026-pbb-apec-broilers.pdf">
                        #Broilers
                      </button>
                    </li>
                    <li>
                      <button type="button" data-lead="Protective and therapeutic efficacy of phytogenic botanical blend and multi-strain probiotic in Avian Pathogenic Escherichia coli-challenged broilers" data-file="/assets/docs/papers/animbio-2026-pbb-apec-broilers.pdf">
                        #Growth Performance
                      </button>
                    </li>
                    <li>
                      <button type="button" data-lead="Protective and therapeutic efficacy of phytogenic botanical blend and multi-strain probiotic in Avian Pathogenic Escherichia coli-challenged broilers" data-file="/assets/docs/papers/animbio-2026-pbb-apec-broilers.pdf">
                        #Hematology
                      </button>
                    </li>
                    <li>
                      <button type="button" data-lead="Protective and therapeutic efficacy of phytogenic botanical blend and multi-strain probiotic in Avian Pathogenic Escherichia coli-challenged broilers" data-file="/assets/docs/papers/animbio-2026-pbb-apec-broilers.pdf">
                        #Phytogenic Botanical Blend
                      </button>
                    </li>
                    <li>
                      <button type="button" data-lead="Protective and therapeutic efficacy of phytogenic botanical blend and multi-strain probiotic in Avian Pathogenic Escherichia coli-challenged broilers" data-file="/assets/docs/papers/animbio-2026-pbb-apec-broilers.pdf">
                        #Prophylactic
                      </button>
                    </li>
                  </ul>
                  <button className="spc__get" type="button" data-lead="Protective and therapeutic efficacy of phytogenic botanical blend and multi-strain probiotic in Avian Pathogenic Escherichia coli-challenged broilers" data-file="/assets/docs/papers/animbio-2026-pbb-apec-broilers.pdf" aria-label="Request the full paper: Animal Bioscience (2026)">
                    <svg>
                      <use href="#sp-mail" />
                    </svg>
                    Request Full Paper
                  </button>
                </div>
              </article>
              <article className="spc spc--r rv" data-year="2026">
                <figure className="spc__pic">
                  <img src="/assets/img/pp/lamissureplus-b2.jpg" alt="Researcher examining samples under a microscope" loading="lazy" />
                </figure>
                <div className="spc__card">
                  <span className="spc__yr" aria-label="Published 2026">
                    <b>20</b>
                    <b>26</b>
                  </span>
                  <p className="spc__j">
                    <svg>
                      <use href="#sp-journal" />
                    </svg>
                    International Journal of Advanced Biochemistry Research
                  </p>
                  <h2 className="spc__t">
                    <button type="button" data-lead="Dietary Phytogenic Botanical Blend (PBB) modulates intestinal barrier integrity and histopathological goblet cell–mucin dynamics in broiler" data-file="/assets/docs/papers/ijabr-2026-pbb-intestinal-barrier.pdf">
                      Dietary Phytogenic Botanical Blend (PBB) modulates intestinal barrier integrity and histopathological goblet cell–mucin dynamics in broiler
                    </button>
                  </h2>
                  <p className="spc__a">
                    <svg>
                      <use href="#sp-people" />
                    </svg>
                    Junnuru B. C., Barsinge P. H., Guha A. A., Kini A. C.
                  </p>
                  <i className="spc__rule" aria-hidden="true" />
                  <ul className="spc__tags" aria-label="Keywords">
                    <li>
                      <button type="button" data-lead="Dietary Phytogenic Botanical Blend (PBB) modulates intestinal barrier integrity and histopathological goblet cell–mucin dynamics in broiler" data-file="/assets/docs/papers/ijabr-2026-pbb-intestinal-barrier.pdf">
                        #Phytogenic botanical blend
                      </button>
                    </li>
                    <li>
                      <button type="button" data-lead="Dietary Phytogenic Botanical Blend (PBB) modulates intestinal barrier integrity and histopathological goblet cell–mucin dynamics in broiler" data-file="/assets/docs/papers/ijabr-2026-pbb-intestinal-barrier.pdf">
                        #broiler
                      </button>
                    </li>
                    <li>
                      <button type="button" data-lead="Dietary Phytogenic Botanical Blend (PBB) modulates intestinal barrier integrity and histopathological goblet cell–mucin dynamics in broiler" data-file="/assets/docs/papers/ijabr-2026-pbb-intestinal-barrier.pdf">
                        #conventional synbiotic
                      </button>
                    </li>
                    <li>
                      <button type="button" data-lead="Dietary Phytogenic Botanical Blend (PBB) modulates intestinal barrier integrity and histopathological goblet cell–mucin dynamics in broiler" data-file="/assets/docs/papers/ijabr-2026-pbb-intestinal-barrier.pdf">
                        #mucin
                      </button>
                    </li>
                    <li>
                      <button type="button" data-lead="Dietary Phytogenic Botanical Blend (PBB) modulates intestinal barrier integrity and histopathological goblet cell–mucin dynamics in broiler" data-file="/assets/docs/papers/ijabr-2026-pbb-intestinal-barrier.pdf">
                        #goblet cells
                      </button>
                    </li>
                    <li>
                      <button type="button" data-lead="Dietary Phytogenic Botanical Blend (PBB) modulates intestinal barrier integrity and histopathological goblet cell–mucin dynamics in broiler" data-file="/assets/docs/papers/ijabr-2026-pbb-intestinal-barrier.pdf">
                        #tight junction proteins
                      </button>
                    </li>
                  </ul>
                  <button className="spc__get" type="button" data-lead="Dietary Phytogenic Botanical Blend (PBB) modulates intestinal barrier integrity and histopathological goblet cell–mucin dynamics in broiler" data-file="/assets/docs/papers/ijabr-2026-pbb-intestinal-barrier.pdf" aria-label="Request the full paper: International Journal of Advanced Biochemistry Research (2026)">
                    <svg>
                      <use href="#sp-mail" />
                    </svg>
                    Request Full Paper
                  </button>
                </div>
              </article>
              <article className="spc spc--l rv" data-year="2025">
                <figure className="spc__pic">
                  <img src="/assets/img/pp/lamissure-b1.jpg" alt="Laboratory microscope" loading="lazy" />
                </figure>
                <div className="spc__card">
                  <span className="spc__yr" aria-label="Published 2025">
                    <b>20</b>
                    <b>25</b>
                  </span>
                  <p className="spc__j">
                    <svg>
                      <use href="#sp-journal" />
                    </svg>
                    International Journal of Advanced Biochemistry Research
                  </p>
                  <h2 className="spc__t">
                    <button type="button" data-lead="Efficacy of a bioactive botanical blend in enhancing gut integrity and productivity in broiler" data-file="/assets/docs/papers/ijabr-2025-botanical-blend-gut-integrity.pdf">
                      Efficacy of a bioactive botanical blend in enhancing gut integrity and productivity in broiler
                    </button>
                  </h2>
                  <p className="spc__a">
                    <svg>
                      <use href="#sp-people" />
                    </svg>
                    Barsinge P. H., Guha A. A., Junnuru B. C., Merchant H. T., Kini A. C.
                  </p>
                  <i className="spc__rule" aria-hidden="true" />
                  <ul className="spc__tags" aria-label="Keywords">
                    <li>
                      <button type="button" data-lead="Efficacy of a bioactive botanical blend in enhancing gut integrity and productivity in broiler" data-file="/assets/docs/papers/ijabr-2025-botanical-blend-gut-integrity.pdf">
                        #Bioactive botanical blend
                      </button>
                    </li>
                    <li>
                      <button type="button" data-lead="Efficacy of a bioactive botanical blend in enhancing gut integrity and productivity in broiler" data-file="/assets/docs/papers/ijabr-2025-botanical-blend-gut-integrity.pdf">
                        #standard symbiotic
                      </button>
                    </li>
                    <li>
                      <button type="button" data-lead="Efficacy of a bioactive botanical blend in enhancing gut integrity and productivity in broiler" data-file="/assets/docs/papers/ijabr-2025-botanical-blend-gut-integrity.pdf">
                        #broilers
                      </button>
                    </li>
                    <li>
                      <button type="button" data-lead="Efficacy of a bioactive botanical blend in enhancing gut integrity and productivity in broiler" data-file="/assets/docs/papers/ijabr-2025-botanical-blend-gut-integrity.pdf">
                        #villus height to crypt depth ratio
                      </button>
                    </li>
                    <li>
                      <button type="button" data-lead="Efficacy of a bioactive botanical blend in enhancing gut integrity and productivity in broiler" data-file="/assets/docs/papers/ijabr-2025-botanical-blend-gut-integrity.pdf">
                        #carcass traits
                      </button>
                    </li>
                    <li>
                      <button type="button" data-lead="Efficacy of a bioactive botanical blend in enhancing gut integrity and productivity in broiler" data-file="/assets/docs/papers/ijabr-2025-botanical-blend-gut-integrity.pdf">
                        #gut health
                      </button>
                    </li>
                  </ul>
                  <button className="spc__get" type="button" data-lead="Efficacy of a bioactive botanical blend in enhancing gut integrity and productivity in broiler" data-file="/assets/docs/papers/ijabr-2025-botanical-blend-gut-integrity.pdf" aria-label="Request the full paper: International Journal of Advanced Biochemistry Research (2025)">
                    <svg>
                      <use href="#sp-mail" />
                    </svg>
                    Request Full Paper
                  </button>
                </div>
              </article>
              <article className="spc spc--r rv" data-year="2025">
                <figure className="spc__pic">
                  <img src="/assets/img/prokool/benefit-sol.jpg" alt="Hens drinking from a water basin" loading="lazy" />
                </figure>
                <div className="spc__card">
                  <span className="spc__yr" aria-label="Published 2025">
                    <b>20</b>
                    <b>25</b>
                  </span>
                  <p className="spc__j">
                    <svg>
                      <use href="#sp-journal" />
                    </svg>
                    Agricultural Science Digest
                  </p>
                  <h2 className="spc__t">
                    <button type="button" data-lead="Mitigating Effect of Phytogenic Plant Extracts on Heat Induced Stress in Broilers" data-file="/assets/docs/papers/asd-2025-phytogenic-extracts-heat-stress.pdf">
                      Mitigating Effect of Phytogenic Plant Extracts on Heat Induced Stress in Broilers
                    </button>
                  </h2>
                  <p className="spc__a">
                    <svg>
                      <use href="#sp-people" />
                    </svg>
                    Merchant H. T., Barsinge P. H., Junnuru B. C., Guha A. A., Kini A. C.
                  </p>
                  <i className="spc__rule" aria-hidden="true" />
                  <ul className="spc__tags" aria-label="Keywords">
                    <li>
                      <button type="button" data-lead="Mitigating Effect of Phytogenic Plant Extracts on Heat Induced Stress in Broilers" data-file="/assets/docs/papers/asd-2025-phytogenic-extracts-heat-stress.pdf">
                        #Broiler chicks
                      </button>
                    </li>
                    <li>
                      <button type="button" data-lead="Mitigating Effect of Phytogenic Plant Extracts on Heat Induced Stress in Broilers" data-file="/assets/docs/papers/asd-2025-phytogenic-extracts-heat-stress.pdf">
                        #Growth performance
                      </button>
                    </li>
                    <li>
                      <button type="button" data-lead="Mitigating Effect of Phytogenic Plant Extracts on Heat Induced Stress in Broilers" data-file="/assets/docs/papers/asd-2025-phytogenic-extracts-heat-stress.pdf">
                        #Haematological parameters
                      </button>
                    </li>
                    <li>
                      <button type="button" data-lead="Mitigating Effect of Phytogenic Plant Extracts on Heat Induced Stress in Broilers" data-file="/assets/docs/papers/asd-2025-phytogenic-extracts-heat-stress.pdf">
                        #Heat stress
                      </button>
                    </li>
                    <li>
                      <button type="button" data-lead="Mitigating Effect of Phytogenic Plant Extracts on Heat Induced Stress in Broilers" data-file="/assets/docs/papers/asd-2025-phytogenic-extracts-heat-stress.pdf">
                        #HSP70
                      </button>
                    </li>
                    <li>
                      <button type="button" data-lead="Mitigating Effect of Phytogenic Plant Extracts on Heat Induced Stress in Broilers" data-file="/assets/docs/papers/asd-2025-phytogenic-extracts-heat-stress.pdf">
                        #Stress biomarkers
                      </button>
                    </li>
                  </ul>
                  <button className="spc__get" type="button" data-lead="Mitigating Effect of Phytogenic Plant Extracts on Heat Induced Stress in Broilers" data-file="/assets/docs/papers/asd-2025-phytogenic-extracts-heat-stress.pdf" aria-label="Request the full paper: Agricultural Science Digest (2025)">
                    <svg>
                      <use href="#sp-mail" />
                    </svg>
                    Request Full Paper
                  </button>
                </div>
              </article>
              <article className="spc spc--l rv" data-year="2024">
                <figure className="spc__pic">
                  <img src="/assets/img/prokool/broilers.jpg" alt="A flock of broiler chickens" loading="lazy" />
                </figure>
                <div className="spc__card">
                  <span className="spc__yr" aria-label="Published 2024">
                    <b>20</b>
                    <b>24</b>
                  </span>
                  <p className="spc__j">
                    <svg>
                      <use href="#sp-journal" />
                    </svg>
                    International Journal of Poultry Science
                  </p>
                  <h2 className="spc__t">
                    <button type="button" data-lead="The Efficacy of a Phytogenic Blend Against Induced Heat Stress in Broilers" data-file="/assets/docs/papers/ijps-2024-phytogenic-blend-heat-stress.pdf">
                      The Efficacy of a Phytogenic Blend Against Induced Heat Stress in Broilers
                    </button>
                  </h2>
                  <p className="spc__a">
                    <svg>
                      <use href="#sp-people" />
                    </svg>
                    Junnuru B., Merchant H., Barsinge P., Kini A., Suryawanshi D.
                  </p>
                  <i className="spc__rule" aria-hidden="true" />
                  <ul className="spc__tags" aria-label="Keywords">
                    <li>
                      <button type="button" data-lead="The Efficacy of a Phytogenic Blend Against Induced Heat Stress in Broilers" data-file="/assets/docs/papers/ijps-2024-phytogenic-blend-heat-stress.pdf">
                        #Broiler chicks
                      </button>
                    </li>
                    <li>
                      <button type="button" data-lead="The Efficacy of a Phytogenic Blend Against Induced Heat Stress in Broilers" data-file="/assets/docs/papers/ijps-2024-phytogenic-blend-heat-stress.pdf">
                        #growth performance
                      </button>
                    </li>
                    <li>
                      <button type="button" data-lead="The Efficacy of a Phytogenic Blend Against Induced Heat Stress in Broilers" data-file="/assets/docs/papers/ijps-2024-phytogenic-blend-heat-stress.pdf">
                        #heat stress
                      </button>
                    </li>
                    <li>
                      <button type="button" data-lead="The Efficacy of a Phytogenic Blend Against Induced Heat Stress in Broilers" data-file="/assets/docs/papers/ijps-2024-phytogenic-blend-heat-stress.pdf">
                        #hematological parameters
                      </button>
                    </li>
                    <li>
                      <button type="button" data-lead="The Efficacy of a Phytogenic Blend Against Induced Heat Stress in Broilers" data-file="/assets/docs/papers/ijps-2024-phytogenic-blend-heat-stress.pdf">
                        #HSP70
                      </button>
                    </li>
                    <li>
                      <button type="button" data-lead="The Efficacy of a Phytogenic Blend Against Induced Heat Stress in Broilers" data-file="/assets/docs/papers/ijps-2024-phytogenic-blend-heat-stress.pdf">
                        #stress biomarkers
                      </button>
                    </li>
                  </ul>
                  <button className="spc__get" type="button" data-lead="The Efficacy of a Phytogenic Blend Against Induced Heat Stress in Broilers" data-file="/assets/docs/papers/ijps-2024-phytogenic-blend-heat-stress.pdf" aria-label="Request the full paper: International Journal of Poultry Science (2024)">
                    <svg>
                      <use href="#sp-mail" />
                    </svg>
                    Request Full Paper
                  </button>
                </div>
              </article>
            </div>
          </div>
        </section>
        <ExpertCta id="help" />
      </main>
    </Shell>
  );
}
