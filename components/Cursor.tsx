"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState } from "react";

const INTERACTIVE = "a, button, [role='option'], [role='tab'], summary, label:has(input[type='radio'])";
const TEXT = "input:not([type='radio']):not([type='checkbox']):not([type='submit']), textarea, select, [contenteditable='true']";

/**
 * Mouse-only cursor: a medium round circle that inverts whatever is under it
 * (mix-blend-mode: difference), so it always contrasts. Grows over links and
 * buttons, squeezes on press, and shrinks to a dot over text fields where the
 * normal text cursor takes over. Touch devices keep their default behaviour.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState<"default" | "hover" | "text">("default");
  const [down, setDown] = useState(false);
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 1100, damping: 60, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 1100, damping: 60, mass: 0.35 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;
    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const t = e.target as HTMLElement;
      setState(t.closest?.(TEXT) ? "text" : t.closest?.(INTERACTIVE) ? "hover" : "default");
    };
    const leave = (e: MouseEvent) => {
      if (!e.relatedTarget) setVisible(false); // left the window or moved into an iframe
    };
    const press = () => setDown(true);
    const release = () => setDown(false);

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("mouseout", leave);
    window.addEventListener("pointerdown", press);
    window.addEventListener("pointerup", release);
    window.addEventListener("blur", () => setVisible(false));
    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("mouseout", leave);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
    };
  }, [x, y]);

  if (!enabled) return null;

  const scale = state === "text" ? 0.3 : state === "hover" ? (down ? 1.3 : 1.65) : down ? 0.75 : 1;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[200] size-9 rounded-full bg-white mix-blend-difference"
      style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%" }}
      animate={{ scale, opacity: visible ? 1 : 0 }}
      transition={{ type: "spring", stiffness: 500, damping: 30, mass: 0.4 }}
    />
  );
}
