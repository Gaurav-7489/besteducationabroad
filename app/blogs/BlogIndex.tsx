"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence } from "motion/react";
import * as motion from "motion/react-m";
import { ArrowUpRight, Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { Post } from "@/lib/site";
import BlogCard from "@/components/BlogCard";
import { MoreButton } from "@/components/ui/ShowMore";

const TAGS = ["lapland university of applied sciences", "post study work finland"];

const STEP = 6;
// Two cards per column on large screens; each pair adds up to about the same height.
const ASPECTS = ["aspect-[4/5]", "aspect-[4/3]", "aspect-square", "aspect-square", "aspect-[4/3]", "aspect-[4/5]"];

export default function BlogIndex({ posts }: { posts: Post[] }) {
  const [q, setSearch] = useState("");
  const [shown, setShown] = useState(STEP);
  const setQ = (next: string) => {
    setSearch(next);
    setShown(STEP);
  };
  const list = useMemo(() => posts.filter((p) => (p.title + p.excerpt).toLowerCase().includes(q.toLowerCase())), [q, posts]);
  const [featured, ...rest] = posts;
  const cards = q ? list : rest;
  const visible = cards.slice(0, shown);
  const batches = Array.from({ length: Math.ceil(visible.length / STEP) }, (_, b) => visible.slice(b * STEP, (b + 1) * STEP));

  return (
    <section className="container-x py-16">
      {!q && (
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
          <Link href={`/blogs/${featured.slug}`} className="group grid overflow-hidden rounded-[36px] bg-ink text-paper md:grid-cols-2">
            <div data-photo className="relative min-h-72 overflow-hidden">
              <Image src={featured.image} alt="" fill priority sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition duration-[1.2s] ease-out-expo group-hover:scale-105" />
            </div>
            <div className="flex flex-col justify-between gap-8 p-8 sm:p-12">
              <span className="w-fit rounded-full bg-sun px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-ink">Latest</span>
              <div>
                <h2 className="text-2xl font-bold leading-tight sm:text-4xl">{featured.title}</h2>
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
        <h2 className="text-3xl font-bold">{q ? `${list.length} result${list.length === 1 ? "" : "s"}` : "All articles"}</h2>
        <label className="flex h-12 w-full items-center gap-2 rounded-full bg-white px-5 ring-1 ring-line transition focus-within:ring-2 focus-within:ring-ink sm:w-80">
          <Search className="size-4 text-muted" />
          <input maxLength={80} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search articles" className="h-full w-full bg-transparent text-base outline-none" aria-label="Search articles" />
        </label>
      </div>

      {/* Tags from the original blog page */}
      <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
        <span className="mr-1 text-xs font-bold uppercase tracking-[0.14em] text-muted">Tags</span>
        {TAGS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setQ(q === t ? "" : t)}
            aria-pressed={q === t}
            className={`min-h-10 rounded-full px-4 ring-1 transition-colors ${q === t ? "bg-ink text-paper ring-ink" : "bg-white text-ink ring-line hover:ring-ink/40"}`}
          >
            #{t}
          </button>
        ))}
      </div>

      {q && list.length === 0 && (
        <p className="mt-10 rounded-3xl bg-white p-8 text-center text-muted ring-1 ring-line">
          No articles match &ldquo;{q}&rdquo; yet.{" "}
          <button type="button" onClick={() => setQ("")} className="font-medium text-ink underline underline-offset-4">
            Show all articles
          </button>
        </p>
      )}

      {/* Staggered heights. Each batch is its own set of columns, so "Show more" never moves the cards above it. */}
      <div className="mt-8">
      {batches.map((batch, b) => (
        <motion.div key={b} layout className="gap-6 sm:columns-2 lg:columns-3">
          <AnimatePresence mode="popLayout">
            {batch.map((p, i) => (
              <motion.div key={p.slug} className="mb-12 break-inside-avoid" layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
                <BlogCard post={p} aspect={ASPECTS[i % ASPECTS.length]} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ))}
      </div>
      <MoreButton left={cards.length - shown} step={STEP} onClick={() => setShown(shown + STEP)} />
    </section>
  );
}
