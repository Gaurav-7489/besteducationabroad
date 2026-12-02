import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import EnquirySection from "@/components/sections/EnquirySection";
import { Button } from "@/components/ui/Button";
import DestinationStack from "./DestinationStack";

export const metadata: Metadata = {
  title: "Destinations — Finland, Ireland, Canada, Japan, Europe & USA",
  description: "Study in Finland, Ireland, Canada, Japan, Europe and the USA with Best Education Abroad's partner universities and programmes.",
};

export default function Destination() {
  return (
    <>
      <PageHero
        eyebrow="Destinations"
        title="Where will your degree take you?"
        highlight={["degree"]}
        intro="Finland is our home ground, with official partnerships across its universities. We also guide students to strong programmes in Ireland, Canada, Japan, wider Europe and the USA."
      >
        <Button href="#enquire" size="lg">Help me choose</Button>
      </PageHero>
      <DestinationStack />
      <EnquirySection />
    </>
  );
}
