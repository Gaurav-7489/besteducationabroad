import Image from "next/image";
import clsx from "clsx";

export const flagCode: Record<string, string> = {
  Finland: "fi",
  Ireland: "ie",
  Canada: "ca",
  Japan: "jp",
  Europe: "eu",
  USA: "us",
  India: "in",
  Italy: "it",
  Germany: "de",
  Netherlands: "nl",
  UK: "gb",
  "South Korea": "kr",
  Malta: "mt",
  Latvia: "lv",
  Cyprus: "cy",
  Georgia: "ge",
  Mauritius: "mu",
  Serbia: "rs",
  UAE: "ae",
  Singapore: "sg",
  Malaysia: "my",
  Kazakhstan: "kz",
  Russia: "ru",
};

/** Real country flag (SVG). `round` gives a circular badge. */
export default function Flag({ country, round, className, size = 20 }: { country: string; round?: boolean; className?: string; size?: number }) {
  const code = flagCode[country];
  if (!code) return null;
  return (
    <Image
      src={`/flags/${code}${round ? "-sq" : ""}.svg`}
      alt={`${country} flag`}
      width={round ? size : Math.round(size * 1.333)}
      height={size}
      unoptimized
      className={clsx("inline-block shrink-0 object-cover shadow-[0_0_0_1px_rgba(13,13,15,0.12)]", round ? "rounded-full" : "rounded-[3px]", className)}
    />
  );
}

export function FlagStack({ countries, size = 28 }: { countries: string[]; size?: number }) {
  return (
    <span className="inline-flex -space-x-2">
      {countries.map((c) => (
        <Flag key={c} country={c} round size={size} className="ring-2 ring-paper" />
      ))}
    </span>
  );
}
