"use client";

import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

const INTERACTIVE = "a, button, [role='option'], [role='tab'], summary, label:has(input[type='radio'])";
const TEXT = "input:not([type='radio']):not([type='checkbox']):not([type='submit']), textarea, select, [contenteditable='true']";

/**
 * Mouse-only aeroplane cursor. The plane points the way you move; it is drawn
 * dark with a light outline so it reads on any background. Over links and
 * buttons it gets a ring; on press it shrinks. Over text fields it hides so the
 * normal text cursor shows. Touch devices keep their default.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState<"default" | "hover" | "text">("default");
  const [down, setDown] = useState(false);
  const [visible, setVisible] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const plane = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    let angle = -45; // the plane is drawn pointing right (0deg)
    let last = { x: -100, y: -100 };
    let lastTarget: Element | null = null;

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      if (box.current) box.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      setVisible(true);

      // Turn towards the direction of travel, the shorter way round.
      const dx = e.clientX - last.x;
      const dy = e.clientY - last.y;
      if (dx * dx + dy * dy > 16) {
        const delta = (Math.atan2(dy, dx) * 180) / Math.PI - (angle % 360);
        angle += ((delta + 540) % 360) - 180;
        if (plane.current) plane.current.style.rotate = `${angle}deg`;
        last = { x: e.clientX, y: e.clientY };
      }

      // Only re-check what's under the pointer when the target element changes.
      const t = e.target as Element;
      if (t !== lastTarget) {
        lastTarget = t;
        setState(t.closest?.(TEXT) ? "text" : t.closest?.(INTERACTIVE) ? "hover" : "default");
      }
    };
    const hide = () => setVisible(false);
    const leave = (e: MouseEvent) => {
      if (!e.relatedTarget) hide(); // left the window or entered an iframe
    };
    const press = () => setDown(true);
    const release = () => setDown(false);

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("mouseout", leave);
    window.addEventListener("pointerdown", press);
    window.addEventListener("pointerup", release);
    window.addEventListener("blur", hide);
    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("mouseout", leave);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("blur", hide);
    };
  }, []);

  if (!enabled) return null;
  const hover = state === "hover";

  return (
    <div ref={box} aria-hidden style={{ transform: "translate3d(-100px, -100px, 0)" }} className={clsx("pointer-events-none fixed left-0 top-0 z-[200] text-ink transition-opacity duration-150", visible && state !== "text" ? "opacity-100" : "opacity-0")}>
      {/* ring over interactive elements */}
      <span className={clsx("absolute -left-6 -top-6 block size-12 rounded-full border-2 border-current shadow-[0_0_0_1.5px_rgba(255,255,255,0.9),inset_0_0_0_1.5px_rgba(255,255,255,0.9)] transition duration-200 ease-out", hover ? (down ? "scale-85" : "scale-100") : "scale-30 opacity-0")} />
      {/* the plane */}
      <span ref={plane} style={{ rotate: "-45deg" }} className="absolute -left-[18px] -top-[18px] block transition-[rotate] duration-200 ease-out">
        <svg viewBox="0 0 24 24" fill="currentColor" stroke="#fff" strokeWidth={1.4} strokeLinejoin="round" paintOrder="stroke" overflow="visible" className={clsx("block size-9 transition-transform duration-150", down ? "scale-80" : hover && "scale-110")}>
          <path d="M21.5 12c0-.83-.67-1.5-1.5-1.5h-5.6L9.2 2.5H7.1l2.6 8H5.2L3.6 8.4H2l1.1 3.6L2 15.6h1.6l1.6-2.1h4.5l-2.6 8h2.1l5.2-8H20c.83 0 1.5-.67 1.5-1.5Z" />
        </svg>
      </span>
    </div>
  );
}
