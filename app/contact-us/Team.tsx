import Image from "next/image";
import fs from "node:fs";
import path from "node:path";
import { team } from "@/lib/site";
import { Reveal, SplitHeading } from "@/components/ui/Reveal";

const initials = (n: string) => n.split(" ").map((w) => w[0]).slice(0, 2).join("");
const slug = (n: string) => n.toLowerCase().replace(/[^a-z]+/g, "-").replace(/-$/, "");

/**
 * "Our Experts" from the original contact page. Photos are picked up
 * automatically from public/images/team/<name>.webp (e.g. dhiraj.webp,
 * heikki-varis.webp); until then a monogram is shown.
 */
export default function Team() {
  return (
    <section className="container-x py-20">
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
          return (
            <li key={m.name} className="overflow-hidden rounded-[24px] bg-white ring-1 ring-line">
              <div className="relative flex aspect-[4/5] items-center justify-center bg-paper-2">
                {hasPhoto ? (
                  <Image src={file} alt={m.name} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
                ) : (
                  <span className="text-6xl font-bold text-ink/20">{initials(m.name)}</span>
                )}
              </div>
              <div className="p-5">
                <p className="text-lg font-bold">{m.name}</p>
                <p className="text-sm text-muted">{m.role}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
