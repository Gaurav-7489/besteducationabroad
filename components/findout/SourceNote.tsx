import type { Source } from "@/lib/discovery/types";
import { day } from "./format";

/** Where a figure was published and when BEA checked it. */
export default function SourceNote({ source, className = "" }: { source: Source; className?: string }) {
  return (
    <span className={`block text-[13px] leading-snug text-muted ${className}`}>
      Source: <a href={source.url} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-ink">{source.label}</a>, checked {day(source.checked)}
    </span>
  );
}
