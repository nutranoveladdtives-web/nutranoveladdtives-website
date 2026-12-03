export default function ToTop() {
  return (
    <a className="totop" id="totop" href="#top" aria-label="Back to top">
      <svg className="totop__ring" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="22" pathLength="1" />
      </svg>
      <svg className="ic ic--sm totop__ic">
        <use href="#i-arrow" />
      </svg>
    </a>
  );
}
