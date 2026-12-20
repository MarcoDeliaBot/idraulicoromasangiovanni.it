/**
 * Root Layout Light Theme — idraulicoromasangiovanni.it
 * Regola Aurea 1:1: template '%s', default 'Idraulico San Giovanni'
 * Autore: Marco D'Elia
 */
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StickyMobileBar from '@/components/StickyMobileBar';
import { SITE_CONFIG } from '@/data/siteConfig';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    template: '%s',
    default: 'Idraulico San Giovanni',
  },
  description: SITE_CONFIG.description,
  authors: [{ name: SITE_CONFIG.author }],
  alternates: {
    canonical: `${SITE_CONFIG.url}/`,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/icon.svg',
    apple: '/icon.svg',
  },
  manifest: '/manifest.webmanifest',
  openGraph: {
    type: 'website',
    locale: 'it_IT',
    url: `${SITE_CONFIG.url}/`,
    siteName: SITE_CONFIG.name,
    title: 'Idraulico San Giovanni',
    description: SITE_CONFIG.description,
  },
  other: {
    version: SITE_CONFIG.version,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className={`${inter.variable} font-sans`}>
      <head>
        {/* Google Analytics: gruppo nell'account Primo su Google (20/12/2026) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-RTXMJWTD9Q" />
        <script dangerouslySetInnerHTML={{ __html: "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-RTXMJWTD9Q');(function(){function ev(n,p){if(typeof window.gtag==='function')window.gtag('event',n,p);}document.addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(!a)return;var h=a.getAttribute('href')||'';if(/^tel:/i.test(h))ev('click_telefono',{link_url:h});else if(/wa\\.me|api\\.whatsapp\\.com|^whatsapp:/i.test(h))ev('click_whatsapp',{link_url:h});},true);document.addEventListener('submit',function(e){var f=e.target;ev('invio_modulo',{form_id:(f&&(f.id||f.getAttribute('name')))||''});},true);})();" }} />

        <meta name="geo.region" content="IT-RM" />
        <meta name="geo.placename" content="Roma San Giovanni" />
        <meta
          name="geo.position"
          content={`${SITE_CONFIG.geo.latitude};${SITE_CONFIG.geo.longitude}`}
        />
        <meta
          name="ICBM"
          content={`${SITE_CONFIG.geo.latitude}, ${SITE_CONFIG.geo.longitude}`}
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col bg-white text-slate-700 selection:bg-sky-600 selection:text-white">
        <Header />
        <div className="flex-grow">{children}</div>
        <Footer />
        <StickyMobileBar />
      </body>
    </html>
  );
}

