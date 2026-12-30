"use client";

import { GraduationCap, MapPin, Search, X } from "lucide-react";
import clsx from "clsx";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { search, suggest, type Suggestion } from "@/lib/discovery/search";
import { whatsappUrl } from "@/lib/smartconnect/whatsapp";
import { WhatsappIcon } from "../icons";
import { Button } from "../ui/Button";
import UniversityCard from "./UniversityCard";

const icons = { course: Search, university: GraduationCap, country: MapPin };

export default function SmartSearch() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const input = useRef<HTMLInputElement>(null);
  const typed = useDeferredValue(query);
  const { kind, matches, subject, country } = useMemo(() => search(typed), [typed]);
  const suggestions = useMemo(() => suggest(typed), [typed]);
  const shown = open && suggestions.length > 0;

  useEffect(() => {
    const q = new URLSearchParams(location.search).get("q");
    if (q) setQuery(q.slice(0, 80));
  }, []);
  const change = (q: string) => {
    setQuery(q);
    setActive(-1);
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
          {kind === "none" ? "Recommended" : kind === "exact" ? `${matches.length} ${matches.length === 1 ? "university" : "universities"}` : <>No results for &ldquo;{typed.trim()}&rdquo;</>}
        </h2>
        {matches.length > 0 && (
          <ul className="mt-6 grid grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {matches.map((m, i) => (
              <li key={m.university.slug}>
                <UniversityCard u={m.university} courses={m.courses.map((c) => c.title)} find={m.courses.length ? subject : undefined} priority={i < 2} />
              </li>
            ))}
          </ul>
        )}
        {kind === "nothing" && (
          <>
            <p className="mb-6 mt-3 text-lg text-muted">{country ? `Try another course or country, or ask BEA about ${country}.` : "Try another word, or ask BEA."}</p>
            <Button variant="sun" href={whatsappUrl(`Hello BEA, I'm looking for: ${typed.trim()}`)} icon={<WhatsappIcon className="size-4" />}>Ask on WhatsApp</Button>
          </>
        )}
      </section>
    </>
  );
}
