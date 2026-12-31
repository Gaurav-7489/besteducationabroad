import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Suspense } from "react";
import "./globals.css";
import MotionProvider from "@/components/MotionProvider";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import PageTransition from "@/components/PageTransition";
import LazyWidgets from "@/components/LazyWidgets";
import SmartConnect from "@/components/smartconnect/SmartConnect";

const inter = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.besteducationabroad.in"),
  title: { default: "Best Education Abroad | Study in Finland & Europe | India Market Development", template: "%s | Best Education Abroad" },
  description:
    "Best Education Abroad (BEA) gives students trusted, personalised guidance to study in Finland, across Europe, and in Japan, the USA, Canada and beyond, and helps universities build their presence in India.",
  icons: { icon: "/icon.png", apple: "/apple-icon.png" },
  openGraph: { siteName: "Best Education Abroad", type: "website", locale: "en_IN" },
};

export const viewport: Viewport = { themeColor: "#f7f5ef" };

/**
 * Runs before paint: the intro plays once per browser session. Once it has
 * finished (or on later pages), data-intro="done" lets hero animations start
 * straight away.
 */
// When Google Translate is active it swaps the page's text nodes; React then
// trips over the missing nodes on later updates. This guard (runs before React
// loads, only when a translation is active) makes those removals/inserts safe.
const translateGuard = `(function(){try{var m=document.cookie.match(/googtrans=\\/[^\\/]+\\/([^;]+)/);if(!m||m[1]==='en')return;var rc=Node.prototype.removeChild;Node.prototype.removeChild=function(c){if(c.parentNode!==this)return c;return rc.apply(this,arguments)};var ib=Node.prototype.insertBefore;Node.prototype.insertBefore=function(n,r){if(r&&r.parentNode!==this)return n;return ib.apply(this,arguments)}}catch(e){}})();`;

const introScript = `(function(){try{var d=document.documentElement;if(sessionStorage.getItem('bea-intro')||matchMedia('(prefers-reduced-motion: reduce)').matches){d.dataset.intro='done';return}sessionStorage.setItem('bea-intro','1');d.dataset.introPlay='1';setTimeout(function(){d.dataset.intro='done'},1750);setTimeout(function(){delete d.dataset.introPlay},4400)}catch(e){document.documentElement.dataset.intro='done'}})();`;

const WORDMARK = "Best Education Abroad";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: translateGuard + introScript }} />
        <noscript>
          <style>{`.preloader{display:none}`}</style>
        </noscript>
      </head>
      <body className="min-h-dvh">
        {/* Intro (pure CSS): the logo and name settle in, then the whole sheet lifts away.
            One sliding layer and four small ones, so phones keep up while the page loads. */}
        <div className="preloader" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo.webp" alt="" className="preloader__logo" width={96} height={96} />
          <span className="preloader__word">
            {WORDMARK.split(" ").map((word, i) => (
              <span key={word} style={{ animationDelay: `${0.12 + i * 0.09}s` }}>{word}</span>
            ))}
          </span>
        </div>
        <MotionProvider>
        <SmoothScroll>
          <Header />
          <main>{children}</main>
          <Suspense>
            <Footer />
          </Suspense>
          <FloatingActions />
          <PageTransition />
          <LazyWidgets />
          <SmartConnect />
        </SmoothScroll>
        </MotionProvider>
      </body>
    </html>
  );
}
