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
// bottom-left, so it does not cover the back-to-top button on the right
Tawk_API.customStyle = { visibility: {
  desktop: { position: 'bl', xOffset: 20, yOffset: 20 },
  mobile: { position: 'bl', xOffset: 10, yOffset: 10 } } };
(function () { var s = document.createElement('script'); s.async = true;
  s.src = 'https://embed.tawk.to/${PROPERTY}/${WIDGET}'; s.charset = 'UTF-8'; s.setAttribute('crossorigin', '*');
  document.body.appendChild(s); })();
`}</Script>
  );
}
