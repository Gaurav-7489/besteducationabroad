"use client";

import Image from "next/image";
import Link from "next/link";
import * as motion from "motion/react-m";
import { ArrowUpRight, Eye } from "lucide-react";
import type { Post } from "@/lib/site";

export default function BlogCard({ post, priority, aspect = "aspect-[4/3]" }: { post: Post; priority?: boolean; aspect?: string }) {
  return (
    <motion.article whileHover="hover" className="group h-full">
      <Link href={`/blogs/${post.slug}`} draggable={false} className="flex h-full flex-col">
        <div data-photo className={`relative overflow-hidden rounded-[24px] bg-paper-2 ${aspect}`}>
          <motion.div variants={{ hover: { scale: 1.06 } }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className="absolute inset-0">
            <Image src={post.image} alt="" fill priority={priority} draggable={false} sizes="(min-width:1024px) 400px, 80vw" className="object-cover" />
          </motion.div>
          <motion.span
            variants={{ hover: { scale: 1, rotate: 0, opacity: 1 } }}
            initial={{ scale: 0.4, rotate: -45, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 18 }}
            className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full bg-sun text-ink"
          >
            <ArrowUpRight className="size-5" />
          </motion.span>
        </div>
        <div className="mt-4 flex items-center gap-3 text-xs text-muted">
          {post.date && <span>{post.date}</span>}
          {post.date && <span className="size-1 rounded-full bg-muted/50" />}
          <span className="inline-flex items-center gap-1">
            <Eye className="size-3.5" /> {post.views.toLocaleString("en-IN")} views
          </span>
        </div>
        <h3 className="mt-2 font-display text-xl font-bold leading-snug transition-colors group-hover:text-ink/70">{post.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{post.excerpt}</p>
      </Link>
    </motion.article>
  );
}
