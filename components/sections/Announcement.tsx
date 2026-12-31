import Image from "next/image";
import { EnquiryButton } from "../smartconnect/EnquiryButton";
import Flag from "../Flag";

export default function Announcement() {
  return (
    <section className="px-3">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[36px] bg-ink">
        <Image src="/images/blog/magic-finland.webp" alt="" fill sizes="100vw" className="object-cover opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-transparent" />
        <div className="relative px-7 py-14 md:py-20 sm:px-14 sm:py-28">
          <span className="inline-flex items-center gap-2 rounded-full bg-sun py-1 pl-1 pr-3 text-xs font-semibold uppercase tracking-[0.14em] text-ink">
            <Flag country="Finland" round size={20} />
            Finland update
          </span>
          <h2 className="mt-5 max-w-2xl text-4xl font-bold leading-[1.05] text-paper sm:text-6xl">
            Application fee introduced in Finland
          </h2>
          <p className="mt-4 text-lg text-white/70">For the 2026-27 intake.</p>
          <div className="mt-8">
            <EnquiryButton enquiry={{ kind: "destination", values: { country: "Finland" } }} variant="sun" size="lg">Ask a counsellor</EnquiryButton>
          </div>
        </div>
      </div>
    </section>
  );
}
