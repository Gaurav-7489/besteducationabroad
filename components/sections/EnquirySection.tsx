"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { Mail, Phone } from "lucide-react";
import { useRef } from "react";
import { contact } from "@/lib/site";
import EnquiryForm from "../forms/EnquiryForm";
import { Reveal, SplitHeading } from "../ui/Reveal";

export default function EnquirySection({ title = "Take the first step to study abroad", id = "enquire" }: { title?: string; id?: string }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section ref={ref} id={id} className="container-x py-24">
      <div className="relative grid items-center gap-6 lg:grid-cols-12 lg:gap-0">
        <div className="relative z-10 min-h-80 overflow-hidden rounded-[32px] rounded-tl-[110px] shadow-[0_40px_80px_-30px_rgba(59,36,22,0.55)] lg:col-span-5 lg:-mr-16 lg:h-[560px] lg:-rotate-2">
          <motion.div style={{ y }} className="absolute inset-[-8%_0]">
            <Image src="/images/students-group.webp" alt="Students studying together" fill sizes="(min-width:1024px) 500px, 100vw" className="object-cover" />
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 space-y-2 p-7 text-paper">
            <a href={contact.phoneHref} className="flex items-center gap-2 text-sm hover:text-sun">
              <Phone className="size-4" /> {contact.phoneDisplay}
            </a>
            <a href={`mailto:${contact.email}`} className="flex items-center gap-2 text-sm hover:text-sun">
              <Mail className="size-4" /> {contact.email}
            </a>
          </div>
        </div>
        <div className="rounded-[36px] bg-white p-7 ring-1 ring-line sm:p-12 lg:col-span-7 lg:pl-28">
                    <SplitHeading text={title} className="mb-8 mt-3 text-3xl font-semibold leading-tight sm:text-5xl" />
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
