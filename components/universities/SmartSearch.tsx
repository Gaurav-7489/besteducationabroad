"use client";

import { GraduationCap, MapPin, Search, X } from "lucide-react";
import clsx from "clsx";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { featured, search, suggest, type Match, type Suggestion } from "@/lib/discovery/search";
import { destinations, type Region } from "@/lib/site";
import { whatsappUrl } from "@/lib/smartconnect/whatsapp";
import { WhatsappIcon } from "../icons";
import { Button } from "../ui/Button";
import DestinationTile from "../DestinationTile";
import UniversityCard from "./UniversityCard";

const icons = { course: Search, university: GraduationCap, country: MapPin };

const regions: { region: Region; label: string }[] = [
  { region: "Finland", label: "Finland" },
  { region: "Europe", label: "Rest of Europe" },
  { region: "World", label: "Beyond Europe" },
];
const SHOWN = 18;

function Cards({ list, subject, eager }: { list: Match[]; subject: string; eager?: boolean }) {
  return (
    <ul className="mt-6 grid grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((m, i) => (
        <li key={m.university.slug}>
          <UniversityCard u={m.university} courses={[...new Set(m.courses.map((c) => c.title))]} find={m.courses.length ? subject : undefined} priority={eager && i < 2} />
        </li>
      ))}
    </ul>
  );
}

export default function SmartSearch() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const input = useRef<HTMLInputElement>(null);
  const typed = useDeferredValue(query);
  const { kind, matches, related, programmes, subject, country } = useMemo(() => search(typed), [typed]);
  const [region, setRegion] = useState<Region>();
  const [all, setAll] = useState(false);
  const place = destinations.find((d) => d.country === country);
  const has = regions.filter((r) => matches.some((m) => m.university.region === r.region));
  const chosen = has.length > 1 && has.some((r) => r.region === region) ? region : undefined;
  const inPlace = matches.filter((m) => !chosen || m.university.region === chosen);
  const suggestions = useMemo(() => suggest(typed), [typed]);
  const shown = open && suggestions.length > 0;

  useEffect(() => {
    const q = new URLSearchParams(location.search).get("q");
    if (q) setQuery(q.slice(0, 80));
  }, []);
  const change = (q: string) => {
    setQuery(q);
    setActive(-1);
    setRegion(undefined);
    setAll(false);
    // Keeps the search in the address, so Back and shared links return to it.
    history.replaceState(history.state, "", q.trim() ? `?q=${encodeURIComponent(q.trim())}` : location.pathname);
  };
  const choose = (s: Suggestion) => {
    change(s.text);
    setOpen(false);
    input.current?.blur();
  };
  const keys = (e: React.KeyboardEvent) => {
    if (e.key === "Escape" && shown) {
      e.preventDefault(); // or the browser would also empty the box
      return setOpen(false);
    }
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    if (!shown) return setOpen(true);
    const n = suggestions.length + 1;
    setActive((a) => ((a + 1 + (e.key === "ArrowDown" ? 1 : -1) + n) % n) - 1);
  };

  return (
    <>
      <form
        role="search" className="relative z-20 mx-auto mt-8 max-w-3xl"
        onSubmit={(e) => {
          e.preventDefault();
          if (shown && suggestions[active]) return choose(suggestions[active]);
          setOpen(false);
          input.current?.blur();
        }}
      >
        <Search aria-hidden className="pointer-events-none absolute left-6 top-1/2 size-6 -translate-y-1/2 text-muted" />
        <input
          ref={input} type="search" value={query} maxLength={80} autoComplete="off" enterKeyHint="search"
          onChange={(e) => { change(e.target.value); setOpen(true); }} onFocus={() => setOpen(true)} onClick={() => setOpen(true)} onBlur={() => setOpen(false)} onKeyDown={keys}
          role="combobox" aria-expanded={shown} aria-controls="search-suggestions" aria-autocomplete="list" aria-activedescendant={shown && active >= 0 ? `suggestion-${active}` : undefined}
          aria-label="Search courses, universities or countries" placeholder="Course or country"
          className="h-16 w-full rounded-full bg-white pl-15 pr-15 text-lg shadow-[0_20px_50px_-30px_rgba(13,13,15,0.5)] outline-none ring-1 ring-line transition-shadow placeholder:text-muted focus:ring-2 focus:ring-ink sm:h-18 sm:text-xl [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button type="button" aria-label="Clear search" onClick={() => { change(""); input.current?.focus(); }} className="absolute right-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full hover:bg-paper-2">
            <X className="size-5" />
          </button>
        )}
        {shown && (
          // Pressing inside must not blur the input, or the list would close before the click lands.
          <div onPointerDown={(e) => e.preventDefault()} onMouseDown={(e) => e.preventDefault()} className="absolute inset-x-0 top-full mt-2 overflow-hidden rounded-[26px] bg-white p-2 shadow-[0_30px_60px_-25px_rgba(13,13,15,0.45)] ring-1 ring-line">
            {!typed.trim() && <p className="px-4 pb-1 pt-2 text-sm text-muted">Popular searches</p>}
            <ul id="search-suggestions" role="listbox" aria-label="Suggested searches">
              {suggestions.map((s, i) => {
                const Icon = icons[s.kind];
                return (
                  <li key={s.kind + s.text} id={`suggestion-${i}`} role="option" aria-selected={i === active} onClick={() => choose(s)} onPointerEnter={() => setActive(i)} className={clsx("flex min-h-12 cursor-pointer items-center gap-3 rounded-[18px] px-4 py-2 text-left", i === active && "bg-paper-2")}>
                    <Icon aria-hidden className="size-4 shrink-0 text-muted" /> <span className="min-w-0">{s.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </form>

      <section className="mt-12 md:mt-16">
        <h2 aria-live="polite" className="break-words text-2xl font-bold sm:text-3xl">
          {kind === "none" ? "Recommended"
            : kind === "exact" ? `${matches.length} ${matches.length === 1 ? "university" : "universities"}`
            : kind === "close" ? <>Closest to &ldquo;{typed.trim()}&rdquo;</>
            : country ? <>Ask BEA about {country}</>
            : <>Nothing found for &ldquo;{typed.trim()}&rdquo;</>}
        </h2>
        {kind === "close" && <p className="mt-2 max-w-2xl text-lg text-muted">Nothing listed fits that exactly. These are the nearest, and BEA can check for others.</p>}
        {kind === "nothing" && <p className="mt-2 max-w-2xl text-lg text-muted">{country ? "No university is listed there yet. A counsellor can suggest ones that fit you." : "Try a subject, a job or a country, or tell BEA what you have in mind."}</p>}
        {(kind === "close" || kind === "nothing") && (
          <div className="mt-5"><Button variant="sun" href={whatsappUrl(`Hello BEA, I'm looking for: ${typed.trim()}`)} icon={<WhatsappIcon className="size-4" />}>Ask on WhatsApp</Button></div>
        )}

        {has.length > 1 && (
          <div role="group" aria-label="Region" className="mt-5 flex flex-wrap gap-2">
            {[{ region: undefined, label: "All" }, ...has].map((r) => (
              <button key={r.label} type="button" aria-pressed={chosen === r.region} onClick={() => setRegion(r.region)} className={clsx("h-11 rounded-full px-4 text-[15px] font-medium transition-colors", chosen === r.region ? "bg-ink text-paper" : "bg-white ring-1 ring-inset ring-line hover:bg-paper-2")}>
                {r.label} <span className="opacity-60">{r.region ? matches.filter((m) => m.university.region === r.region).length : matches.length}</span>
              </button>
            ))}
          </div>
        )}

        {place && (kind === "nothing" || !subject) && <DestinationTile d={place} big className="mt-6 h-56 sm:h-72" />}
        {inPlace.length > 0 && <Cards list={all ? inPlace : inPlace.slice(0, SHOWN)} subject={subject} eager />}
        {!all && inPlace.length > SHOWN && (
          <button type="button" onClick={() => setAll(true)} className="mt-8 inline-flex h-12 items-center rounded-full bg-ink px-6 font-medium text-paper hover:bg-sun hover:text-ink">Show all {inPlace.length}</button>
        )}
        {programmes.length > 0 && (
          <div className="mt-14 rounded-[26px] bg-sun p-6 sm:p-9">
            <h3 className="text-2xl font-bold">Also through BEA</h3>
            <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
              {programmes.slice(0, 10).map((p) => <li key={p.group + p.title} className="border-b border-ink/15 pb-2">{p.title} <span className="text-ink/70">· {p.group}</span></li>)}
            </ul>
          </div>
        )}
        {related.length > 0 && (
          <div className="mt-16">
            <h3 className="text-2xl font-bold sm:text-3xl">Related courses</h3>
            <Cards list={related.slice(0, 6)} subject={subject} />
          </div>
        )}
        {kind === "nothing" && (
          <div className="mt-14">
            <h3 className="text-2xl font-bold sm:text-3xl">Recommended</h3>
            <Cards list={featured().slice(0, 6)} subject="" />
          </div>
        )}
      </section>
    </>
  );
}
