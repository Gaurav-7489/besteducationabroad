"use client";

import Image from "next/image";
import { CircleHelp } from "lucide-react";
import { programmes } from "@/lib/site";
import FieldPicker from "./FieldPicker";

const options = [
  ...programmes.map((p) => ({
    value: p.title,
    label: p.title,
    hint: p.items.slice(0, 2).join(", "),
    keywords: p.items.join(" "),
    visual: (
      <span className="relative block size-10 shrink-0 overflow-hidden rounded-xl">
        <Image src={p.image} alt="" fill sizes="40px" className="object-cover" />
      </span>
    ),
  })),
  {
    value: "Other / not sure",
    label: "Other / not sure",
    visual: (
      <span className="inline-flex size-10 items-center justify-center rounded-xl bg-paper-2 text-muted">
        <CircleHelp className="size-4" />
      </span>
    ),
  },
];

export default function ProgrammePicker({ className }: { className?: string }) {
  return <FieldPicker label="Degree programme" name="programme" options={options} placeholder="Choose a programme" className={className} searchable />;
}
