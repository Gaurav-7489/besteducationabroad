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
      <div className="grid overflow-hidden rounded-[36px] bg-white ring-1 ring-line lg:grid-cols-5">
        <div className="relative min-h-72 overflow-hidden lg:col-span-2">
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
        <div className="p-7 sm:p-12 lg:col-span-3">
          <Reveal className="text-xs uppercase tracking-[0.2em] text-muted">Free counselling</Reveal>
          <SplitHeading text={title} className="mb-8 mt-3 text-3xl font-semibold leading-tight sm:text-5xl" highlight={["study", "abroad"]} />
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
