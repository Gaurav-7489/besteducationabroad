import type { Metadata } from "next";
import { howBeaWorks, studentServices, videos } from "@/lib/site";
import ConsultationCTA, { TrustedBy } from "@/components/sections/ConsultationCTA";
import Spotlight from "@/components/sections/Spotlight";
import SuccessStories from "./SuccessStories";
import PageHero from "@/components/sections/PageHero";
import Programmes from "@/components/sections/Programmes";
import Universities from "@/components/sections/Universities";
import EnquirySection from "@/components/sections/EnquirySection";
import { EnquiryButton } from "@/components/smartconnect/EnquiryButton";
import { Button } from "@/components/ui/Button";
import { Reveal, SplitHeading } from "@/components/ui/Reveal";
import YouTube from "@/components/YouTube";
import StepsTimeline from "./StepsTimeline";
import VideoBand from "@/components/VideoBand";

export const metadata: Metadata = {
  title: "Study Abroad: Guidance for Students",
  description: "Transparent, personalised guidance for choosing programmes, preparing applications and planning your international education journey.",
};

export default function ForStudents() {
  return (
    <>
      <PageHero
        eyebrow="Student's Zone"
        title="Plan your education abroad."
        intro="Transparent, personalised guidance for choosing programmes, preparing applications and planning your international education journey."
        image="/images/students-group.webp"
      >
        <Button href="/find-out" variant="sun" size="lg">Find Out what suits you</Button>
        <EnquiryButton enquiry={{ kind: "assessment" }} size="lg">Get your eligibility assessment</EnquiryButton>
        <Button href="/destination" variant="outline" size="lg">Explore destinations</Button>
      </PageHero>

      <VideoBand src="/videos/students-walking.mp4" poster="/videos/students-walking-poster.webp" label="International students on a university campus" tall className="pt-16 md:pt-24" />

      <section className="container-x pt-16 md:pt-24">
        <div className="grid gap-10 rounded-[36px] bg-white p-8 ring-1 ring-line sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted">{howBeaWorks.title}</p>
            <h2 className="mt-3 text-4xl font-bold sm:text-5xl">{howBeaWorks.tagline}</h2>
          </div>
          <div className="space-y-6 text-lg leading-relaxed lg:col-span-7">
            <p>{howBeaWorks.intro}</p>
            {howBeaWorks.blocks.map((b) => (
              <div key={b.title} className="border-l-4 border-sun pl-5">
                <h3 className="text-xl font-bold">{b.title}</h3>
                <p className="mt-1 text-base text-muted">{b.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-x py-16 md:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="min-w-0 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <SplitHeading text="How we help" className="mt-3 text-4xl font-bold leading-[1.05] sm:text-5xl" />
            {/* Phones: edge to edge across the screen */}
            <Reveal className="-mx-5 mt-8 sm:mx-0">
              <YouTube id={videos.students} title="Study abroad with BEA" bleed />
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <StepsTimeline steps={studentServices} />
          </div>
        </div>
      </section>

      <Programmes />
      <Universities />
      <SuccessStories />
      <div className="mx-3 overflow-hidden rounded-[40px]">
        <Spotlight />
      </div>
      <ConsultationCTA />
      <TrustedBy />
      <EnquirySection />
    </>
  );
}
