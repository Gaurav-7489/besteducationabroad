import Image from "next/image";
import { whatsappHello } from "@/lib/smartconnect/whatsapp";
import { EnquiryButton } from "../smartconnect/EnquiryButton";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { LogoMarquee } from "./Universities";

/** "Book your consultation now" block from the original For Students / Destination pages. */
export default function ConsultationCTA() {
  return (
    <section className="container-x py-14 md:py-20">
      <div className="grid items-center overflow-hidden rounded-[36px] bg-ink text-paper lg:grid-cols-2">
        <div className="relative min-h-72 lg:min-h-[460px]">
          <Image src="/images/counselling.webp" alt="A student in a counselling session" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <Reveal className="p-8 sm:p-12">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-sun">Book your consultation now!</p>
          <h2 className="mt-4 text-4xl font-bold sm:text-5xl">Start Your Global Education Journey Today</h2>
          <p className="mt-5 max-w-lg text-lg text-white/70">
            Receive expert guidance on university selection, scholarships, admissions, and visa planning from an experienced international education advisor.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <EnquiryButton enquiry={{ kind: "consultation", source: "consultation banner" }} variant="sun" size="lg">Book a Consultation</EnquiryButton>
            <Button href={whatsappHello("a consultation")} variant="outline-light" size="lg">Contact our Team</Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function TrustedBy() {
  return (
    <section className="pb-20">
      <p className="container-x text-center text-sm font-bold uppercase tracking-[0.16em] text-muted">Trusted by Students &amp; Universities</p>
      <LogoMarquee />
    </section>
  );
}
