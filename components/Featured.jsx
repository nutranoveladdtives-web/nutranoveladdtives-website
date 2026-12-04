import { Fragment } from 'react';
import { SPECIES } from '../lib/products';

const pad = n => String(n).padStart(2, '0');

/* Home page product slider: one slide per product, in the order set in Sanity. */
export default function Featured({ products }) {
  return (
    <section className="sec featured" id="featured">
      <div className="wrap">
        <div className="fcard" id="fcard" aria-roledescription="carousel" aria-label="Hero products">
          <div className="fcard__top">
            <span className="fcard__count" id="fCount">{`01 / ${pad(products.length)}`}</span>
          </div>
          <div className="fslides">
            {products.map((p, i) => (
              <article className={i === 0 ? 'fslide is-on' : 'fslide'} aria-roledescription="slide" aria-label={p.name} key={p.route}>
                <div className={p.imgs.length > 1 ? 'fslide__vis fslide__vis--duo' : 'fslide__vis'} style={{ '--pack': p.pack }}>
                  {p.imgs.map((m, k) => (
                    <Fragment key={k}>
                      {k > 0 && ' '}
                      <img className={`pk ${m.cls}`} src={m.src} alt={m.alt} loading="lazy" />
                    </Fragment>
                  ))}
                </div>
                <div className="fslide__copy">
                  <span className={`tag ${p.tagCls}`}>{p.tag}</span>
                  <h2 className="fslide__name">
                    {p.name}
                    {p.mark && <sup>{p.mark}</sup>}
                  </h2>
                  <p className="fslide__sub">{p.sub}</p>
                  <p>{p.desc}</p>
                  <ul className="ticks">
                    {p.ticks.map(t => <li key={t}>{t}</li>)}
                  </ul>
                  <ul className="fslide__for" aria-label="Suitable for">
                    {p.species.map(k => (
                      <li key={k}>
                        <svg aria-hidden="true">
                          <use href={`#${SPECIES[k].icon}`} />
                        </svg>
                        {SPECIES[k].label}
                      </li>
                    ))}
                  </ul>
                  <div className="fslide__ctas">
                    <a className="btn btn--solid" href={`/${p.route}`}>
                      Explore Solution{' '}
                      <svg className="ic ic--sm">
                        <use href="#i-arrow" />
                      </svg>
                    </a>
                    {' '}
                    <a className="btn btn--ghost" href="#" data-lead={p.brochure}>
                      Product Brochure{' '}
                      <svg className="ic ic--sm">
                        <use href="#i-down" />
                      </svg>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="fcard__foot">
            <span className="fcard__bar" aria-hidden="true">
              <i id="fBar" />
            </span>
            {' '}
            <button className="rbtn" id="fPrev" aria-label="Previous product">
              <svg className="ic ic--sm">
                <use href="#i-arrow-l" />
              </svg>
            </button>
            <div className="ftabs" role="tablist" aria-label="Choose product">
              {products.map((p, i) => (
                <Fragment key={p.route}>
                  {i > 0 && ' '}
                  <button role="tab" aria-selected={i === 0 ? 'true' : 'false'} className={i === 0 ? 'is-on' : undefined}>{p.name}</button>
                </Fragment>
              ))}
            </div>
            <button className="rbtn" id="fNext" aria-label="Next product">
              <svg className="ic ic--sm">
                <use href="#i-arrow" />
              </svg>
            </button>
            <div className="leafdots" aria-hidden="true">
              {products.map((p, i) => <i key={p.route} className={i === 0 ? 'is-on' : undefined} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
