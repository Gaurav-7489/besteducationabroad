"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { posts } from "@/lib/site";
import BlogCard from "@/components/BlogCard";

export default function BlogIndex() {
  const [q, setQ] = useState("");
  const list = useMemo(() => posts.filter((p) => (p.title + p.excerpt).toLowerCase().includes(q.toLowerCase())), [q]);
  const [featured, ...rest] = posts;

  return (
    <section className="container-x py-16">
      {!q && (
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
          <Link href={`/blogs/${featured.slug}`} className="group grid overflow-hidden rounded-[36px] bg-ink text-paper md:grid-cols-2">
            <div className="relative min-h-72 overflow-hidden">
              <Image src={featured.image} alt="" fill priority sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition duration-[1.2s] ease-out-expo group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-between gap-8 p-8 sm:p-12">
              <span className="w-fit rounded-full bg-sun px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-ink">Latest</span>
              <div>
                <h2 className="text-3xl font-semibold leading-tight sm:text-4xl">{featured.title}</h2>
                <p className="mt-4 line-clamp-3 text-white/65">{featured.excerpt}</p>
              </div>
              <span className="inline-flex items-center gap-2 font-medium text-sun">
                Read article <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </div>
          </Link>
        </motion.div>
      )}

      <div className="mt-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <h2 className="text-3xl font-semibold">{q ? `${list.length} result${list.length === 1 ? "" : "s"}` : "All articles"}</h2>
        <label className="flex h-12 w-full items-center gap-2 rounded-full bg-white px-5 ring-1 ring-line transition focus-within:ring-2 focus-within:ring-ink sm:w-80">
          <Search className="size-4 text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles" className="w-full bg-transparent outline-none" aria-label="Search articles" />
        </label>
      </div>

      <motion.div layout className="mt-8 gap-6 sm:columns-2 lg:columns-3">
        <AnimatePresence mode="popLayout">
          {(q ? list : rest).map((p, i) => (
            <motion.div key={p.slug} className="mb-12 break-inside-avoid" layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
              <BlogCard post={p} aspect={["aspect-[4/5]", "aspect-[4/3]", "aspect-square", "aspect-[3/4]", "aspect-[16/10]"][i % 5]} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
