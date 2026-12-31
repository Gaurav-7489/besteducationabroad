import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import EnquirySection from "@/components/sections/EnquirySection";
import Flag from "@/components/Flag";
import { Button } from "@/components/ui/Button";
import { FinlandTile, RegionTiles } from "@/components/sections/DestinationsStrip";
import { RegionUniversities } from "@/components/sections/Universities";
import DestinationStack from "./DestinationStack";
import ConsultationCTA, { TrustedBy } from "@/components/sections/ConsultationCTA";
import VideoBand from "@/components/VideoBand";
import { destinations, type Region } from "@/lib/site";

const names = destinations.map((d) => d.country);

export const metadata: Metadata = {
  title: "Destinations: Finland, Europe, Japan, USA, Canada and more",
  description: `Study abroad with Best Education Abroad: ${names.join(", ")}.`,
};

const groups: { region: Region; title: string }[] = [
  { region: "Finland", title: "Our focus" },
  { region: "Europe", title: "Europe" },
  { region: "World", title: "Beyond Europe" },
];

export default function Destination() {
  return (
    <>
      <PageHero
        eyebrow="Destination"
        title="Study destinations"
        intro={`Finland first, then the rest of Europe, Japan, the USA, Canada and more: ${names.length} countries in all.`}
      >
        <Button href="/find-out" size="lg">Search courses</Button>
        <Button href="#enquire" variant="outline" size="lg">Help me choose</Button>
      </PageHero>
      {/* Jump list, so nobody has to scroll through every country. */}
      <nav aria-label="Countries" className="container-x space-y-4 pt-10">
        {groups.map(({ region, title }) => (
          <div key={region} className="gap-4 sm:flex">
            <h2 className="mb-2 w-32 shrink-0 pt-3 font-sans text-[15px] font-medium leading-snug tracking-normal text-muted sm:mb-0">{title}</h2>
            <ul className="flex flex-wrap gap-2">
              {destinations.filter((d) => d.region === region).map((d) => (
                <li key={d.slug}>
                  <a href={`#${d.slug}`} className={`inline-flex h-11 items-center gap-2 rounded-full pl-2 pr-4 text-[15px] font-medium transition-colors ${region === "Finland" ? "bg-[#003580] text-white hover:bg-ink" : "bg-white ring-1 ring-line hover:bg-sun"}`}>
                    <Flag country={d.country} round size={26} /> {d.country}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
      <section id="finland" className="container-x scroll-mt-24 pb-14 pt-14 md:pb-20 md:pt-20"><FinlandTile /></section>
      <RegionUniversities region="Finland" />
      <VideoBand src="/videos/student-university.mp4" poster="/videos/student-university-poster.jpg" label="A student studying at a university library" tall className="pt-14 md:pt-20" />
      <h2 className="container-x pt-14 text-4xl font-bold sm:text-6xl md:pt-20">Europe</h2>
      <DestinationStack />
      <section className="container-x pb-16 md:pb-24">
        <h2 className="mb-7 text-4xl font-bold sm:text-6xl">Beyond Europe</h2>
        <RegionTiles region="World" ids />
      </section>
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
