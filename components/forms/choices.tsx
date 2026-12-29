import Image from "next/image";
import { CircleHelp } from "lucide-react";
import { programmes, universities } from "@/lib/site";
import type { FieldDef } from "@/lib/smartconnect/forms";
import { countries, programmeNames } from "@/lib/smartconnect/options";
import { zoneLabel, zones } from "@/lib/smartconnect/time";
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

/** `day` decides between winter and summer names such as CET and CEST. */
export function choicesFor(f: FieldDef, value: string, day: Date): PickerOption[] {
  if (f.type === "zone") {
    const ids = zones.map((z) => z.id);
    // The visitor's own zone is offered even when it isn't one of the usual ones.
    return (value && !ids.includes(value) ? [value, ...ids] : ids).map((id) => ({ value: id, label: zoneLabel(id, day) }));
  }
  const known = visual[f.name];
  return (f.options ?? []).map((o) => known?.find((x) => x.value === o) ?? { value: o, label: o, visual: known && unknown });
}
