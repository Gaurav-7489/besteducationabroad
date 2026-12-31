"use client";

import { Children, useState } from "react";

/** A long list, a few rows at a time. */
export function ShowMore({ children, step, className }: { children: React.ReactNode; step: number; className?: string }) {
  const [shown, setShown] = useState(step);
  const items = Children.toArray(children);
  return (
    <>
      <ul className={className}>{items.slice(0, shown)}</ul>
      <MoreButton left={items.length - shown} step={step} onClick={() => setShown(shown + step)} />
    </>
  );
}

export function MoreButton({ left, step, onClick }: { left: number; step: number; onClick: () => void }) {
  if (left <= 0) return null;
  return (
    <button type="button" onClick={onClick} className="mt-8 inline-flex h-12 items-center rounded-full bg-ink px-6 font-medium text-paper transition-colors hover:bg-sun hover:text-ink">
      Show {Math.min(step, left)} more
    </button>
  );
}
