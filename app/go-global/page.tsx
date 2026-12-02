import type { Metadata } from "next";
import { Compass, Eye, Filter, MapPin } from "lucide-react";
import { contact, universityServices } from "@/lib/site";
import PageHero from "@/components/sections/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal, SplitHeading, Stagger, StaggerItem } from "@/components/ui/Reveal";
import { LogoMarquee } from "@/components/sections/Universities";
import EnquirySection from "@/components/sections/EnquirySection";

export const metadata: Metadata = {
  title: "For Universities — India Market Development",
  description: "Expand your university into India. Local representation, market intelligence, a qualified student pipeline and full reporting from Best Education Abroad.",
};

const pillars = [
  { Icon: MapPin, title: "A local presence in India", text: "We represent your university to students, parents and schools, at events and in everyday communication, so your institution is known, not just listed." },
  { Icon: Compass, title: "Market direction grounded in evidence", text: "We identify which states and cities hold your strongest prospects and how your programmes should be positioned to meet real student demand." },
  { Icon: Filter, title: "A qualified pipeline, not a pile of enquiries", text: "Every prospective student is screened, counselled and matched to the right programme, then guided through application and followed up until the decision is made." },
  { Icon: Eye, title: "Full visibility", text: "You see the pipeline and the market activity behind it, with transparent reporting throughout." },
];

export default function GoGlobal() {
  return (
    <>
      <PageHero
        eyebrow="Your international team in India"
        title="Expand your university presence in India."
        highlight={["presence"]}
        intro="Best Education Abroad: India market development for universities. A partnership built on trust."
        image="/images/prog-engineering.webp"
      >
        <Button href="#discuss" size="lg">Request a discussion</Button>
        <Button href={contact.whatsapp} variant="outline" size="lg">WhatsApp {contact.phoneDisplay}</Button>
      </PageHero>

      <section className="container-x grid gap-10 py-24 lg:grid-cols-12">
        <Reveal className="text-xs uppercase tracking-[0.2em] text-muted lg:col-span-3">The India reality</Reveal>
        <div className="lg:col-span-9">
          <Reveal>
            <p className="font-display text-3xl font-medium leading-[1.2] sm:text-[2.6rem]">
              India does not reward those who simply arrive. It rewards those who are <span className="italic text-sun-deep">trusted.</span>
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-3xl text-lg leading-relaxed text-muted">
              Behind every enrolment is a family that has weighed its options, a school that has been consulted and a relationship built over time. Best Education Abroad (BEA) gives Finnish universities a place inside that circle.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="container-x pb-24">
        <SplitHeading text="What BEA brings to your institution" className="max-w-3xl text-4xl font-semibold sm:text-5xl" />
        <Stagger className="mt-12 grid gap-4 md:grid-cols-2">
          {pillars.map(({ Icon, title, text }, i) => (
            <StaggerItem key={title}>
              <div className="group h-full rounded-[28px] bg-white p-8 ring-1 ring-line transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:bg-ink hover:text-paper hover:shadow-2xl">
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-sun/30 text-ink transition-colors duration-500 group-hover:bg-sun">
                    <Icon className="size-5" />
                  </span>
                  <span className="font-display text-sm text-muted group-hover:text-white/40">0{i + 1}</span>
                </div>
                <h3 className="mt-8 text-2xl font-semibold">{title}</h3>
                <p className="mt-3 leading-relaxed text-muted transition-colors group-hover:text-white/70">{text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="grain relative mx-3 overflow-hidden rounded-[36px] bg-ink py-24 text-paper">
        <div className="container-x relative z-10 grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-sun">Why now</p>
            <h2 className="mt-4 text-4xl font-semibold leading-[1.05] sm:text-5xl">The universities that build early will be the ones remembered.</h2>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-white/70">
            <p>
              Indian families are looking beyond the traditional destinations, and the universities that build their presence early will be the ones remembered. Finland&apos;s reputation for quality education is a strong starting point; local trust is what turns interest into enrolment.
            </p>
            <ul className="flex flex-wrap gap-2">
              {universityServices.map((s) => (
                <li key={s} className="rounded-full bg-white/5 px-4 py-2 text-sm text-white/80 ring-1 ring-white/10 transition hover:bg-sun hover:text-ink">
                  {s}
                </li>
              ))}
            </ul>
            <Button href="/blogs/establish-your-university-representative-office-in-india-for-just-450-month" variant="sun">
              Representative office from €450/month
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20">
        <p className="container-x text-center text-xs uppercase tracking-[0.2em] text-muted">Institutions we work with</p>
        <LogoMarquee />
      </section>

      <div className="container-x text-center">
        <SplitHeading text="Let's build your India pipeline together" className="mx-auto max-w-3xl text-4xl font-semibold sm:text-5xl" highlight={["together"]} />
        <Reveal className="mx-auto mt-5 max-w-xl text-muted">
          If your institution is ready to develop the Indian market, we would welcome a conversation about a structured partnership. Get in touch: WhatsApp {contact.phoneDisplay} or {contact.email}.
        </Reveal>
      </div>
      <EnquirySection id="discuss" title="Request an India market development discussion" />
    </>
  );
}
