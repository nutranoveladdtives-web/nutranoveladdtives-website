import Sprite from './Sprite';
import SkipLink from './SkipLink';
import Progress from './Progress';
import Header from './Header';
import LegalHeader from './LegalHeader';
import Footer from './Footer';
import ToTop from './ToTop';
import Toast from './Toast';
import Loader from './Loader';
import Behaviour from './Behaviour';

/* Everything around a page's <main>: icons, header, footer and the page's scripts.
   pageClass/style replace the old <body class/style>, so the page stylesheets apply unchanged. */
export default function Shell({
  pageClass, style, active, home = false, legal = false, loader = false, noProgress = false, noToTop = false,
  toast = false, scripts = [], afterMain = null, afterToTop = null, children,
}) {
  return (
    <div className={pageClass ? `nn-page ${pageClass}` : 'nn-page'} style={style}>
      {home && <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('is-loading')" }} />}
      {loader && <Loader />}
      <Sprite />
      <SkipLink />
      {legal ? <LegalHeader /> : (
        <>
          {!noProgress && <Progress />}
          <Header active={active} home={home} />
        </>
      )}
      {children}
      {afterMain}
      <Footer />
      {!legal && !noToTop && <ToTop />}
      {afterToTop}
      {toast && <Toast />}
      <Behaviour scripts={legal ? scripts : [...scripts, 'search']} />
    </div>
  );
}
