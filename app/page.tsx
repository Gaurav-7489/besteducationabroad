import { Suspense } from "react";
import Hero from "@/components/sections/Hero";
import FinlandSpotlight from "@/components/sections/FinlandSpotlight";
import AudienceSplit from "@/components/sections/AudienceSplit";
import DestinationsStrip from "@/components/sections/DestinationsStrip";
import Announcement from "@/components/sections/Announcement";
import Universities from "@/components/sections/Universities";
import Programmes from "@/components/sections/Programmes";
import BlogRail from "@/components/sections/BlogRail";
import EnquirySection from "@/components/sections/EnquirySection";
import VideoBand from "@/components/VideoBand";
import StickyFit from "@/components/StickyFit";

export default function Home() {
  return (
    <>
      {/* The hero stays put while the Finland spotlight slides up over it. */}
      <div className="relative">
        <StickyFit>
          <Hero />
        </StickyFit>
        <Suspense>
          <FinlandSpotlight />
        </Suspense>
      </div>
      {/* Each section is its own Suspense boundary, so React hydrates them one at a
          time and lets the browser draw frames in between (smooth intro on phones). */}
      <Suspense><VideoBand src="/videos/brand-reveal.mp4" poster="/videos/brand-reveal-poster.jpg" label="Best Education Abroad brand film" className="py-14 md:py-20" /></Suspense>
      <Suspense><AudienceSplit /></Suspense>
      <Suspense><DestinationsStrip /></Suspense>
      <Suspense><Announcement /></Suspense>
      <Suspense><Universities /></Suspense>
      <Suspense><Programmes /></Suspense>
      <Suspense><BlogRail /></Suspense>
      <Suspense><EnquirySection /></Suspense>
    </>
  );
}
