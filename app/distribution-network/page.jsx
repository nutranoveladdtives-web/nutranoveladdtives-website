import Shell from '../../components/Shell';
import { pageMeta } from '../../lib/seo';
import '../../styles/dn.css';
import { preload } from 'react-dom';
import { getSettings } from '../../lib/settings';
import { getCountries, listNames } from '../../lib/distribution';

export async function generateMetadata() {
  const names = (await getCountries()).map(c => c.name);
  return pageMeta({ title: 'Global Distribution Partners | Nutranovel Additives', description: `Nutranovel Additives exports phytogenic feed additives from India to ${listNames(names)}. Explore our network!`, path: '/distribution-network' });
}

export default async function DistributionNetworkPage() {
  const [s, countries] = await Promise.all([getSettings(), getCountries()]);
  preload("/assets/img/dn/hero-ship.jpg", { as: 'image' });
  return (
    <Shell pageClass="dn-page" active="Distribution Network" toast scripts={["dn", "news"]}>
      <main id="main">
        <section className="dnh" id="top">
          <div className="dnh__media" aria-hidden="true">
            <img src="/assets/img/dn/hero-ship.jpg" alt="Nutranovel Additives' Phytogenic Feed Additives from India to Global Markets" />
          </div>
          <div className="dnh__shade" aria-hidden="true" />
          <div className="wrap dnh__grid">
            <div className="dnh__copy">
              <nav className="dnh__crumbs up" style={{ "--d": "1" }} aria-label="Breadcrumb">
                <a href="/">Home</a>
                <span aria-hidden="true">/</span>
                <span>Distribution Network</span>
              </nav>
              <p className="kicker kicker--l dnh__kick up" style={{ "--d": "2" }}>Distribution Network</p>
              <h1 className="dnh__title up" style={{ "--d": "3" }}>
                Your Trusted{" "}
                <span className="tint">Import Partner</span>
              </h1>
              <div className="dnh__ctas up" style={{ "--d": "4" }}>
                <a className="btn btn--leaf" href={`mailto:${s.salesEmail}?subject=Distribution%20Partnership%20Enquiry`}>
                  Become a Distribution Partner{" "}
                  <svg className="ic ic--sm">
                    <use href="#i-arrow" />
                  </svg>
                </a>
                {" "}
                <a className="btn btn--glass" href="#reach">
                  Explore Our Global Reach{" "}
                  <svg className="ic ic--sm">
                    <use href="#i-globe" />
                  </svg>
                </a>
              </div>
              <ul className="dnh__stats up" style={{ "--d": "5" }}>
                <li>
                  <span className="dnh__ic">
                    <svg>
                      <use href="#i-globe" />
                    </svg>
                  </span>
                  <div>
                    <b data-count={countries.length}>{countries.length}</b>
                    <span>Countries</span>
                  </div>
                </li>
                <li>
                  <span className="dnh__ic">
                    <svg>
                      <use href="#x-ship" />
                    </svg>
                  </span>
                  <div>
                    <b data-count="6">6</b>
                    <span>Export Process Steps</span>
                  </div>
                </li>
              </ul>
            </div>
            <aside className="dnh__card up" style={{ "--d": "4" }} aria-label="Export destinations">
              <div className="dnh__card-hd">
                <span className="dnh__origin">
                  <i className="xin__flag" aria-hidden="true" />
                  India
                </span>
                {" "}
                <span className="dnh__plane" aria-hidden="true">
                  <svg>
                    <use href="#x-plane" />
                  </svg>
                </span>
                {" "}
                <span className="dnh__count">{countries.length} Countries</span>
              </div>
              <ul className="dnh__dest">
                {countries.map(c => (
                  <li style={{ "--i": String(c.i) }} key={c.name}>
                    <b>{c.code}</b>
                    <span>{c.name}</span>
                    <i className="dnh__lane" aria-hidden="true">
                      <em />
                    </i>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>
        <section className="sec gr" id="reach">
          <div className="wrap">
            <header className="sec__head sec__head--c rv">
              <p className="kicker">Distribution Network</p>
              <h2 className="h2">
                Our{" "}
                <span className="tint">Global Reach</span>
              </h2>
            </header>
            <div className="gmap rv" id="gmap">
              <div className="gmap__glow" aria-hidden="true" />
              <svg className="gmap__svg" viewBox="0 0 1000 520" role="img" aria-label={`World map showing Nutranovel export destinations: ${listNames(countries.map(c => c.name))}`}>
                <defs>
                  <filter id="gGlow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="3" result="b" />
                    <feMerge>
                      <feMergeNode in="b" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <linearGradient id="gArc" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#5CC4EA" />
                    <stop offset="1" stopColor="#80D9BD" />
                  </linearGradient>
                </defs>
                <image href="/assets/img/dn/world.svg?v=2" width="1000" height="520" />
                <path className="gmap__land gmap__land--home" d="M685.1,215.8L686.5,215.4L686.4,214.4L688.7,214.4L689.1,214.8L691.3,214L691.8,214.5L692.6,214L692.5,213.1L691.1,210.7L691,209.9L689.9,209.8L689.2,208.6L689.2,207.3L687.2,206.2L687.3,205L688,204L688.5,202.8L689.1,202.2L690.5,203.2L693.1,202.4L693.9,199.9L695.2,199L695.7,197.9L696,196L697,195.5L697.1,194.4L698,192.9L698.7,192.4L698.3,192L697.9,190.2L698.3,189.5L699.6,188.9L699.7,188.4L697.8,187.6L697.6,186.9L696.8,186.8L696.5,186.1L695.5,185.3L695.7,184.4L695.2,183.5L695.7,182.9L694.9,182.8L694.3,181.8L694.4,180.7L695.3,180.3L697.7,180.7L699.2,181.2L699.9,180.6L701.3,180.4L702.2,179.2L703.9,178L704.6,178.1L704.6,178.8L705.8,180.7L706.9,181.1L707.9,182.1L707.5,182.5L708,184.4L709,185.3L709.9,187.7L709.2,188.1L708.4,187.4L707.6,187.6L708.1,188.6L708.9,189.4L709.4,191.5L710.3,191.3L711.8,192.7L712.4,192.7L713.6,193.3L713.8,194L715.2,194.5L716.2,195.3L715.2,196.1L714.7,197.7L714.6,199.6L717.8,201.2L719.9,202.7L720.3,202.6L722.5,203.9L724.1,204.4L724.5,204L725.6,204.3L726.2,204L727.7,204.6L728.1,205.4L729.9,206.4L730.6,206.1L731.2,206.7L732.9,206.9L733.9,207.4L734.7,207L735.5,207.6L737.5,207.4L737.6,206.5L736.9,205.1L736.9,203.1L736.8,202.7L738,202L738.7,202.7L738.7,203.9L739.2,204.5L738.9,205L739.4,205.7L742,206.5L743.4,205.9L744.6,206.3L747,206.2L748,206L747.5,204.1L746.3,203.8L746.3,203.1L747.2,203.2L748.9,202.5L748.9,201.8L749.8,201L749.9,200.4L751.6,199.7L752.4,198.6L753.2,198L753.7,198.5L755.5,198.9L755.7,198.4L756.9,197.6L757.9,198.4L757.6,199.4L758.2,198.9L758.9,199.8L758.3,201L759.1,200.8L760.5,201.1L761.2,201.6L761.5,202.5L760.7,203.3L760.7,204.1L761.3,205.2L760.1,204.5L758.6,204.9L758.3,205.4L756.5,206.9L756.9,208.7L756.7,209.6L755.8,211.3L756.4,211.9L755.7,214.3L755.5,215.7L753.2,215.2L753.7,216.3L753.9,218.1L753.4,218.5L753.4,219.5L753.8,220.6L753.4,221.8L752.6,221.4L752.4,221.9L751.8,219.6L751.3,218.8L750.5,216.3L749.7,216.3L749.8,216.9L749.2,218.6L748.3,218.2L747.7,216.7L747.9,215L749.2,214.7L749.6,214.1L750.1,212L749.1,211.5L744.8,211.6L743,211.1L742.6,209L741.9,208.1L741.8,208.8L741.1,208.7L740.2,207.5L740.1,208L739.3,207.9L738.7,207.1L737.9,209.2L739.1,210.2L740,210.5L740.5,211.4L739.4,211.5L739.2,212.4L738.7,212.3L738.5,213.3L738.9,213.7L740.6,214.4L740.6,216.4L741.7,218.4L742.7,221.5L743,222.9L742.2,223.2L741.6,221.4L741.7,222.9L740.2,222.8L740.3,221.4L739.2,222.9L737.7,223.4L737.2,224.3L737.8,226L737.3,227.3L736.2,228.6L734.4,229.3L734,228.6L733.3,229.5L733.5,229.9L732.4,231.4L731,233.8L729.8,234.5L728.7,236L727.2,237.1L726.5,238.2L726.5,239.4L725.2,240.2L723.9,240.2L723.3,242L722.3,241.6L721.4,242.2L720.9,244.3L721.4,245.9L721.4,247L722.3,249.8L722.1,252L721.3,254.2L721.1,255.6L721.4,256.8L721.6,259.6L720.4,259.7L719.4,261.7L719.4,263L717.9,263.6L717.3,264.2L717,265.9L715.6,266.9L714,265.8L712.8,264.2L712,262.4L711.7,260.9L712,260.9L710.6,258.1L710,256.3L708.3,254L706.9,250.7L706.3,248.2L705.5,246.1L704.1,244.3L704,243.2L702.5,241.1L702,239.8L701.1,236L700,232.6L700.2,231.5L699.8,231.6L699.5,229.8L699,228.8L699.3,226.5L698.9,224.7L698.2,223.6L699.2,222.8L697.9,222.8L698.2,221.9L697.7,221.3L698.4,221L696.7,220.9L697,221.2L696.5,222.4L697.2,223.3L696.7,224.5L694.1,225.9L692.6,225.6L691.3,224.5L690.4,223.4L688.1,221.2L687.9,220.6L688.8,220.9L691.1,219.9L691.6,218.7L689.6,219.3L688.4,219.1L686.6,217.9L685.9,216.7L686.7,215.8L685.4,216.6ZM761.3,270.9L760.7,269.8L761.2,269.7ZM760.8,269.2L760.8,269.2L760.8,269.2ZM759,266.3L759,266.3L759,266.3ZM759.9,267.5L759.9,267.5L759.9,267.5ZM760.1,266.9L760.1,266.9L760.1,266.9ZM757.8,263.4L757.8,263.4L757.8,263.4ZM756.7,258.9L756.2,258.2L756.6,257.8ZM757,256.2L757,256.2L757,256.2ZM757.1,255.7L756.4,254.6L756.8,253L756.9,249.8L757.4,249.2L757.5,250.1L757.1,251.1L757.5,252.5ZM757.7,254.1L757.7,254.1L757.7,254.1ZM756.7,251.4L756.7,251.4L756.7,251.4ZM701.8,256.8L701.8,256.8L701.8,256.8ZM703.2,266.3L703.2,266.3L703.2,266.3Z" />
                {countries.map(c => <path className="gmap__land gmap__land--m" data-i={c.i} d={c.outline} key={c.name} />)}
                {countries.map(c => (
                  <g className="gmap__route" style={{ "--i": String(c.i) }} key={c.name}>
                    <path className="gmap__arc" pathLength="1" d={c.arc} />
                    <circle className="gmap__comet" r="3">
                      <animateMotion dur={c.dur} begin={c.begin} repeatCount="indefinite" path={c.arc} />
                    </circle>
                  </g>
                ))}
                <g className="gmap__pin gmap__pin--home" transform="translate(714.2 223.4)">
                  <circle className="gmap__pulse" r="8" />
                  <circle className="gmap__dot" r="6.5" />
                  <g className="gmap__tag gmap__tag--home" transform="translate(-14 24)">
                    <rect x="-24.5" y="-10" width="49" height="20" rx="10" />
                    <text y="4">India</text>
                  </g>
                </g>
                {countries.map(c => (
                  <g className="gmap__pin" style={{ "--i": String(c.i) }} transform={c.pin} data-country={c.name} key={c.name}>
                    <circle className="gmap__pulse" r="6" />
                    <circle className="gmap__dot" r="5" />
                    <g className="gmap__tag" transform={c.tag}>
                      <rect x={-c.w / 2} y="-10" width={c.w} height="20" rx="10" />
                      <text y="4">{c.name}</text>
                    </g>
                  </g>
                ))}
              </svg>
              <ul className="gmap__list" aria-label="Countries">
                {countries.map(c => (
                  <li key={c.name}>
                    <button type="button" data-i={c.i}>
                      <i aria-hidden="true" />
                      {c.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <section className="sec xin">
          <div className="wrap xin__grid">
            <div className="xin__vis rv">
              <figure className="xin__img">
                <img src="/assets/img/dn/port-team.jpg" alt="Nutranovel Additives Team Supporting Global Shipping and Distribution of Phytogenic Feed Additives" loading="lazy" />
              </figure>
              <div className="xin__chip xin__chip--a" aria-hidden="true">
                <span className="xin__flag" />
                India
                <svg className="ic ic--sm">
                  <use href="#i-arrow" />
                </svg>
                <svg className="ic ic--sm">
                  <use href="#i-globe" />
                </svg>
              </div>
              <div className="xin__chip xin__chip--b" aria-hidden="true">
                <svg>
                  <use href="#x-ship" />
                </svg>
              </div>
            </div>
            <div className="xin__copy rv">
              <p className="kicker">Your Trusted Import Partner</p>
              <h2 className="h2">
                We’re With You{" "}
                <span className="tint">at Every Step</span>
              </h2>
              <p className="xin__lead">
                We simplify your import journey from start to finish from product selection and initial registration to quality assurance and shipping.
              </p>
              <p>
                Our expert team provides comprehensive technical guidance and end-to-end support to ensure a smooth, reliable, and hassle-free import experience.
              </p>
              <p>
                Our commitment doesn’t end with delivery. We work closely with our distribution partners, providing ongoing technical guidance, product support, and assistance in addressing market-specific challenges to help them meet customer needs and build lasting partnerships with confidence.
              </p>
            </div>
          </div>
        </section>
        <section className="sec xp" id="process">
          <div className="wrap">
            <header className="xp__head rv">
              <div className="xp__title">
                <p className="kicker">From India to the World</p>
                <h2 className="h2">
                  Our{" "}
                  <span className="tint">Export Process</span>
                </h2>
              </div>
              <div className="xp__now" id="xpNow">
                <span className="xp__now-ic" aria-hidden="true">
                  <svg>
                    <use href="#x-ship" />
                  </svg>
                </span>
                <div className="xp__now-txt">
                  <small>
                    Step{" "}
                    <b id="xpNum">01</b>
                    {" "}/ 06
                  </small>
                  <strong id="xpName">Product Selection &amp; Requirements</strong>
                </div>
                <button className="xp__replay" id="xpReplay" type="button" aria-label="Replay the export process">
                  <svg aria-hidden="true">
                    <use href="#x-replay" />
                  </svg>
                </button>
                {" "}
                <i className="xp__bar" aria-hidden="true">
                  <em />
                </i>
              </div>
            </header>
            <div className="xp__board rv">
              <div className="xmap" id="xmap" style={{ "--vw": "1240", "--vh": "660" }}>
                <svg className="xmap__path" viewBox="0 0 1240 660" aria-hidden="true">
                  <defs>
                    <mask id="xReveal" maskUnits="userSpaceOnUse">
                      <path className="xmap__mask" pathLength="1" d="M-40.0 470.0C-13.3 466.7 80.0 456.3 120.0 450.0C160.0 443.7 178.3 443.3 200.0 432.0C221.7 420.7 243.3 399.0 250.0 382.0C256.7 365.0 247.7 338.0 240.0 330.0C232.3 322.0 208.3 326.3 204.0 334.0C199.7 341.7 203.7 376.7 214.0 376.0C224.3 375.3 248.3 357.7 266.0 330.0C283.7 302.3 302.3 221.3 320.0 210.0C337.7 198.7 353.7 242.0 372.0 262.0C390.3 282.0 413.7 308.3 430.0 330.0C446.3 351.7 455.0 372.0 470.0 392.0C485.0 412.0 501.7 443.3 520.0 450.0C538.3 456.7 560.3 445.0 580.0 432.0C599.7 419.0 626.3 390.3 638.0 372.0C649.7 353.7 654.0 331.3 650.0 322.0C646.0 312.7 619.0 311.0 614.0 316.0C609.0 321.0 610.7 354.7 620.0 352.0C629.3 349.3 653.3 323.7 670.0 300.0C686.7 276.3 703.0 216.3 720.0 210.0C737.0 203.7 753.7 242.0 772.0 262.0C790.3 282.0 813.3 308.3 830.0 330.0C846.7 351.7 857.0 372.0 872.0 392.0C887.0 412.0 902.0 443.3 920.0 450.0C938.0 456.7 961.3 445.0 980.0 432.0C998.7 419.0 1021.7 390.3 1032.0 372.0C1042.3 353.7 1046.3 331.3 1042.0 322.0C1037.7 312.7 1011.0 311.0 1006.0 316.0C1001.0 321.0 1002.7 356.0 1012.0 352.0C1021.3 348.0 1047.3 315.7 1062.0 292.0C1076.7 268.3 1085.3 228.7 1100.0 210.0C1114.7 191.3 1126.7 185.7 1150.0 180.0C1173.3 174.3 1225.0 176.7 1240.0 176.0" />
                    </mask>
                  </defs>
                  <path className="xmap__ghost" d="M-40.0 470.0C-13.3 466.7 80.0 456.3 120.0 450.0C160.0 443.7 178.3 443.3 200.0 432.0C221.7 420.7 243.3 399.0 250.0 382.0C256.7 365.0 247.7 338.0 240.0 330.0C232.3 322.0 208.3 326.3 204.0 334.0C199.7 341.7 203.7 376.7 214.0 376.0C224.3 375.3 248.3 357.7 266.0 330.0C283.7 302.3 302.3 221.3 320.0 210.0C337.7 198.7 353.7 242.0 372.0 262.0C390.3 282.0 413.7 308.3 430.0 330.0C446.3 351.7 455.0 372.0 470.0 392.0C485.0 412.0 501.7 443.3 520.0 450.0C538.3 456.7 560.3 445.0 580.0 432.0C599.7 419.0 626.3 390.3 638.0 372.0C649.7 353.7 654.0 331.3 650.0 322.0C646.0 312.7 619.0 311.0 614.0 316.0C609.0 321.0 610.7 354.7 620.0 352.0C629.3 349.3 653.3 323.7 670.0 300.0C686.7 276.3 703.0 216.3 720.0 210.0C737.0 203.7 753.7 242.0 772.0 262.0C790.3 282.0 813.3 308.3 830.0 330.0C846.7 351.7 857.0 372.0 872.0 392.0C887.0 412.0 902.0 443.3 920.0 450.0C938.0 456.7 961.3 445.0 980.0 432.0C998.7 419.0 1021.7 390.3 1032.0 372.0C1042.3 353.7 1046.3 331.3 1042.0 322.0C1037.7 312.7 1011.0 311.0 1006.0 316.0C1001.0 321.0 1002.7 356.0 1012.0 352.0C1021.3 348.0 1047.3 315.7 1062.0 292.0C1076.7 268.3 1085.3 228.7 1100.0 210.0C1114.7 191.3 1126.7 185.7 1150.0 180.0C1173.3 174.3 1225.0 176.7 1240.0 176.0" />
                  <path className="xmap__dots" d="M-40.0 470.0C-13.3 466.7 80.0 456.3 120.0 450.0C160.0 443.7 178.3 443.3 200.0 432.0C221.7 420.7 243.3 399.0 250.0 382.0C256.7 365.0 247.7 338.0 240.0 330.0C232.3 322.0 208.3 326.3 204.0 334.0C199.7 341.7 203.7 376.7 214.0 376.0C224.3 375.3 248.3 357.7 266.0 330.0C283.7 302.3 302.3 221.3 320.0 210.0C337.7 198.7 353.7 242.0 372.0 262.0C390.3 282.0 413.7 308.3 430.0 330.0C446.3 351.7 455.0 372.0 470.0 392.0C485.0 412.0 501.7 443.3 520.0 450.0C538.3 456.7 560.3 445.0 580.0 432.0C599.7 419.0 626.3 390.3 638.0 372.0C649.7 353.7 654.0 331.3 650.0 322.0C646.0 312.7 619.0 311.0 614.0 316.0C609.0 321.0 610.7 354.7 620.0 352.0C629.3 349.3 653.3 323.7 670.0 300.0C686.7 276.3 703.0 216.3 720.0 210.0C737.0 203.7 753.7 242.0 772.0 262.0C790.3 282.0 813.3 308.3 830.0 330.0C846.7 351.7 857.0 372.0 872.0 392.0C887.0 412.0 902.0 443.3 920.0 450.0C938.0 456.7 961.3 445.0 980.0 432.0C998.7 419.0 1021.7 390.3 1032.0 372.0C1042.3 353.7 1046.3 331.3 1042.0 322.0C1037.7 312.7 1011.0 311.0 1006.0 316.0C1001.0 321.0 1002.7 356.0 1012.0 352.0C1021.3 348.0 1047.3 315.7 1062.0 292.0C1076.7 268.3 1085.3 228.7 1100.0 210.0C1114.7 191.3 1126.7 185.7 1150.0 180.0C1173.3 174.3 1225.0 176.7 1240.0 176.0" mask="url(#xReveal)" />
                  <path id="xRoute" className="xmap__route" d="M-40.0 470.0C-13.3 466.7 80.0 456.3 120.0 450.0C160.0 443.7 178.3 443.3 200.0 432.0C221.7 420.7 243.3 399.0 250.0 382.0C256.7 365.0 247.7 338.0 240.0 330.0C232.3 322.0 208.3 326.3 204.0 334.0C199.7 341.7 203.7 376.7 214.0 376.0C224.3 375.3 248.3 357.7 266.0 330.0C283.7 302.3 302.3 221.3 320.0 210.0C337.7 198.7 353.7 242.0 372.0 262.0C390.3 282.0 413.7 308.3 430.0 330.0C446.3 351.7 455.0 372.0 470.0 392.0C485.0 412.0 501.7 443.3 520.0 450.0C538.3 456.7 560.3 445.0 580.0 432.0C599.7 419.0 626.3 390.3 638.0 372.0C649.7 353.7 654.0 331.3 650.0 322.0C646.0 312.7 619.0 311.0 614.0 316.0C609.0 321.0 610.7 354.7 620.0 352.0C629.3 349.3 653.3 323.7 670.0 300.0C686.7 276.3 703.0 216.3 720.0 210.0C737.0 203.7 753.7 242.0 772.0 262.0C790.3 282.0 813.3 308.3 830.0 330.0C846.7 351.7 857.0 372.0 872.0 392.0C887.0 412.0 902.0 443.3 920.0 450.0C938.0 456.7 961.3 445.0 980.0 432.0C998.7 419.0 1021.7 390.3 1032.0 372.0C1042.3 353.7 1046.3 331.3 1042.0 322.0C1037.7 312.7 1011.0 311.0 1006.0 316.0C1001.0 321.0 1002.7 356.0 1012.0 352.0C1021.3 348.0 1047.3 315.7 1062.0 292.0C1076.7 268.3 1085.3 228.7 1100.0 210.0C1114.7 191.3 1126.7 185.7 1150.0 180.0C1173.3 174.3 1225.0 176.7 1240.0 176.0" />
                  <g className="xmap__plane" id="xPlane">
                    <g transform="translate(-14 -14)">
                      <use href="#x-plane" width="28" height="28" />
                    </g>
                  </g>
                </svg>
                <ol className="xsteps">
                  <li className="xstep xstep--down xstep--c1" style={{ "--x": "9.677%", "--y": "68.182%", "--i": "0" }}>
                    <div className="xdisc" aria-hidden="true">
                      <span className="xdisc__tab" />
                      <span className="xdisc__tab xdisc__tab--b" />
                      <span className="xdisc__face">
                        <svg>
                          <use href="#x-select" />
                        </svg>
                      </span>
                      <b className="xdisc__n">01</b>
                    </div>
                    <div className="xstep__txt">
                      <h3>
                        <span>01.</span>
                        {" "}Product Selection &amp; Requirements
                      </h3>
                      <p>
                        We help you identify the right products based on your country's market needs, technical specifications, and import requirements.
                      </p>
                    </div>
                  </li>
                  <li className="xstep xstep--up xstep--c2" style={{ "--x": "25.806%", "--y": "31.818%", "--i": "1" }}>
                    <div className="xdisc" aria-hidden="true">
                      <span className="xdisc__tab" />
                      <span className="xdisc__tab xdisc__tab--b" />
                      <span className="xdisc__face">
                        <svg>
                          <use href="#x-reg" />
                        </svg>
                      </span>
                      <b className="xdisc__n">02</b>
                    </div>
                    <div className="xstep__txt">
                      <h3>
                        <span>02.</span>
                        {" "}Registration &amp; Onboarding
                      </h3>
                      <p>We guide you through the initial registration, documentation, and onboarding requirements to get your import journey started.</p>
                    </div>
                  </li>
                  <li className="xstep xstep--down xstep--c3" style={{ "--x": "41.935%", "--y": "68.182%", "--i": "2" }}>
                    <div className="xdisc" aria-hidden="true">
                      <span className="xdisc__tab" />
                      <span className="xdisc__tab xdisc__tab--b" />
                      <span className="xdisc__face">
                        <svg>
                          <use href="#x-tech" />
                        </svg>
                      </span>
                      <b className="xdisc__n">03</b>
                    </div>
                    <div className="xstep__txt">
                      <h3>
                        <span>03.</span>
                        {" "}Technical Guidance &amp; Compliance
                      </h3>
                      <p>Our team assists with product specifications, applicable quality standards, documentation, and import regulations.</p>
                    </div>
                  </li>
                  <li className="xstep xstep--up xstep--c4" style={{ "--x": "58.065%", "--y": "31.818%", "--i": "3" }}>
                    <div className="xdisc" aria-hidden="true">
                      <span className="xdisc__tab" />
                      <span className="xdisc__tab xdisc__tab--b" />
                      <span className="xdisc__face">
                        <svg>
                          <use href="#x-qc" />
                        </svg>
                      </span>
                      <b className="xdisc__n">04</b>
                    </div>
                    <div className="xstep__txt">
                      <h3>
                        <span>04.</span>
                        {" "}Quality Control &amp; Inspection
                      </h3>
                      <p>
                        We coordinate quality checks to ensure the products meet agreed specifications and applicable quality requirements before dispatch.
                      </p>
                    </div>
                  </li>
                  <li className="xstep xstep--down xstep--c5" style={{ "--x": "74.194%", "--y": "68.182%", "--i": "4" }}>
                    <div className="xdisc" aria-hidden="true">
                      <span className="xdisc__tab" />
                      <span className="xdisc__tab xdisc__tab--b" />
                      <span className="xdisc__face">
                        <svg>
                          <use href="#x-pack" />
                        </svg>
                      </span>
                      <b className="xdisc__n">05</b>
                    </div>
                    <div className="xstep__txt">
                      <h3>
                        <span>05.</span>
                        {" "}Packaging &amp; Logistics Planning
                      </h3>
                      <p>We help arrange suitable packaging and shipping schedules to ensure safe and efficient transportation.</p>
                    </div>
                  </li>
                  <li className="xstep xstep--up xstep--c6" style={{ "--x": "88.710%", "--y": "31.818%", "--i": "5" }}>
                    <div className="xdisc" aria-hidden="true">
                      <span className="xdisc__tab" />
                      <span className="xdisc__tab xdisc__tab--b" />
                      <span className="xdisc__face">
                        <svg>
                          <use href="#x-ship" />
                        </svg>
                      </span>
                      <b className="xdisc__n">06</b>
                    </div>
                    <div className="xstep__txt">
                      <h3>
                        <span>06.</span>
                        {" "}Shipping &amp; Shipment Tracking
                      </h3>
                      <p>We coordinate shipment dispatch from India and keep you informed about shipping progress and relevant documentation.</p>
                    </div>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </section>
        <section className="dncta">
          <div className="dncta__bg" aria-hidden="true">
            <img src="/assets/img/dn/containers.jpg" alt="International Export and Distribution by Nutranovel Additives" loading="lazy" />
          </div>
          <div className="wrap dncta__in rv">
            <span className="dncta__ic" aria-hidden="true">
              <svg>
                <use href="#i-globe" />
              </svg>
            </span>
            <h2>
              Your Journey. Our Support.{" "}
              <span className="tint">Global Reach.</span>
            </h2>
            <p>
              From sourcing phytogenic feed additives in India to delivering them to your destination, we support you at every stage of the import process.
            </p>
            <div className="dncta__acts">
              <a className="btn btn--leaf" href={`mailto:${s.salesEmail}?subject=Enquiry%20from%20Nutranovel%20Website`}>
                Reach Us{" "}
                <svg className="ic ic--sm">
                  <use href="#i-arrow" />
                </svg>
              </a>
              {" "}
              <a className="btn btn--glass" href="/#featured">
                Explore Solutions{" "}
                <svg className="ic ic--sm">
                  <use href="#i-arrow" />
                </svg>
              </a>
            </div>
          </div>
        </section>
      </main>
    </Shell>
  );
}
