import Image from "next/image";
import { CircleHelp } from "lucide-react";
import { programmes, universities } from "@/lib/site";
import { countries, programmeNames } from "@/lib/smartconnect/options";
import type { FieldName } from "@/lib/smartconnect/types";
import Flag, { flagCode } from "../Flag";
import type { PickerOption } from "../ui/PickerSheet";

const unknown = (
  <span className="inline-flex size-8 items-center justify-center rounded-full bg-paper-2 text-muted">
    <CircleHelp className="size-4" />
  </span>
);

/** Pickers that show more than a word: flags, programme photos and university countries. */
const visual: Partial<Record<FieldName, PickerOption[]>> = {
  country: countries.map((c) => {
    const flag = c === "Europe (other)" ? "Europe" : c;
    return { value: c, label: c, visual: flagCode[flag] ? <Flag country={flag} round size={32} /> : unknown };
  }),
  programme: programmeNames.map((name) => {
    const p = programmes.find((x) => x.title === name);
    if (!p) return { value: name, label: name, visual: unknown };
    return {
      value: name,
      label: name,
      hint: p.items.slice(0, 2).join(", "),
      keywords: p.items.join(" "),
      visual: (
        <span className="relative block size-10 shrink-0 overflow-hidden rounded-xl">
          <Image src={p.image} alt="" fill sizes="40px" className="object-cover" />
        </span>
      ),
    };
  }),
  university: universities.map((u) => ({ value: u.name, label: u.name, hint: u.country, visual: <Flag country={u.country} round size={32} /> })),
};

export const choicesFor = (name: FieldName, options: string[] = []): PickerOption[] => visual[name] ?? options.map((o) => ({ value: o, label: o }));
