import { SITE } from '../lib/site';
import TawkTo from '../components/TawkTo';
import '../styles/style.css';
import '../styles/shell.css';

export const metadata = {
  metadataBase: new URL(SITE),
  icons: {
    icon: [
      { url: '/favicon.ico?v=2', sizes: '48x48' },
      { url: '/assets/img/favicon-32.png?v=2', type: 'image/png', sizes: '32x32' },
      { url: '/assets/img/favicon-16.png?v=2', type: 'image/png', sizes: '16x16' },
    ],
    apple: '/assets/img/apple-touch-icon.png?v=2',
  },
  manifest: '/site.webmanifest',
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#1E7A62' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="js" suppressHydrationWarning>
      <head>
        {/* Google Tag Manager (container GTM-WNXFR5MV, snippet as supplied by the client) */}
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-WNXFR5MV" />
        <script dangerouslySetInnerHTML={{ __html: "window.dataLayer = window.dataLayer || [];\nfunction gtag(){dataLayer.push(arguments);}\ngtag('js', new Date());" }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>{children}<TawkTo /></body>
    </html>
  );
}
