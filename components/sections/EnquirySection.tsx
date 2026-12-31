"use client";

import Image from "next/image";
import { useScroll, useTransform } from "motion/react";
import * as motion from "motion/react-m";
import { Mail, Phone } from "lucide-react";
import { useRef } from "react";
import { contact } from "@/lib/nav";
import type { EnquiryKind } from "@/lib/smartconnect/types";
import LazyEnquiryForm from "../forms/LazyEnquiryForm";
import { Reveal, SplitHeading } from "../ui/Reveal";

export default function EnquirySection({ title = "Take the first step to study abroad", id = "enquire", kind = "student" }: { title?: string; id?: string; kind?: EnquiryKind }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section ref={ref} id={id} className="container-x py-16 md:py-24">
      <div className="relative grid items-center gap-6 xl:grid-cols-12 xl:gap-0">
        <div className="relative z-10 min-h-80 overflow-hidden md:min-h-96 rounded-[32px] xl:col-span-5 xl:-mr-16 xl:h-[560px]">
          <motion.div style={{ y }} className="absolute inset-[-8%_0] will-change-transform">
            <Image src="/images/students-group.webp" alt="Students studying together" fill sizes="(min-width:1024px) 500px, 100vw" className="object-cover" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-7 text-paper">
            <a href={contact.phoneHref} className="flex min-h-10 items-center gap-2 text-sm hover:text-sun">
              <Phone className="size-4" /> {contact.phoneDisplay}
            </a>
            <a href={`mailto:${contact.email}`} className="flex min-h-10 items-center gap-2 text-sm hover:text-sun">
              <Mail className="size-4" /> {contact.email}
            </a>
          </div>
        </div>
        <div className="rounded-[36px] bg-white p-7 ring-1 ring-line sm:p-12 xl:col-span-7 xl:pl-28">
                    <SplitHeading text={title} className="mb-8 mt-3 text-3xl font-bold leading-tight sm:text-5xl" />
          <LazyEnquiryForm kind={kind} switchable={kind !== "partnership"} />
        </div>
      </div>
    </section>
  );
}
