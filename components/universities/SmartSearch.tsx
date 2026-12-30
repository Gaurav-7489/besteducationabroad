"use client";

import { Search, X } from "lucide-react";
import { useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { search } from "@/lib/discovery/search";
import { whatsappUrl } from "@/lib/smartconnect/whatsapp";
import { WhatsappIcon } from "../icons";
import { Button } from "../ui/Button";
import UniversityCard from "./UniversityCard";

const ideas = ["Nursing in Finland", "MBA", "Artificial intelligence", "Business in Ireland", "Animation"];

export default function SmartSearch() {
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const typed = useDeferredValue(query);
  const result = useMemo(() => search(typed), [typed]);

  useEffect(() => {
    const q = new URLSearchParams(location.search).get("q");
    if (q) setQuery(q.slice(0, 80));
  }, []);
  const change = (q: string) => {
    setQuery(q);
    // Keeps the search in the address, so Back and shared links return to it.
    history.replaceState(history.state, "", q.trim() ? `?q=${encodeURIComponent(q.trim())}` : location.pathname);
  };

  const { kind, matches, country } = result;
  const heading =
    kind === "none" ? "Recommended"
    : kind === "exact" ? `${matches.length} ${matches.length === 1 ? "university" : "universities"}`
    : matches.length ? `No exact match. You could look at ${country ? `these in ${country}` : "these"}`
    : `BEA can advise you on ${country}`;

  return (
    <>
      <form role="search" onSubmit={(e) => { e.preventDefault(); input.current?.blur(); }} className="relative mx-auto mt-8 max-w-3xl">
        <Search aria-hidden className="pointer-events-none absolute left-6 top-1/2 size-6 -translate-y-1/2 text-muted" />
        <input
          ref={input} type="search" value={query} onChange={(e) => change(e.target.value)} maxLength={80} autoComplete="off" enterKeyHint="search"
          aria-label="Search courses, universities or countries" placeholder="Course or country"
          className="h-16 w-full rounded-full bg-white pl-15 pr-15 text-lg shadow-[0_20px_50px_-30px_rgba(13,13,15,0.5)] outline-none ring-1 ring-line transition-shadow placeholder:text-muted focus:ring-2 focus:ring-ink sm:h-18 sm:text-xl [&::-webkit-search-cancel-button]:hidden"
        />
        {query && (
          <button type="button" aria-label="Clear search" onClick={() => { change(""); input.current?.focus(); }} className="absolute right-3 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full hover:bg-paper-2">
            <X className="size-5" />
          </button>
        )}
      </form>
      <ul className="mx-auto mt-4 flex max-w-3xl flex-wrap justify-center gap-2" aria-label="Popular searches">
        {ideas.map((i) => (
          <li key={i}>
            <button type="button" onClick={() => change(i)} className="h-11 rounded-full px-4 text-[15px] ring-1 ring-inset ring-ink/15 transition-colors hover:bg-sun">{i}</button>
          </li>
        ))}
      </ul>

      <section className="mt-12 md:mt-16">
        <h2 aria-live="polite" className="text-2xl font-bold sm:text-3xl">{heading}</h2>
        {matches.length > 0 ? (
          <ul className="mt-6 grid grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {matches.map((m, i) => (
              <li key={m.university.slug}>
                <UniversityCard u={m.university} courses={m.courses.map((c) => c.title)} find={m.courses.length ? result.subject : undefined} priority={i < 2} />
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 max-w-xl text-lg text-muted">Tell us what you want to study there and a counsellor will send you options.</p>
        )}
        {kind === "close" && (
          <div className="mt-8">
            <Button variant="sun" href={whatsappUrl(`Hello BEA, I'm looking for: ${typed.trim()}`)} icon={<WhatsappIcon className="size-4" />}>Ask BEA on WhatsApp</Button>
          </div>
        )}
      </section>
    </>
  );
}
