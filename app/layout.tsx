import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingActions from "@/components/FloatingActions";
import JourneyPopup from "@/components/JourneyPopup";
import PageTransition from "@/components/PageTransition";
import SoundEffects from "@/components/SoundEffects";
import Cursor from "@/components/Cursor";

const bricolage = localFont({
  src: "../node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2",
  variable: "--font-bricolage",
  weight: "200 800",
  display: "swap",
});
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bricolage.variable} ${inter.variable}`}>
      <head>
        <link rel="preconnect" href="https://i.ytimg.com" />
      </head>
      <body className="min-h-dvh">
        <SmoothScroll>
          <Header />
          <main>{children}</main>
          <Footer />
          <FloatingActions />
          <JourneyPopup />
          <PageTransition />
          <SoundEffects />
          <Cursor />
        </SmoothScroll>
      </body>
    </html>
  );
}
