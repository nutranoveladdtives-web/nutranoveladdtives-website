/* Slim header used on the legal pages. */
export default function LegalHeader() {
  return (
    <header className="hdr is-scrolled">
      <div className="wrap hdr__in">
        <a className="brand" href="/" aria-label="Nutranovel Additives — home">
          <span className="brand__crop">
            <img src="/assets/img/logo.png" alt="Nutranovel Additives Official Logo – Phytogenic Feed Additives and Animal Nutrition Solutions" width="600" height="378" />
          </span>
        </a>
        {" "}
        <a className="btn btn--line btn--sm legal__home" href="/">
          <svg className="ic ic--sm">
            <use href="#i-arrow-l" />
          </svg>
          Back to home
        </a>
      </div>
    </header>
  );
}
