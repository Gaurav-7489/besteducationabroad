import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { contact, maps } from "@/lib/site";
import { whatsappHello } from "@/lib/smartconnect/whatsapp";
import PageHero from "@/components/sections/PageHero";
import LazyEnquiryForm from "@/components/forms/LazyEnquiryForm";
import { Socials } from "@/components/Socials";
import { WhatsappIcon } from "@/components/icons";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";
import Team from "./Team";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact Best Education Abroad in Gurugram. Call, WhatsApp or email for free counselling and university enquiries.",
};

// Call, WhatsApp and Email step down through BEA's golden yellow. The map card keeps its own look.
const gold = "text-[#211e17] ring-1 ring-[#806321]/15 shadow-[0_18px_40px_-26px_rgba(128,99,33,0.45)] hover:shadow-[0_28px_50px_-26px_rgba(128,99,33,0.55)]";
const goldBadge = "bg-white text-[#806321]";
const goldMark = "text-[#806321]";
const cards = [
  {
    Icon: Phone,
    label: "Call",
    value: contact.phoneDisplay,
    action: "Tap to call",
    href: contact.phoneHref,
    card: `bg-[#f5df98] ${gold}`,
    badge: goldBadge,
    mark: goldMark,
    sub: "text-[#72613e]", // a touch darker than the other two, to stay readable on the deepest gold
  },
  {
    Icon: WhatsappIcon,
    label: "WhatsApp",
    value: "Chat with a counsellor",
    action: "Open chat",
    href: whatsappHello(),
    card: `bg-[#f8e9b9] ${gold}`,
    badge: goldBadge,
    mark: goldMark,
    sub: "text-[#756440]",
  },
  {
    Icon: Mail,
    label: "Email",
    value: contact.email,
    action: "Send an email",
    href: `mailto:${contact.email}`,
    card: `bg-[#fcf3d9] ${gold}`,
    badge: goldBadge,
    mark: goldMark,
    sub: "text-[#756440]",
  },
  {
    Icon: MapPin,
    label: "Office",
    value: contact.address,
    action: "Open in Maps",
    href: maps.open,
    card: "map-card text-ink ring-1 ring-line shadow-[0_18px_40px_-24px_rgba(13,13,15,0.45)] hover:shadow-[0_28px_50px_-24px_rgba(13,13,15,0.55)]",
    badge: "bg-[#ea4335] text-white",
    mark: "",
    sub: "text-muted",
  },
];

export default function ContactUs() {
  return (
    <>
      <PageHero eyebrow="Contact us" title="Book a Career Strategy Consultation" intro="Admission open for 2026 & 2027 intakes. Students, parents and universities can reach us by phone, WhatsApp or email." />

      <section className="container-x py-16">
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.35fr_1fr]">
          {cards.map(({ Icon, label, value, href, action, card, badge, mark, sub }) => (
            <StaggerItem key={label}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className={`group relative flex h-full min-h-48 flex-col justify-between gap-8 overflow-hidden rounded-[28px] p-6 transition-all duration-500 ease-out-expo hover:-translate-y-1.5 ${card}`}
              >
                {/* oversized icon watermark */}
                <Icon className={`pointer-events-none absolute -bottom-6 -right-6 size-36 opacity-15 transition-transform duration-700 ease-out-expo group-hover:-rotate-6 group-hover:scale-110 ${mark}`} />
                <span className="flex items-center justify-between">
                  <span className={`inline-flex size-14 items-center justify-center rounded-2xl shadow-md ${badge}`}>
                    <Icon className="size-7" />
                  </span>
                  <span className={`text-xs font-medium uppercase tracking-[0.16em] ${sub}`}>{label}</span>
                </span>
                <span className="relative">
                  <span className="block font-display text-base font-bold leading-snug [overflow-wrap:anywhere] min-[380px]:text-[17px] sm:text-[19px]">{value}</span>
                  <span className={`mt-2 inline-flex items-center gap-1 text-sm ${sub}`}>
                    {action}
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </span>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <Team />

      <section id="enquire" className="container-x grid gap-6 pb-16 md:pb-24 lg:grid-cols-5">
        <Reveal className="rounded-[36px] bg-white p-7 ring-1 ring-line sm:p-12 lg:col-span-3">
          <h2 className="text-3xl font-bold sm:text-4xl">Contact us</h2>
          <p className="mb-8 mt-2 text-muted">Admissions to universities are <span className="font-bold text-leaf">OPEN NOW</span>. Book your appointment.</p>
          <LazyEnquiryForm />
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-6 lg:col-span-2">
          <div className="relative min-h-80 flex-1 overflow-hidden rounded-[36px] ring-1 ring-line">
            <iframe
              title="Map: Best Education Abroad, Enkay Tower, Gurugram"
              src={maps.embed}
              className="absolute inset-0 size-full grayscale-[0.4]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="rounded-[28px] bg-white p-7 ring-1 ring-line">
            <p className="text-sm text-muted">Visit our office</p>
            <address className="mt-2 text-lg font-medium not-italic leading-snug">{contact.address}</address>
            <a href={maps.open} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-1.5 font-medium underline decoration-sun decoration-2 underline-offset-4">
              Get directions <ArrowUpRight className="size-4" />
            </a>
          </div>
          <div className="rounded-[28px] bg-ink p-7 text-paper">
            <p className="text-sm text-white/60">Follow our updates</p>
            <Socials className="-ml-2 mt-2 text-paper" size="size-7" />
          </div>
        </Reveal>
      </section>
    </>
  );
}
