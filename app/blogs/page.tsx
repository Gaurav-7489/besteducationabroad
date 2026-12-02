import type { Metadata } from "next";
import PageHero from "@/components/sections/PageHero";
import BlogIndex from "./BlogIndex";

export const metadata: Metadata = {
  title: "Blogs",
  description: "News, stories and tips on studying in Finland and Europe, and on India market development for universities.",
};

export default function Blogs() {
  return (
    <>
      <PageHero eyebrow="Blogs" title="News, stories and tips." />
      <BlogIndex />
    </>
  );
}
