import Hero from "@/components/sections/Hero";
import AudienceSplit from "@/components/sections/AudienceSplit";
import DestinationsStrip from "@/components/sections/DestinationsStrip";
import Announcement from "@/components/sections/Announcement";
import Universities from "@/components/sections/Universities";
import Programmes from "@/components/sections/Programmes";
import BlogRail from "@/components/sections/BlogRail";
import EnquirySection from "@/components/sections/EnquirySection";

export default function Home() {
  return (
    <>
      <Hero />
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
