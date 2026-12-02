import type { Metadata } from "next";
import { studentServices, videos } from "@/lib/site";
import PageHero from "@/components/sections/PageHero";
import Programmes from "@/components/sections/Programmes";
import Universities from "@/components/sections/Universities";
import EnquirySection from "@/components/sections/EnquirySection";
import { Button } from "@/components/ui/Button";
import { Reveal, SplitHeading } from "@/components/ui/Reveal";
import YouTube from "@/components/YouTube";
import StepsTimeline from "./StepsTimeline";

export const metadata: Metadata = {
  title: "For Students — Study in Finland, Europe, USA & Japan",
  description: "Transparent, personalised guidance for choosing programmes, preparing applications and planning your international education journey.",
};

export default function ForStudents() {
  return (
    <>
      <PageHero
        eyebrow="For students & parents"
        title="Plan your Finland, Europe, USA and Japan education."
        highlight={["finland", "europe", "usa", "japan"]}
        intro="Transparent, personalised guidance for choosing programmes, preparing applications and planning your international education journey."
        image="/images/students-group.webp"
      >
        <Button href="#enquire" size="lg">Get your eligibility assessment</Button>
        <Button href="/destination" variant="outline" size="lg">Explore destinations</Button>
      </PageHero>

      <section className="container-x py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <Reveal className="text-xs uppercase tracking-[0.2em] text-muted">How we help</Reveal>
            <SplitHeading text="With you from first question to first semester." className="mt-3 text-4xl font-semibold leading-[1.05] sm:text-5xl" highlight={["first"]} />
            <Reveal className="mt-8">
              <YouTube id={videos.students} title="Study abroad with BEA" />
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <StepsTimeline steps={studentServices} />
          </div>
        </div>
      </section>

      <Programmes />
      <Universities />
      <EnquirySection />
    </>
  );
}
