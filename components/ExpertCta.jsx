/* "Can't find what you're looking for?" call-to-action (home page and product pages). */
export default function ExpertCta({ id = 'contact' }) {
  return (
    <section className="sec sec--tight" id={id}>
      <div className="wrap">
        <div className="cta">
          <svg className="cta__leaf" aria-hidden="true">
            <use href="#i-sprig" />
          </svg>
          <div className="cta__copy">
            <h2>Can't Find What You're Looking For?</h2>
            <p>
              Get expert guidance on product selection, technical applications, and phytogenic solutions to meet your poultry and livestock nutrition needs.
            </p>
          </div>
          <div className="cta__acts">
            <a className="btn btn--solid" href="mailto:sales@nutranovel.com">
              Talk to Our Experts{" "}
              <svg className="ic ic--sm">
                <use href="#i-chat" />
              </svg>
            </a>
            {" "}
            <a className="btn btn--line" href="tel:+919892627362">
              <svg className="ic ic--sm">
                <use href="#i-phone" />
              </svg>
              +91 98926 27362
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
