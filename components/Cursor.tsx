"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";

const INTERACTIVE = "a, button, [role='option'], [role='tab'], summary, label:has(input[type='radio'])";
const TEXT = "input:not([type='radio']):not([type='checkbox']):not([type='submit']), textarea, select, [contenteditable='true']";

/**
 * Mouse-only aeroplane cursor. The plane points the way you move, turns
 * smoothly, and inverts whatever is under it (mix-blend-mode: difference) so
 * it always contrasts. Over links/buttons it gets a ring; on press it banks.
 * Over text fields it hides so the normal text cursor shows. Touch devices
 * keep their default behaviour.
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
  const heading = useMotionValue(-45); // degrees; plane drawn pointing right (0deg)
  const rot = useSpring(heading, { stiffness: 220, damping: 22, mass: 0.6 });
  const last = useRef({ x: 0, y: 0, angle: -45 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);

      const dx = e.clientX - last.current.x;
      const dy = e.clientY - last.current.y;
      if (dx * dx + dy * dy > 16) {
        // Turn towards the direction of travel, always taking the shorter way round.
        const target = (Math.atan2(dy, dx) * 180) / Math.PI;
        let delta = target - (last.current.angle % 360);
        delta = ((delta + 540) % 360) - 180;
        last.current.angle += delta;
        heading.set(last.current.angle);
        last.current.x = e.clientX;
        last.current.y = e.clientY;
      }

      const t = e.target as HTMLElement;
      setState(t.closest?.(TEXT) ? "text" : t.closest?.(INTERACTIVE) ? "hover" : "default");
    };
    const leave = (e: MouseEvent) => {
      if (!e.relatedTarget) setVisible(false); // left the window or entered an iframe
    };
    const press = () => setDown(true);
    const release = () => setDown(false);
    const blur = () => setVisible(false);

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("mouseout", leave);
    window.addEventListener("pointerdown", press);
    window.addEventListener("pointerup", release);
    window.addEventListener("blur", blur);
    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("mouseout", leave);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("blur", blur);
    };
  }, [x, y, heading]);

  if (!enabled) return null;

  const show = visible && state !== "text";

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[200] text-white mix-blend-difference"
      style={{ x: sx, y: sy }}
      animate={{ opacity: show ? 1 : 0 }}
      transition={{ duration: 0.15 }}
    >
      {/* ring over interactive elements */}
      <motion.span
        className="absolute left-0 top-0 block size-12 rounded-full border-2 border-current"
        style={{ translateX: "-50%", translateY: "-50%" }}
        animate={{ scale: state === "hover" ? (down ? 0.85 : 1) : 0.3, opacity: state === "hover" ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 420, damping: 26 }}
      />
      {/* the plane */}
      <motion.span className="absolute left-0 top-0 block" style={{ rotate: rot, translateX: "-50%", translateY: "-50%" }}>
        <motion.svg
          viewBox="0 0 24 24"
          className="block size-7"
          fill="currentColor"
          animate={{ scale: down ? 0.8 : state === "hover" ? 1.1 : 1, rotateX: down ? 35 : 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 24 }}
        >
          <path d="M21.5 12c0-.83-.67-1.5-1.5-1.5h-5.6L9.2 2.5H7.1l2.6 8H5.2L3.6 8.4H2l1.1 3.6L2 15.6h1.6l1.6-2.1h4.5l-2.6 8h2.1l5.2-8H20c.83 0 1.5-.67 1.5-1.5Z" />
        </motion.svg>
      </motion.span>
    </motion.div>
  );
}
