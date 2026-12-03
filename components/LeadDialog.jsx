/* Catalogue / brochure download form (home + product pages). */
export default function LeadDialog() {
  return (
    <dialog className="lead" id="lead" aria-labelledby="leadTitle">
      <button className="icon-btn lead__x" type="button" data-lead-close aria-label="Close">
        <svg className="ic">
          <use href="#i-close" />
        </svg>
      </button>
      <form className="lead__step" id="leadForm" noValidate>
        <span className="lead__ic" aria-hidden="true">
          <svg className="ic">
            <use href="#i-down" />
          </svg>
        </span>
        <h3 className="lead__t" id="leadTitle">
          Download{" "}
          <span id="leadDoc">Product Catalogue</span>
        </h3>
        <p className="lead__sub">Share a few details and our team will email it to you shortly.</p>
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
          Submit{" "}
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
        <a className="btn btn--solid btn--block" id="leadFile" href="#" download>
          Download again{" "}
          <svg className="ic ic--sm">
            <use href="#i-down" />
          </svg>
        </a>
        {" "}
        <button className="btn btn--line btn--block" type="button" data-lead-close>Close</button>
      </div>
    </dialog>
  );
}
