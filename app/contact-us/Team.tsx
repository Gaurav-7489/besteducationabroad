import fs from "node:fs";
import path from "node:path";
import { team } from "@/lib/site";
import { Reveal, SplitHeading } from "@/components/ui/Reveal";
import ExpertCard from "./ExpertCard";

const initials = (n: string) => n.split(" ").map((w) => w[0]).slice(0, 2).join("");
const slug = (n: string) => n.toLowerCase().replace(/[^a-z]+/g, "-").replace(/-$/, "");

/**
 * "Our Experts" from the original contact page. Photos are picked up
 * automatically from public/images/team/<name>.webp; until then a monogram is shown.
 */
export default function Team() {
  return (
    <section className="container-x py-14 md:py-20">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <SplitHeading text="Our Experts" className="text-4xl font-bold sm:text-6xl lg:col-span-5" />
        <Reveal className="text-xl font-bold leading-snug lg:col-span-7">
          &ldquo;A diverse team of seasoned professionals delivering global expertise, local insights, and proven results.&rdquo;
        </Reveal>
      </div>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((m) => {
          const file = `/images/team/${slug(m.name)}.webp`;
          const hasPhoto = fs.existsSync(path.join(process.cwd(), "public", file));
          return <ExpertCard key={m.name} name={m.name} role={m.role} photo={hasPhoto ? file : undefined} initials={initials(m.name)} />;
        })}
      </ul>
    </section>
  );
}
