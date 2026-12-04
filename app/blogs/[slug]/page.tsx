import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Eye } from "lucide-react";
import { posts } from "@/lib/site";
import BlogCard from "@/components/BlogCard";
import EnquirySection from "@/components/sections/EnquirySection";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt.slice(0, 160), openGraph: { images: [post.image] } };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();
  const related = posts.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <article className="container-x pt-14">
        <Link href="/blogs" className="group inline-flex min-h-10 items-center gap-2 text-sm text-muted hover:text-ink">
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" /> All articles
        </Link>
        <Reveal>
          <h1 className="mt-6 max-w-4xl text-[2rem] font-bold leading-[1.08] sm:text-6xl">{post.title}</h1>
          <div className="mt-5 flex items-center gap-3 text-sm text-muted">
            {post.date && <span>{post.date}</span>}
            <span className="inline-flex items-center gap-1">
              <Eye className="size-4" /> {post.views.toLocaleString("en-IN")} views
            </span>
            <span>· Best Education Abroad</span>
          </div>
        </Reveal>
        <Reveal delay={0.1} className="relative mt-10 aspect-[16/9] overflow-hidden rounded-[36px] bg-paper-2">
          <Image src={post.image} alt="" fill priority sizes="(min-width:1240px) 1180px, 100vw" className="object-contain" />
        </Reveal>
        <Reveal className="mx-auto mt-14 max-w-2xl">
          {/* Full article text: paste the original article body here (only the summary was available in the saved pages). */}
          <p className="font-display text-xl leading-relaxed sm:text-2xl">{post.excerpt}</p>
        </Reveal>
      </article>

      <section className="container-x py-16 md:py-24">
        <h2 className="mb-10 text-3xl font-bold sm:text-4xl">Keep reading</h2>
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => (
            <BlogCard key={p.slug} post={p} />
          ))}
        </div>
      </section>
      <EnquirySection />
    </>
  );
}
