import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import EnquirySection from "@/components/sections/EnquirySection";
import Flag from "@/components/Flag";
import { Button } from "@/components/ui/Button";
import DestinationStack from "./DestinationStack";
import ConsultationCTA, { TrustedBy } from "@/components/sections/ConsultationCTA";
import VideoBand from "@/components/VideoBand";
import { destinations } from "@/lib/site";

const names = destinations.map((d) => d.country);

export const metadata: Metadata = {
  title: "Destinations: Italy, Japan, Finland, Germany, Canada and more",
  description: `Study abroad with Best Education Abroad: ${names.join(", ")}.`,
};

export default function Destination() {
  return (
    <>
      <PageHero
        eyebrow="Destination"
        title="Study destinations"
        intro={`${names.length} countries, from public universities in Italy to MBBS in Georgia. Pick one to jump straight to it.`}
      >
        <Button href="/find-out/destinations" size="lg">Compare countries in Find Out</Button>
        <Button href="#enquire" variant="outline" size="lg">Help me choose</Button>
      </PageHero>
      {/* Jump list, so nobody has to scroll through every country. */}
      <nav aria-label="Countries" className="container-x pt-10">
        <ul className="flex flex-wrap gap-2">
          {destinations.map((d) => (
            <li key={d.slug}>
              <a href={`#${d.slug}`} className="inline-flex h-11 items-center gap-2 rounded-full bg-white pl-2 pr-4 text-[15px] font-medium ring-1 ring-line transition-colors hover:bg-sun">
                <Flag country={d.country} round size={26} /> {d.country}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <VideoBand src="/videos/student-university.mp4" poster="/videos/student-university-poster.jpg" label="A student studying at a university library" tall className="pt-12 md:pt-16" />
      <DestinationStack />
      <section className="bg-ink py-16 text-center text-paper">
        <p className="container-x text-3xl font-bold leading-tight sm:text-5xl">
          Your Study Abroad Journey, <span className="text-sun">Our Expertise</span>, Your Success Story
        </p>
      </section>
      <ConsultationCTA />
      <TrustedBy />
      <EnquirySection />
    </>
  );
}
