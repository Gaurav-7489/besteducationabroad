"use client";

import * as motion from "motion/react-m";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef } from "react";
import type { Post } from "@/lib/site";
import BlogCard from "../BlogCard";
import { Button } from "../ui/Button";
import { Reveal, SplitHeading } from "../ui/Reveal";

export default function BlogRail({ posts }: { posts: Post[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const scroll = (d: number) => rail.current?.scrollBy({ left: d * (rail.current.clientWidth * 0.8), behavior: "smooth" });

  return (
    <section className="py-16 md:py-24">
      <div className="container-x mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <Reveal className="text-xs uppercase tracking-[0.2em] text-muted">From the blog</Reveal>
          <SplitHeading text="News, stories and tips." className="mt-3 text-4xl font-bold sm:text-6xl" />
        </div>
        <div className="flex items-center gap-2">
          {[-1, 1].map((d) => (
            <motion.button
              key={d}
              onClick={() => scroll(d)}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.9 }}
              aria-label={d < 0 ? "Previous" : "Next"}
              className="inline-flex size-12 items-center justify-center rounded-full ring-1 ring-ink/15 transition-colors hover:bg-ink hover:text-paper"
            >
              {d < 0 ? <ArrowLeft className="size-5" /> : <ArrowRight className="size-5" />}
            </motion.button>
          ))}
          <Button href="/blogs" variant="outline" className="ml-2 shrink-0 whitespace-nowrap">All articles</Button>
        </div>
      </div>
      <div
        ref={rail}
        style={{ paddingInline: "max(1.25rem, calc((100vw - 1240px) / 2 + 2rem))", scrollPaddingInline: "max(1.25rem, calc((100vw - 1240px) / 2 + 2rem))" }}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {posts.map((p) => (
          <div key={p.slug} className="w-[82vw] shrink-0 snap-start sm:w-[380px]">
            <BlogCard post={p} />
          </div>
        ))}
      </div>
    </section>
  );
}
