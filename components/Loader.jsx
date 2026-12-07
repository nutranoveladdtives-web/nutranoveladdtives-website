/* Home page intro loader. */
export default function Loader() {
  return (
    <div className="loader" id="loader" role="status" aria-label="Loading Nutranovel Additives">
      <div className="loader__in">
        <img className="loader__logo" src="/assets/img/logo-full.png" alt="Nutranovel Additives" width="418" height="97" />
        <p className="loader__tag">Additives that express naturally</p>
        <div className="loader__meter" aria-hidden="true">
          <span className="loader__bar">
            <i />
          </span>
        </div>
      </div>
    </div>
  );
}
