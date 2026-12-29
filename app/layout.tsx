import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Suspense } from "react";
import "./globals.css";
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
    "Best Education Abroad (BEA) helps universities build their presence, partnerships and student pipeline in India, and gives students transparent, personalised guidance to study in Finland, Europe, Canada, Ireland and Japan.",
  icons: { icon: "/images/logo-sm.png" },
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

const introScript = `(function(){try{var d=document.documentElement;if(sessionStorage.getItem('bea-intro')||matchMedia('(prefers-reduced-motion: reduce)').matches){d.dataset.intro='done';return}sessionStorage.setItem('bea-intro','1');d.dataset.introPlay='1';setTimeout(function(){d.dataset.intro='done'},2300);setTimeout(function(){delete d.dataset.introPlay},5200)}catch(e){document.documentElement.dataset.intro='done'}})();`;

const WORDMARK = "Best Education Abroad";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: translateGuard + introScript }} />
        <noscript>
          <style>{`.preloader{display:none}`}</style>
        </noscript>
        <link rel="preconnect" href="https://i.ytimg.com" />
      </head>
      <body className="min-h-dvh">
        {/* Intro (pure CSS, same choreography as Bhoomi Builders): logo pops in, the
            wordmark's letters rise, then the cream panel lifts away. */}
        <div className="preloader" aria-hidden="true">
          <div className="preloader__inner">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo-sm.png" alt="" className="preloader__logo" width={96} height={96} />
            <span className="preloader__word">
              {WORDMARK.split(" ").map((word, w, words) => {
                const start = words.slice(0, w).join(" ").length + (w ? 1 : 0);
                return (
                  <span key={w} className="preloader__w">
                    {[...word].map((ch, i) => (
                      <span key={i} style={{ "--i": start + i } as React.CSSProperties}>
                        {ch}
                      </span>
                    ))}
                  </span>
                );
              })}
            </span>
          </div>
        </div>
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
      </body>
    </html>
  );
}
