import Shell from '../../components/Shell';
import { pageMeta } from '../../lib/seo';
import '../../styles/about.css';
import { preload } from 'react-dom';
import { sanity, img, focus } from '../../lib/sanity';
import JsonLd from '../../components/JsonLd';
import { aboutSchema } from '../../lib/schema';
import { getSettings } from '../../lib/settings';

export const revalidate = 300;

/* Words and photos come from Sanity ("About Us page" in the studio); layout and icons stay here. */
const getAbout = () => sanity('*[_id == "aboutPage"][0]');

export async function generateMetadata() {
  const a = await getAbout();
  return pageMeta({ title: 'About Us — Nutranovel Additives', description: a?.seoDescription, path: '/about-us' });
}

const H = ({ a, k }) => <>{a[`${k}Heading`]}{' '}<span className="tint">{a[`${k}Accent`]}</span></>;

export default async function AboutUsPage() {
  const [a, s] = await Promise.all([getAbout(), getSettings()]);
  const hero = img(a.heroImage, { w: 2000 });
  preload(hero, { as: 'image' });
  return (
    <>
    <JsonLd data={aboutSchema(s, a.board || [], d => img(d.photo, { w: 1400 }))} />
    <Shell pageClass="about-page" active="About Us" toast scripts={["chrome", "about", "news"]}>
      <main id="main">
        <section className="abh" id="top" data-hero>
          <div className="abh__media" aria-hidden="true">
            <img src={hero} alt={a.heroImage?.alt || ""} style={{ objectPosition: focus(a.heroImage) }} />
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
                <H a={a} k="hero" />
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
                  <b data-count={a.established}>{a.established}</b>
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
                  <b>{a.factories}</b>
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
                  <b>{a.office}</b>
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
                <img src={img(a.overviewImageA, { w: 1000 })} alt={a.overviewImageA?.alt || ""} loading="lazy" style={{ objectPosition: focus(a.overviewImageA) }} />
              </figure>
              <figure className="abo__img abo__img--b">
                <img src={img(a.overviewImageB, { w: 700 })} alt={a.overviewImageB?.alt || ""} loading="lazy" style={{ objectPosition: focus(a.overviewImageB) }} />
              </figure>
              <div className="abo__badge">
                <b data-count={a.established}>{a.established}</b>
                <span>Established</span>
              </div>
            </div>
            <div className="abo__copy">
              <header className="rv">
                <p className="kicker kicker--l">About Us</p>
                <h2 className="h2">
                  <H a={a} k="overview" />
                </h2>
              </header>
              <p className="abo__lead rv">
                {a.overviewLead}
              </p>
              <p className="rv">
                {a.overviewBody}
              </p>
              <ul className="abo__disc rv" aria-label="Disciplines">
                <li style={{ "--i": "0" }}>
                  <span>
                    <svg>
                      <use href="#i-leaf" />
                    </svg>
                  </span>
                  {a.disciplines?.[0]}
                </li>
                <li style={{ "--i": "1" }}>
                  <span>
                    <svg>
                      <use href="#x-vet" />
                    </svg>
                  </span>
                  {a.disciplines?.[1]}
                </li>
                <li style={{ "--i": "2" }}>
                  <span>
                    <svg>
                      <use href="#x-flask" />
                    </svg>
                  </span>
                  {a.disciplines?.[2]}
                </li>
                <li style={{ "--i": "3" }}>
                  <span>
                    <svg>
                      <use href="#x-scope" />
                    </svg>
                  </span>
                  {a.disciplines?.[3]}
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
                <H a={a} k="value" />
              </h2>
              <p className="val__intro">{a.valueIntro}</p>
            </header>
            <ol className="val__grid">
              <li className="val__card rv" style={{ "--i": "0" }}>
                <span className="val__n">01</span>
                <span className="val__ic">
                  <svg>
                    <use href="#i-target" />
                  </svg>
                </span>
                <p>{a.valuePoints?.[0]}</p>
              </li>
              <li className="val__card rv" style={{ "--i": "1" }}>
                <span className="val__n">02</span>
                <span className="val__ic">
                  <svg>
                    <use href="#i-leaf" />
                  </svg>
                </span>
                <p>{a.valuePoints?.[1]}</p>
              </li>
              <li className="val__card rv" style={{ "--i": "2" }}>
                <span className="val__n">03</span>
                <span className="val__ic">
                  <svg>
                    <use href="#x-gear" />
                  </svg>
                </span>
                <p>{a.valuePoints?.[2]}</p>
              </li>
              <li className="val__card rv" style={{ "--i": "3" }}>
                <span className="val__n">04</span>
                <span className="val__ic">
                  <svg>
                    <use href="#x-chart" />
                  </svg>
                </span>
                <p>{a.valuePoints?.[3]}</p>
              </li>
            </ol>
            <div className="val__band rv">
              <figure className="val__img">
                <img src={img(a.valueImage, { w: 1000 })} alt={a.valueImage?.alt || ""} loading="lazy" style={{ objectPosition: focus(a.valueImage) }} />
              </figure>
              <div className="val__txt">
                <span className="val__q" aria-hidden="true">
                  <svg>
                    <use href="#x-quote" />
                  </svg>
                </span>
                <p className="val__big">
                  {a.valueQuote}
                </p>
                <p>
                  {a.valueBody}
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="prt" id="partnerships">
          <div className="prt__media" aria-hidden="true">
            <img src={img(a.partnershipsImage, { w: 2000 })} alt={a.partnershipsImage?.alt || ""} loading="lazy" style={{ objectPosition: focus(a.partnershipsImage) }} />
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
                <H a={a} k="partnerships" />
              </h2>
              <p>
                {a.partnershipsBody}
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
                  <H a={a} k="phytogenics" />
                </h2>
              </header>
              <p className="rv">
                {a.phytogenicsBody1}
              </p>
              <p className="rv">
                {a.phytogenicsBody2}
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
                <img src={img(a.phytogenicsImage, { w: 1000 })} alt={a.phytogenicsImage?.alt || ""} loading="lazy" style={{ objectPosition: focus(a.phytogenicsImage) }} />
              </figure>
              <div className="phy__ring" aria-hidden="true" />
            </div>
          </div>
        </section>
        <section className="sec cmt" id="commitment">
          <div className="wrap">
            <div className="cmt__card rv">
              <div className="cmt__media" aria-hidden="true">
                <img src={img(a.commitmentImage, { w: 1400 })} alt={a.commitmentImage?.alt || ""} loading="lazy" style={{ objectPosition: focus(a.commitmentImage) }} />
              </div>
              <div className="cmt__txt">
                <p className="kicker">Looking Ahead</p>
                <h2 className="h2">
                  <H a={a} k="commitment" />
                </h2>
                <p className="cmt__lead">
                  {a.commitmentLead}
                </p>
                <p>
                  {a.commitmentBody}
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
              {(a.board || []).map((d, i) => (
                <li className="bod__card rv" style={{ "--i": String(i) }} key={d._key}>
                  <button type="button" className="bod__btn" data-i={i} aria-label={`${d.name}, ${d.role} — view profile photo`}>
                    <span className="bod__ph">
                      <img src={img(d.photo, { w: 700 })} data-full={img(d.photo, { w: 1400 })} alt={d.photo?.alt || d.name} loading="lazy" style={{ "--pos": focus(d.photo) || "50% 28%" }} />
                    </span>
                    {" "}
                    <span className="bod__meta">
                      <h3>{d.name}</h3>
                      <span>{d.role}</span>
                    </span>
                    {" "}
                    <span className="bod__open" aria-hidden="true">
                      <svg>
                        <use href="#x-expand" />
                      </svg>
                    </span>
                  </button>
                </li>
              ))}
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
                  <span id="bodxCount">{`1 / ${(a.board || []).length}`}</span>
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
    </>
  );
}
