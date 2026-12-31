import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Eye } from "lucide-react";
import type { Post } from "@/lib/site";

export default function BlogCard({ post, aspect = "aspect-[4/3]" }: { post: Post; aspect?: string }) {
  return (
    <article className="group h-full">
      <Link href={`/blogs/${post.slug}`} draggable={false} className="flex h-full flex-col">
        <div data-photo className={`relative overflow-hidden rounded-[24px] bg-paper-2 ${aspect}`}>
          <Image src={post.image} alt="" fill draggable={false} sizes="(min-width:1024px) 400px, 80vw" className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-105" />
          <span className="absolute right-4 top-4 inline-flex size-11 -rotate-45 scale-50 items-center justify-center rounded-full bg-sun text-ink opacity-0 transition duration-300 ease-out-expo group-hover:rotate-0 group-hover:scale-100 group-hover:opacity-100">
            <ArrowUpRight className="size-5" />
          </span>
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
    </article>
  );
}
