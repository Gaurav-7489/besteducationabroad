import { useEffect } from "react";

let locks = 0;

/** Holds the page still while a menu or popup is open. Popups can open on top of each other: the last one to close lets go. */
export function useScrollLock(on: boolean) {
  useEffect(() => {
    if (!on) return;
    locks++;
    document.documentElement.classList.add("scroll-locked");
    return () => {
      if (!--locks) document.documentElement.classList.remove("scroll-locked");
    };
  }, [on]);
}
