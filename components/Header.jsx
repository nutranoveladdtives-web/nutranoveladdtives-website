import { Fragment } from 'react';
import { getSettings } from '../lib/settings';
import { getProducts, searchIndex } from '../lib/products';
import { sanity } from '../lib/sanity';
/* Site header, search bar and mobile drawer. `active` is the top-menu label of the current page. */
export default async function Header({ active, home = false }) {
  const [s, products, posts] = await Promise.all([
    getSettings(), getProducts(),
    sanity('*[_type == "post" && defined(slug.current)] | order(publishedAt desc){ title, "slug": slug.current, category }').catch(() => []),
  ]);
  const on = label => (label === active ? ' is-on' : '');
  const cur = label => (label === active ? 'page' : undefined);
  return (
    <>
    <header className="hdr hdr--over" id="hdr">
      <div className="wrap hdr__in">
        <a className="brand" href="/" aria-label="Nutranovel Additives — home">
          <span className="brand__crop">
            <img src="/assets/img/logo.png" alt="Nutranovel Additives Official Logo – Phytogenic Feed Additives and Animal Nutrition Solutions" width="600" height="378" />
          </span>
        </a>
        <nav className="nav" aria-label="Primary">
          <a className={"nav__a" + on("Home")} href={home ? "#top" : "/"} data-spy={home ? "top" : undefined} aria-current={cur("Home")}>Home</a>
          <div className="nav__item" data-dd>
            <a className={"nav__a" + on("Solutions")} aria-current={cur("Solutions")} href="/solutions" aria-haspopup="true" aria-expanded="false">
              Solutions
              <svg className="nav__chev" aria-hidden="true">
                <use href="#i-chev" />
              </svg>
            </a>
            <div className="dd dd--sol">
              <div className="dd__in">
                <div className="dd__col">
                  <p className="dd__label">Species</p>
                  <div className="dd__list">
                    <a className="dd__a" href="/solutions?species=poultry">
                      <span className="dd__ic">
                        <svg>
                          <use href="#s-poultry" />
                        </svg>
                      </span>
                      <span>
                        <b>Poultry</b>
                      </span>
                    </a>
                    {" "}
                    <a className="dd__a" href="/solutions?species=cattle">
                      <span className="dd__ic">
                        <svg>
                          <use href="#s-cattle" />
                        </svg>
                      </span>
                      <span>
                        <b>Cattle</b>
                      </span>
                    </a>
                    {" "}
                    <a className="dd__a" href="/solutions?species=swine">
                      <span className="dd__ic">
                        <svg>
                          <use href="#s-pig" />
                        </svg>
                      </span>
                      <span>
                        <b>Swine</b>
                      </span>
                    </a>
                    {" "}
                    <a className="dd__a" href="/solutions?species=aquaculture">
                      <span className="dd__ic">
                        <svg>
                          <use href="#s-aqua" />
                        </svg>
                      </span>
                      <span>
                        <b>Aquaculture</b>
                      </span>
                    </a>
                    {" "}
                    <a className="dd__a" href="/solutions?species=companion">
                      <span className="dd__ic">
                        <svg>
                          <use href="#s-dog" />
                        </svg>
                      </span>
                      <span>
                        <b>Companion Animal</b>
                      </span>
                    </a>
                  </div>
                </div>
                <div className="dd__col">
                  <p className="dd__label">Products</p>
                  <div className="dd__grid">
                    {products.map((p, i) => (
                      <Fragment key={p.route}>
                        {i > 0 && " "}
                        <a className="dd__p" href={`/${p.route}`}>
                          <i />
                          {p.name}
                        </a>
                      </Fragment>
                    ))}
                  </div>
                  <a className="dd__all" href="/solutions#products">
                    View all products{" "}
                    <svg className="ic ic--sm">
                      <use href="#i-arrow" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <a className={"nav__a" + on("Distribution Network")} aria-current={cur("Distribution Network")} href="/distribution-network">Distribution Network</a>
          <div className="nav__item" data-dd>
            <a className={"nav__a" + on("Knowledge Hub")} aria-current={cur("Knowledge Hub")} href="/scientific-publications" aria-haspopup="true" aria-expanded="false">
              Knowledge Hub
              <svg className="nav__chev" aria-hidden="true">
                <use href="#i-chev" />
              </svg>
            </a>
            <div className="dd">
              <div className="dd__in">
                <a className="dd__a" href="/scientific-publications">
                  <span className="dd__ic">
                    <svg>
                      <use href="#i-doc" />
                    </svg>
                  </span>
                  <span>
                    <b>Scientific Publication</b>
                    <small>Published articles &amp; papers</small>
                  </span>
                </a>
                {" "}
                <a className="dd__a" href="/blog">
                  <span className="dd__ic">
                    <i className="ic-m ic-m--blog" aria-hidden="true" />
                  </span>
                  <span>
                    <b>Blog</b>
                    <small>Insights on phytogenics</small>
                  </span>
                </a>
                {" "}
                <a className="dd__a" href="/posters">
                  <span className="dd__ic">
                    <i className="ic-m ic-m--poster" aria-hidden="true" />
                  </span>
                  <span>
                    <b>Posters</b>
                    <small>Featured at GA, Livestock &amp; Poultry</small>
                  </span>
                </a>
              </div>
            </div>
          </div>
          <div className="nav__item" data-dd>
            <a className={"nav__a" + on("About Us")} aria-current={cur("About Us")} href="/about-us" aria-haspopup="true" aria-expanded="false">
              About Us
              <svg className="nav__chev" aria-hidden="true">
                <use href="#i-chev" />
              </svg>
            </a>
            <div className="dd">
              <div className="dd__in">
                <a className="dd__a" href="/locations">
                  <span className="dd__ic">
                    <svg>
                      <use href="#i-pin" />
                    </svg>
                  </span>
                  <span>
                    <b>Location</b>
                    <small>Bhiwandi · Ambernath · Thane</small>
                  </span>
                </a>
                {" "}
                <a className="dd__a" href="/careers">
                  <span className="dd__ic">
                    <i className="ic-m ic-m--career" aria-hidden="true" />
                  </span>
                  <span>
                    <b>Career</b>
                    <small>Grow with Nutranovel</small>
                  </span>
                </a>
              </div>
            </div>
          </div>
        </nav>
        <div className="hdr__tools">
          <button className="icon-btn" id="searchBtn" aria-label="Search" aria-expanded="false" aria-controls="searchBar">
            <svg className="ic">
              <use href="#i-search" />
            </svg>
          </button>
          {" "}
          <a className="btn btn--solid btn--sm hdr__cta" href={`mailto:${s.salesEmail}`}>
            <svg className="ic ic--sm">
              <use href="#i-phone" />
            </svg>
            Reach Us
          </a>
          {" "}
          <button className="icon-btn hdr__menu" id="menuBtn" aria-label="Open menu" aria-expanded="false" aria-controls="drawer">
            <svg className="ic">
              <use href="#i-menu" />
            </svg>
          </button>
        </div>
      </div>
      <div className="searchbar" id="searchBar" hidden>
        <form className="wrap searchbar__in" role="search">
          <svg className="ic">
            <use href="#i-search" />
          </svg>
          {" "}
          <input type="search" id="searchInput" placeholder="Search solutions, species, research…" aria-label="Search the site" autoComplete="off" data-index={JSON.stringify(searchIndex(products, posts || []))} />
          {" "}
          <span className="searchbar__hint">
            Try:{" "}
            <a href="/prokool">ProKooL</a>
            {" "}
            <a href="/metasync">Metasync</a>
            {" "}
            <a href="/solutions?species=poultry">Poultry</a>
            {" "}
            <a href="/solutions?species=swine">Swine</a>
          </span>
        </form>
        <ul className="wrap searchres" id="searchResults" role="listbox" aria-label="Search results" hidden />
      </div>
    </header>
    <div className="drawer" id="drawer" aria-hidden="true">
      <div className="drawer__panel">
        <div className="drawer__top">
          <span className="brand__crop">
            <img src="/assets/img/logo.png" alt="Nutranovel Additives Official Logo – Phytogenic Feed Additives and Animal Nutrition Solutions" width="600" height="378" />
          </span>
          {" "}
          <button className="icon-btn" id="menuClose" aria-label="Close menu">
            <svg className="ic">
              <use href="#i-close" />
            </svg>
          </button>
        </div>
        <nav className="drawer__nav" aria-label="Mobile">
          <a href="/">
            <svg className="ic">
              <use href="#i-home" />
            </svg>
            Home
          </a>
          <details className="drawer__acc">
            <summary>
              <svg className="ic">
                <use href="#i-leaf" />
              </svg>
              Solutions
              <svg className="ic ic--sm drawer__chev">
                <use href="#i-chev" />
              </svg>
            </summary>
            <div className="drawer__sub">
              <a href="/solutions">
                <b>View all solutions</b>
              </a>
              <p className="drawer__label">Species</p>
              <a href="/solutions?species=poultry">Poultry</a>
              {" "}
              <a href="/solutions?species=cattle">Cattle</a>
              {" "}
              <a href="/solutions?species=swine">Swine</a>
              {" "}
              <a href="/solutions?species=aquaculture">Aquaculture</a>
              {" "}
              <a href="/solutions?species=companion">Companion Animal</a>
              <p className="drawer__label">Products</p>
              {products.map((p, i) => (
                <Fragment key={p.route}>
                  {i > 0 && " "}
                  <a href={`/${p.route}`}>{p.name}</a>
                </Fragment>
              ))}
            </div>
          </details>
          <a href="/distribution-network">
            <svg className="ic">
              <use href="#i-globe" />
            </svg>
            Distribution Network
          </a>
          <details className="drawer__acc">
            <summary>
              <svg className="ic">
                <use href="#i-doc" />
              </svg>
              Knowledge Hub
              <svg className="ic ic--sm drawer__chev">
                <use href="#i-chev" />
              </svg>
            </summary>
            <div className="drawer__sub">
              <a href="/scientific-publications">Scientific Publication</a>
              {" "}
              <a href="/blog">Blog</a>
              {" "}
              <a href="/posters">Posters</a>
            </div>
          </details>
          <details className="drawer__acc">
            <summary>
              <svg className="ic">
                <use href="#i-users" />
              </svg>
              About Us
              <svg className="ic ic--sm drawer__chev">
                <use href="#i-chev" />
              </svg>
            </summary>
            <div className="drawer__sub">
              <a href="/about-us">Overview</a>
              {" "}
              <a href="/locations">Location</a>
              {" "}
              <a href="/careers">Career</a>
            </div>
          </details>
        </nav>
        <a className="btn btn--solid btn--block" href={`mailto:${s.salesEmail}`}>
          Reach Us{" "}
          <svg className="ic ic--sm">
            <use href="#i-arrow" />
          </svg>
        </a>
      </div>
    </div>
    </>
  );
}
