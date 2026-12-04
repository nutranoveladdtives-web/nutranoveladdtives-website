import Script from 'next/script';

/* tawk.to live chat + visitor alerts (see who is on the site in the tawk.to app).
   IDs come from tawk.to > Administration > Channels > Chat Widget: the link https://embed.tawk.to/<PROPERTY>/<WIDGET>.
   Leave PROPERTY empty to switch the widget off. */
const PROPERTY = '6b1265e0ccbe673cf8de96e0';
const WIDGET = '1k8vtrtkq';

export default function TawkTo() {
  if (!PROPERTY) return null;
  return (
    <Script id="tawk" strategy="lazyOnload">{`
var Tawk_API = Tawk_API || {}, Tawk_LoadStart = new Date();
// bottom-right, stacked above the back-to-top button (52px at right/bottom 22px); on the left its greeting covered hero buttons
Tawk_API.customStyle = { visibility: {
  desktop: { position: 'br', xOffset: 16, yOffset: 86 },
  mobile: { position: 'br', xOffset: 8, yOffset: 70 } } };
(function () { var s = document.createElement('script'); s.async = true;
  s.src = 'https://embed.tawk.to/${PROPERTY}/${WIDGET}'; s.charset = 'UTF-8'; s.setAttribute('crossorigin', '*');
  document.body.appendChild(s); })();
`}</Script>
  );
}
