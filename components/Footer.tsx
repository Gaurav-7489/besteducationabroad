"use client";

import Image from "next/image";
import Link from "next/link";
import * as motion from "motion/react-m";
import { Star } from "lucide-react";
import { contact, findOut, forUniversities, maps, nav } from "@/lib/nav";
import { whatsappHello } from "@/lib/smartconnect/whatsapp";
import UpdatesForm from "./forms/UpdatesForm";
import { Socials } from "./Socials";
import { EnquiryButton } from "./smartconnect/EnquiryButton";
import { Button } from "./ui/Button";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden rounded-t-[40px] bg-ink text-paper">
      <div className="container-x relative z-10 pt-20">
        {/* Big CTA */}
        <div className="flex flex-col items-start justify-between gap-10 border-b border-white/10 pb-16 lg:flex-row lg:items-end">
          <h2 className="max-w-3xl text-4xl font-bold leading-[1.02] sm:text-6xl">
            Building futures through informed educational choices.
          </h2>
          <div className="flex shrink-0 flex-wrap gap-3">
            <EnquiryButton enquiry={{ kind: "consultation" }} variant="sun" size="lg" className="whitespace-nowrap">
              Talk to a counsellor
            </EnquiryButton>
            <Button href={whatsappHello()} variant="outline-light" size="lg" className="whitespace-nowrap">
              WhatsApp us
            </Button>
          </div>
        </div>

        <div className="grid gap-12 py-16 md:grid-cols-2 xl:grid-cols-12">
          <div className="xl:col-span-4">
            <div className="flex items-center gap-3">
              <span className="relative block size-14 overflow-hidden rounded-full">
                <Image src="/images/logo.webp" alt="Best Education Abroad logo" fill unoptimized className="object-cover" />
              </span>
              <span className="font-display text-lg font-bold">Best Education Abroad</span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              At BEA, we go beyond helping students study abroad. We empower them to make informed decisions that unlock career success, personal growth, and global opportunities.
            </p>
            <Socials className="-ml-2 mt-5 text-paper" />
          </div>

          <div className="xl:col-span-2">
            <h3 className="mb-4 text-xs uppercase tracking-[0.18em] text-white/40">Quick links</h3>
            <ul className="space-y-0.5">
              {[findOut, ...nav, forUniversities].map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="group inline-flex min-h-11 items-center gap-2 text-white/80 transition-colors hover:text-sun">
                    <span className="h-px w-0 bg-sun transition-all duration-300 group-hover:w-3" />
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="xl:col-span-3">
            <h3 className="mb-4 text-xs uppercase tracking-[0.18em] text-white/40">Contact</h3>
            <ul className="space-y-2.5 text-white/80">
              <li>
                <a href={maps.open} target="_blank" rel="noreferrer" className="inline-block py-1 leading-relaxed hover:text-sun">{contact.address}</a>
              </li>
              <li>
                <a href={contact.phoneHref} className="inline-flex min-h-10 items-center hover:text-sun">{contact.phoneDisplay}</a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="inline-flex min-h-10 items-center break-all hover:text-sun">{contact.email}</a>
              </li>
            </ul>
            <div className="mt-6 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-white/5 px-4 py-2 text-sm ring-1 ring-white/10">
              <span className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <motion.span key={i} initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08, type: "spring", stiffness: 300 }}>
                    <Star className="size-4 fill-sun text-sun" />
                  </motion.span>
                ))}
              </span>
              Student reviews: 5 stars
            </div>
          </div>

          <div className="xl:col-span-3">
            <h3 className="mb-4 text-xs uppercase tracking-[0.18em] text-white/40">Education updates</h3>
            <p className="mb-4 text-sm text-white/60">Ask for intake and scholarship updates by email.</p>
            <UpdatesForm />
          </div>
        </div>
      </div>


      <div className="relative z-10 border-t border-white/10">
        <div className="container-x flex flex-col gap-2 pb-24 pt-6 text-xs text-white/40 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Best Education Abroad. MSME Certified · GSTIN Compliant Enterprise.</span>
          <span>{contact.city}</span>
        </div>
      </div>
    </footer>
  );
}
