"use client";

import { HelpCircle } from "lucide-react";
import Flag from "../Flag";
import FieldPicker from "./FieldPicker";

const options = [
  { value: "Finland", flag: "Finland" },
  { value: "Ireland", flag: "Ireland" },
  { value: "Canada", flag: "Canada" },
  { value: "Japan", flag: "Japan" },
  { value: "Europe (other)", flag: "Europe" },
  { value: "USA", flag: "USA" },
  { value: "Not sure yet", flag: "" },
].map((o) => ({
  value: o.value,
  label: o.value,
  visual: o.flag ? (
    <Flag country={o.flag} round size={32} />
  ) : (
    <span className="inline-flex size-8 items-center justify-center rounded-full bg-paper-2 text-muted">
      <HelpCircle className="size-4" />
    </span>
  ),
}));

export default function CountryPicker({ name = "country", className = "sm:col-span-2" }: { name?: string; className?: string }) {
  return <FieldPicker label="Where do you want to study?" name={name} options={options} required placeholder="Choose a country" className={className} columns={2} />;
}
