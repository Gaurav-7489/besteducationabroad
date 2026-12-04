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

export default function Home() {
  return (
    <>
      {/* The hero stays put while the Finland spotlight slides up over it. */}
      <div className="relative">
        <div className="sticky top-0">
          <Hero />
        </div>
        <FinlandSpotlight />
      </div>
      <VideoBand src="/videos/brand-reveal.mp4" poster="/videos/brand-reveal-poster.jpg" label="Best Education Abroad brand film" className="py-14 md:py-20" />
      <AudienceSplit />
      <DestinationsStrip />
      <Announcement />
      <Universities />
      <Programmes />
      <BlogRail />
      <EnquirySection />
    </>
  );
}
