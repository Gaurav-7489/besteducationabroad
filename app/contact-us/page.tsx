import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { contact } from "@/lib/site";
import PageHero from "@/components/sections/PageHero";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { Socials } from "@/components/Header";
import { WhatsappIcon } from "@/components/icons";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Talk to Best Education Abroad in Gurugram — call, WhatsApp or email for free counselling and university partnership enquiries.",
};

const cards = [
  { Icon: Phone, label: "Call", value: contact.phoneDisplay, href: contact.phoneHref },
  { Icon: WhatsappIcon, label: "WhatsApp", value: "Chat with a counsellor", href: contact.whatsapp },
  { Icon: Mail, label: "Email", value: contact.email, href: `mailto:${contact.email}` },
  { Icon: MapPin, label: "Office", value: contact.address, href: "https://maps.google.com/?q=Gurugram,Haryana,India" },
];

export default function ContactUs() {
  return (
    <>
      <PageHero eyebrow="Contact us" title="Let's talk about what's next." highlight={["next"]} intro="Students, parents and universities — reach us the way that suits you. We usually reply the same day." />

      <section className="container-x py-16">
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ Icon, label, value, href }) => (
            <StaggerItem key={label}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group flex h-full flex-col justify-between gap-10 rounded-[28px] bg-white p-6 ring-1 ring-line transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:bg-sun"
              >
                <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-paper transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                  <Icon className="size-5" />
                </span>
                <span>
                  <span className="block text-xs uppercase tracking-[0.18em] text-muted group-hover:text-ink/60">{label}</span>
                  <span className="mt-1 block break-all font-display text-[17px] font-semibold leading-snug">{value}</span>
                </span>
              </a>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="container-x grid gap-6 pb-24 lg:grid-cols-5">
        <Reveal className="rounded-[36px] bg-white p-7 ring-1 ring-line sm:p-12 lg:col-span-3">
          <h2 className="mb-8 text-3xl font-semibold sm:text-4xl">Send us an enquiry</h2>
          <EnquiryForm source="contact" cta="Send enquiry" />
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-6 lg:col-span-2">
          <div className="relative min-h-80 flex-1 overflow-hidden rounded-[36px] ring-1 ring-line">
            <iframe
              title="Best Education Abroad — Gurugram"
              src="https://www.google.com/maps?q=Gurugram,Haryana,India&output=embed"
              className="absolute inset-0 size-full grayscale-[0.4]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className="rounded-[28px] bg-ink p-7 text-paper">
            <p className="text-sm text-white/60">Follow our updates</p>
            <Socials className="-ml-2 mt-2 text-paper" size="size-5" />
          </div>
        </Reveal>
      </section>
    </>
  );
}
