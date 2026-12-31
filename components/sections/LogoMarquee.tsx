import Image from "next/image";
import { universities } from "@/lib/site";

export default function LogoMarquee() {
  const withLogos = universities.filter((u) => u.logo);
  return (
    <div className="group relative overflow-hidden py-6 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <div className="flex w-max animate-marquee gap-6 [--marquee-duration:55s] group-hover:[animation-play-state:paused]">
        {[...withLogos, ...withLogos].map((u, i) => (
          <div key={i} aria-hidden={i >= withLogos.length} className="flex h-20 w-44 shrink-0 items-center justify-center rounded-2xl bg-white px-5 ring-1 ring-line">
            <Image src={`/images/unis/${u.logo}.webp`} alt={u.name} width={140} height={56} className="max-h-12 w-auto object-contain" />
          </div>
        ))}
      </div>
    </div>
  );
}
