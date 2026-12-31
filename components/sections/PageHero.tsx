import Image from "next/image";
import { Eyebrow } from "../ui/Reveal";

export default function PageHero({
  eyebrow,
  title,
  intro,
  image,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  image?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative -mt-[84px] overflow-hidden pt-36">
      <div className="container-x relative">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-6 max-w-5xl text-[2.6rem] font-bold leading-[1.02] sm:text-6xl lg:text-7xl">{title}</h1>
        {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
      {image && (
        <div className="px-3 pt-14">
          <div className="relative mx-auto h-[46vh] max-w-[1400px] overflow-hidden rounded-[36px] sm:h-[62vh]">
            <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
          </div>
        </div>
      )}
    </section>
  );
}
