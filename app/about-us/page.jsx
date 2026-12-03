import Shell from '../../components/Shell';
import { pageMeta } from '../../lib/seo';
import '../../styles/about.css';
import { preload } from 'react-dom';

export const metadata = pageMeta({"title": "About Us — Nutranovel Additives", "description": "At Nutranovel, we believe that nature and science together can take animal health and nutrition to the next level. Established in 2018, we develop pioneering phytogenic solutions for poultry, livestock, aquaculture and companion animals.", "path": "/about-us"});

export default function AboutUsPage() {
  preload("/assets/img/vision-leaf.jpg", { as: 'image' });
  return (
    <Shell pageClass="about-page" active="About Us" toast scripts={["chrome", "about", "news"]}>
      <main id="main">
        <section className="abh" id="top" data-hero>
          <div className="abh__media" aria-hidden="true">
            <img src="/assets/img/vision-leaf.jpg" alt="" />
          </div>
          <div className="abh__shade" aria-hidden="true" />
          <div className="wrap abh__grid">
            <div className="abh__copy">
              <nav className="abh__crumbs up" style={{ "--d": "1" }} aria-label="Breadcrumb">
                <a href="/">Home</a>
                <span aria-hidden="true">/</span>
                <span>About Us</span>
              </nav>
              <p className="kicker kicker--l abh__kick up" style={{ "--d": "2" }}>About Us</p>
              <h1 className="abh__title up" style={{ "--d": "3" }}>
                Innovation Rooted in Nature.{" "}
                <span className="tint">Driven by Science.</span>
              </h1>
              <div className="abh__ctas up" style={{ "--d": "4" }}>
                <a className="btn btn--leaf" href="#board">
                  Board of Directors{" "}
                  <svg className="ic ic--sm">
                    <use href="#i-arrow" />
                  </svg>
                </a>
                {" "}
                <a className="btn btn--glass" href="/locations">
                  Our Locations{" "}
                  <svg className="ic ic--sm">
                    <use href="#i-pin" />
                  </svg>
                </a>
              </div>
            </div>
            <ul className="abh__facts up" style={{ "--d": "5" }} aria-label="At a glance">
              <li>
                <span className="abh__ic">
                  <svg>
                    <use href="#i-flag" />
                  </svg>
                </span>
                <div>
                  <b data-count="2018">2018</b>
                  <span>Established</span>
                </div>
              </li>
              <li>
                <span className="abh__ic">
                  <svg>
                    <use href="#x-factory" />
                  </svg>
                </span>
                <div>
                  <b>Bhiwandi &amp; Ambernath</b>
                  <span>Manufacturing Facilities</span>
                </div>
              </li>
              <li>
                <span className="abh__ic">
                  <svg>
                    <use href="#x-building" />
                  </svg>
                </span>
                <div>
                  <b>Thane</b>
                  <span>Corporate Office</span>
                </div>
              </li>
            </ul>
          </div>
          <a className="abh__scroll" href="#overview" aria-label="Scroll to overview">
            <svg className="ic ic--sm">
              <use href="#i-down" />
            </svg>
          </a>
        </section>
        <nav className="abn" id="abn" aria-label="On this page">
          <div className="wrap abn__in">
            <a href="#overview" className="is-on">Overview</a>
            {" "}
            <a href="#value">Practical Value</a>
            {" "}
            <a href="#partnerships">Partnerships</a>
            {" "}
            <a href="#phytogenics">Why Phytogenics?</a>
            {" "}
            <a href="#commitment">Our Commitment</a>
            {" "}
            <a href="#board">Board of Directors</a>
            {" "}
            <i className="abn__ink" aria-hidden="true" />
          </div>
        </nav>
        <section className="sec abo" id="overview">
          <div className="wrap abo__grid">
            <div className="abo__media rv">
              <figure className="abo__img abo__img--a">
                <img src="/assets/img/rd-lab2.jpg" alt="Plant samples growing in laboratory flasks" loading="lazy" />
              </figure>
              <figure className="abo__img abo__img--b">
                <img src="/assets/img/intro-herbs.jpg" alt="Dried botanical herbs and flowers" loading="lazy" />
              </figure>
              <div className="abo__badge">
                <b data-count="2018">2018</b>
                <span>Established</span>
              </div>
            </div>
            <div className="abo__copy">
              <header className="rv">
                <p className="kicker kicker--l">About Us</p>
                <h2 className="h2">
                  Innovation Rooted in Nature.{" "}
                  <span className="tint">Driven by Science.</span>
                </h2>
              </header>
              <p className="abo__lead rv">
                At Nutranovel, we believe that nature and science together can take animal health and nutrition to the next level. Established in 2018, we develop evolving pioneering solutions for the poultry, livestock, aquaculture and companion animal industries through phytogenic ingredients and advanced technologies.
              </p>
              <p className="rv">
                Our approach combines expertise from a range of scientific and agricultural disciplines. Working with agriculturists, veterinarians, chemists and food scientists, our specialised knowledge and practical industry understanding have helped us develop science-backed phytogenic solutions for poultry, livestock, aquaculture and companion animal health and nutrition. Through this multi-pronged approach, we have retained our position at the forefront of changing industry needs. It is also a trusted way to develop solutions with practical applications and measurable value.
              </p>
              <ul className="abo__disc rv" aria-label="Disciplines">
                <li style={{ "--i": "0" }}>
                  <span>
                    <svg>
                      <use href="#i-leaf" />
                    </svg>
                  </span>
                  Agriculturists
                </li>
                <li style={{ "--i": "1" }}>
                  <span>
                    <svg>
                      <use href="#x-vet" />
                    </svg>
                  </span>
                  Veterinarians
                </li>
                <li style={{ "--i": "2" }}>
                  <span>
                    <svg>
                      <use href="#x-flask" />
                    </svg>
                  </span>
                  Chemists
                </li>
                <li style={{ "--i": "3" }}>
                  <span>
                    <svg>
                      <use href="#x-scope" />
                    </svg>
                  </span>
                  Food Scientists
                </li>
              </ul>
            </div>
          </div>
        </section>
        <section className="sec val" id="value">
          <div className="wrap">
            <header className="sec__head sec__head--c rv">
              <p className="kicker">Our Philosophy</p>
              <h2 className="h2">
                Science That Delivers{" "}
                <span className="tint">Practical Value</span>
              </h2>
              <p className="val__intro">Customer success is the crux of our product development philosophy. We focus on developing solutions that:</p>
            </header>
            <ol className="val__grid">
              <li className="val__card rv" style={{ "--i": "0" }}>
                <span className="val__n">01</span>
                <span className="val__ic">
                  <svg>
                    <use href="#i-target" />
                  </svg>
                </span>
                <p>Respond to market needs.</p>
              </li>
              <li className="val__card rv" style={{ "--i": "1" }}>
                <span className="val__n">02</span>
                <span className="val__ic">
                  <svg>
                    <use href="#i-leaf" />
                  </svg>
                </span>
                <p>Support animal nutrition objectives.</p>
              </li>
              <li className="val__card rv" style={{ "--i": "2" }}>
                <span className="val__n">03</span>
                <span className="val__ic">
                  <svg>
                    <use href="#x-gear" />
                  </svg>
                </span>
                <p>Improve operational efficiency</p>
              </li>
              <li className="val__card rv" style={{ "--i": "3" }}>
                <span className="val__n">04</span>
                <span className="val__ic">
                  <svg>
                    <use href="#x-chart" />
                  </svg>
                </span>
                <p>Contribute to better commercial outcomes.</p>
              </li>
            </ol>
            <div className="val__band rv">
              <figure className="val__img">
                <img src="/assets/img/rd-lab.jpg" alt="Nutranovel laboratory equipment" loading="lazy" />
              </figure>
              <div className="val__txt">
                <span className="val__q" aria-hidden="true">
                  <svg>
                    <use href="#x-quote" />
                  </svg>
                </span>
                <p className="val__big">
                  We realise that consistent product quality and product performance, along with a feasible ROI, are essential for our customers.
                </p>
                <p>
                  Nutranovel strives to develop relevant solutions for livestock operations and modern poultry needs. We achieve this by integrating real-world industry practices with scientific knowledge and advanced technologies.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="prt" id="partnerships">
          <div className="prt__media" aria-hidden="true">
            <img src="/assets/img/dn/port-team.jpg" alt="" loading="lazy" />
          </div>
          <div className="prt__shade" aria-hidden="true" />
          <div className="wrap prt__in">
            <div className="prt__card rv">
              <span className="prt__ic" aria-hidden="true">
                <svg>
                  <use href="#i-globe" />
                </svg>
              </span>
              <h2 className="h2">
                Building Partnerships{" "}
                <span className="tint">Across Markets</span>
              </h2>
              <p>
                Since inception, Nutranovel has built an enviable presence in global markets through strong relationships with customers and industry partners. We believe in long-term collaborations and focus on expansion by delivering value, consistent product development and reliable customer engagement.
              </p>
              <a className="btn btn--solid" href="/distribution-network">
                Distribution Network{" "}
                <svg className="ic ic--sm">
                  <use href="#i-arrow" />
                </svg>
              </a>
            </div>
          </div>
        </section>
        <section className="sec phy" id="phytogenics">
          <div className="wrap phy__grid">
            <div className="phy__copy">
              <header className="rv">
                <p className="kicker kicker--l">Phytogenics</p>
                <h2 className="h2">
                  Why{" "}
                  <span className="tint">Phytogenics?</span>
                </h2>
              </header>
              <p className="rv">
                Phytogenic ingredients are derived from plants and their natural bioactive compounds. Due to their diverse functional properties, they support animal health and nutrition significantly. Their application in poultry, livestock and aquaculture feed has gained a lot of attention for their potential role in supporting digestion, gut health, feed efficiency and overall animal performance.
              </p>
              <p className="rv">
                By combining scientific knowledge and innovative technologies, Nutranovel explores the potential of such natural ingredients. This drives the development of phytogenic solutions tailored to the evolving needs of poultry, livestock, aquaculture and companion animals. We aim to translate the benefits of plant-derived compounds into practical industry applications.
              </p>
              <a className="btn btn--leaf phy__cta rv" href="/solutions">
                Explore Our Solutions{" "}
                <svg className="ic ic--sm">
                  <use href="#i-arrow" />
                </svg>
              </a>
            </div>
            <div className="phy__media rv">
              <figure>
                <img src="/assets/img/ins-herbs.jpg" alt="Medicinal herbs and roots drying" loading="lazy" />
              </figure>
              <div className="phy__ring" aria-hidden="true" />
            </div>
          </div>
        </section>
        <section className="sec cmt" id="commitment">
          <div className="wrap">
            <div className="cmt__card rv">
              <div className="cmt__media" aria-hidden="true">
                <img src="/assets/img/pasture.jpg" alt="" loading="lazy" />
              </div>
              <div className="cmt__txt">
                <p className="kicker">Looking Ahead</p>
                <h2 className="h2">
                  Our{" "}
                  <span className="tint">Commitment</span>
                </h2>
                <p className="cmt__lead">
                  Guided by science, responsible innovation and continuous improvement, Nutranovel is committed to contributing to a more efficient, sustainable and commercially viable poultry, livestock, aquaculture and companion animal industry.
                </p>
                <p>
                  We continue to explore the potential of phytogenic ingredients and evolving technologies to develop solutions that address changing animal health and nutrition needs and support the industry's progress.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="sec bod" id="board">
          <div className="wrap">
            <header className="sec__head bod__head rv">
              <div>
                <p className="kicker kicker--l">Leadership</p>
                <h2 className="h2">
                  Board of{" "}
                  <span className="tint">Directors</span>
                </h2>
              </div>
            </header>
            <ul className="bod__grid is-mono" id="bodGrid">
              <li className="bod__card rv" style={{ "--i": "0" }}>
                <button type="button" className="bod__btn" data-i="0" aria-label="Dr. Amit Kini, CEO — view profile photo">
                  <span className="bod__ph">
                    <img src="/assets/img/team/amit-kini-card.jpg" data-full="/assets/img/team/amit-kini.jpg" alt="Dr. Amit Kini" loading="lazy" style={{ "--pos": "50% 30%" }} />
                  </span>
                  {" "}
                  <span className="bod__meta">
                    <b>Dr. Amit Kini</b>
                    <span>CEO</span>
                  </span>
                  {" "}
                  <span className="bod__open" aria-hidden="true">
                    <svg>
                      <use href="#x-expand" />
                    </svg>
                  </span>
                </button>
              </li>
              <li className="bod__card rv" style={{ "--i": "1" }}>
                <button type="button" className="bod__btn" data-i="1" aria-label="S. D. Gaonkar, Director of Finance — view profile photo">
                  <span className="bod__ph">
                    <img src="/assets/img/team/sd-gaonkar-card.jpg" data-full="/assets/img/team/sd-gaonkar.jpg" alt="S. D. Gaonkar" loading="lazy" style={{ "--pos": "50% 30%" }} />
                  </span>
                  {" "}
                  <span className="bod__meta">
                    <b>S. D. Gaonkar</b>
                    <span>Director of Finance</span>
                  </span>
                  {" "}
                  <span className="bod__open" aria-hidden="true">
                    <svg>
                      <use href="#x-expand" />
                    </svg>
                  </span>
                </button>
              </li>
              <li className="bod__card rv" style={{ "--i": "2" }}>
                <button type="button" className="bod__btn" data-i="2" aria-label="S. S. More, Director of Quality Control — view profile photo">
                  <span className="bod__ph">
                    <img src="/assets/img/team/ss-more.jpg?v=2" alt="S. S. More" loading="lazy" style={{ "--pos": "50% 22%" }} />
                  </span>
                  {" "}
                  <span className="bod__meta">
                    <b>S. S. More</b>
                    <span>Director of Quality Control</span>
                  </span>
                  {" "}
                  <span className="bod__open" aria-hidden="true">
                    <svg>
                      <use href="#x-expand" />
                    </svg>
                  </span>
                </button>
              </li>
              <li className="bod__card rv" style={{ "--i": "3" }}>
                <button type="button" className="bod__btn" data-i="3" aria-label="S. D. More, Director of Operations — view profile photo">
                  <span className="bod__ph">
                    <img src="/assets/img/team/sd-more.jpg" alt="S. D. More" loading="lazy" style={{ "--pos": "50% 22%" }} />
                  </span>
                  {" "}
                  <span className="bod__meta">
                    <b>S. D. More</b>
                    <span>Director of Operations</span>
                  </span>
                  {" "}
                  <span className="bod__open" aria-hidden="true">
                    <svg>
                      <use href="#x-expand" />
                    </svg>
                  </span>
                </button>
              </li>
            </ul>
          </div>
          <dialog className="bodx" id="bodx" aria-labelledby="bodxName">
            <div className="bodx__in">
              <figure className="bodx__ph">
                <img id="bodxImg" src="" alt="" />
              </figure>
              <div className="bodx__meta">
                <p className="kicker kicker--l">Board of Directors</p>
                <h3 id="bodxName" />
                <p id="bodxRole" />
                <div className="bodx__nav">
                  <button type="button" className="icon-btn" id="bodxPrev" aria-label="Previous director">
                    <svg className="ic">
                      <use href="#i-arrow-l" />
                    </svg>
                  </button>
                  {" "}
                  <span id="bodxCount">1 / 4</span>
                  {" "}
                  <button type="button" className="icon-btn" id="bodxNext" aria-label="Next director">
                    <svg className="ic">
                      <use href="#i-arrow" />
                    </svg>
                  </button>
                </div>
              </div>
              <button type="button" className="icon-btn bodx__x" id="bodxClose" aria-label="Close">
                <svg className="ic">
                  <use href="#i-close" />
                </svg>
              </button>
            </div>
          </dialog>
        </section>
      </main>
    </Shell>
  );
}
