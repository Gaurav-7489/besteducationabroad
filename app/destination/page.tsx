import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import EnquirySection from "@/components/sections/EnquirySection";
import { Button } from "@/components/ui/Button";
import DestinationStack from "./DestinationStack";
import Services from "./Services";
import ConsultationCTA, { TrustedBy } from "@/components/sections/ConsultationCTA";
import VideoBand from "@/components/VideoBand";

export const metadata: Metadata = {
  title: "Destinations: Finland, Ireland, Canada, Japan, Europe & USA",
  description: "Study in Finland, Ireland, Canada, Japan, Europe and the USA with Best Education Abroad's partner universities and programmes.",
};

export default function Destination() {
  return (
    <>
      <PageHero
        eyebrow="Destinations"
        title="Study destinations"
        intro="Finland, Ireland, Canada, Japan, Europe and the USA."
      >
        <Button href="#enquire" size="lg">Help me choose</Button>
      </PageHero>
      <VideoBand src="/videos/student-university.mp4" poster="/videos/student-university-poster.jpg" label="A student studying at a university library" tall className="pt-16 md:pt-24" />
      <DestinationStack />
      <Services />
      <ConsultationCTA />
      <TrustedBy />
      <EnquirySection />
    </>
  );
}
