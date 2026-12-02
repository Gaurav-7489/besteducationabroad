"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { Star } from "lucide-react";
import { contact, nav } from "@/lib/site";
import EmailOtpForm from "./forms/EmailOtpForm";
import { Socials } from "./Header";
import { Button } from "./ui/Button";

export default function Footer() {
  return (
    <footer className="grain relative overflow-hidden rounded-t-[40px] bg-ink text-paper">
      <div className="container-x relative z-10 pt-20">
        {/* Big CTA */}
        <div className="flex flex-col items-start justify-between gap-10 border-b border-white/10 pb-16 lg:flex-row lg:items-end">
          <h2 className="max-w-3xl text-4xl font-semibold leading-[1.02] sm:text-6xl">
            Building futures through <span className="italic text-sun">informed</span> educational choices.
          </h2>
          <div className="flex flex-wrap gap-3">
            <Button href="/contact-us" variant="sun" size="lg">
              Talk to a counsellor
            </Button>
            <Button href={contact.whatsapp} variant="outline-light" size="lg">
              WhatsApp us
            </Button>
          </div>
        </div>

        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="relative block size-14 overflow-hidden rounded-full">
                <Image src="/images/logo.png" alt="Best Education Abroad logo" fill sizes="56px" className="object-cover" />
              </span>
              <span className="font-display text-lg font-semibold">Best Education Abroad</span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
              At BEA, we go beyond helping students study abroad. We empower them to make informed decisions that unlock career success, personal growth, and global opportunities.
            </p>
            <Socials className="-ml-2 mt-5 text-paper" />
          </div>

          <div className="lg:col-span-2">
            <h3 className="mb-4 text-xs uppercase tracking-[0.18em] text-white/40">Quick links</h3>
            <ul className="space-y-2.5">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="group inline-flex items-center gap-2 text-white/80 transition-colors hover:text-sun">
                    <span className="h-px w-0 bg-sun transition-all duration-300 group-hover:w-3" />
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="mb-4 text-xs uppercase tracking-[0.18em] text-white/40">Contact</h3>
            <ul className="space-y-2.5 text-white/80">
              <li>{contact.address}</li>
              <li>
                <a href={contact.phoneHref} className="hover:text-sun">{contact.phoneDisplay}</a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="break-all hover:text-sun">{contact.email}</a>
              </li>
            </ul>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm ring-1 ring-white/10">
              <span className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <motion.span key={i} initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.08, type: "spring", stiffness: 300 }}>
                    <Star className="size-4 fill-sun text-sun" />
                  </motion.span>
                ))}
              </span>
              Student reviews — 5 stars
            </div>
          </div>

          <div className="lg:col-span-3">
            <h3 className="mb-4 text-xs uppercase tracking-[0.18em] text-white/40">Stay in the loop</h3>
            <p className="mb-4 text-sm text-white/60">Intake updates, scholarships and deadlines — straight to your inbox.</p>
            <EmailOtpForm source="footer" dark />
          </div>
        </div>
      </div>

      <div className="relative z-10 select-none overflow-hidden">
        <motion.p
          initial={{ y: "40%" }}
          whileInView={{ y: "0%" }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="-mb-[0.18em] whitespace-nowrap text-center font-display text-[18vw] font-bold leading-none tracking-tighter text-white/[0.04]"
          aria-hidden
        >
          Go Global
        </motion.p>
      </div>

      <div className="relative z-10 border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-white/40 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Best Education Abroad. MSME Certified · GSTIN Compliant Enterprise.</span>
          <span>Gurugram, Haryana, India</span>
        </div>
      </div>
    </footer>
  );
}
