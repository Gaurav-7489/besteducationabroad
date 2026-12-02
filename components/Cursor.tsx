"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";

const INTERACTIVE = "a, button, [role='option'], [role='tab'], summary, label:has(input[type='radio'])";
const TEXT = "input:not([type='radio']):not([type='checkbox']):not([type='submit']), textarea, select, [contenteditable='true']";
const IDLE_MS = 15000;
const TRAIL_MAX = 6000; // the whole flight stays drawn until the mouse moves

type Mode = "follow" | "fly" | "return";

/**
 * Mouse-only aeroplane cursor.
 *  - Follows the pointer, points the way you move, inverts what's under it.
 *  - Leave the mouse alone for 15 seconds and the plane takes off: it loops
 *    around the whole screen leaving a dashed contrail.
 *  - Move the mouse and it flies back to where the pointer is, then follows again.
 * Touch devices keep their default behaviour.
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [state, setState] = useState<"default" | "hover" | "text">("default");
  const [down, setDown] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<Mode>("follow");

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 1100, damping: 60, mass: 0.35 });
  const sy = useSpring(y, { stiffness: 1100, damping: 60, mass: 0.35 });
  const heading = useMotionValue(-45); // degrees; plane drawn pointing right (0deg)
  const rot = useSpring(heading, { stiffness: 220, damping: 22, mass: 0.6 });

  const canvas = useRef<HTMLCanvasElement>(null);
  const r = useRef({
    mode: "follow" as Mode,
    pos: { x: -100, y: -100 }, // where the plane is
    pointer: { x: -100, y: -100 }, // where the mouse is
    angle: -45,
    lastMove: 0,
    visible: false,
    text: false,
    trail: [] as { x: number; y: number }[],
    raf: 0,
    flyStart: 0,
    from: { x: 0, y: 0 },
  });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const s = r.current;
    s.lastMove = performance.now();

    const turnTo = (dx: number, dy: number) => {
      if (dx * dx + dy * dy < 0.5) return;
      const target = (Math.atan2(dy, dx) * 180) / Math.PI;
      let delta = target - (s.angle % 360);
      delta = ((delta + 540) % 360) - 180; // shortest way round
      s.angle += delta;
      heading.set(s.angle);
    };
    const place = (px: number, py: number) => {
      s.pos = { x: px, y: py };
      x.set(px);
      y.set(py);
    };
    const setM = (m: Mode) => {
      s.mode = m;
      setMode(m);
    };

    // --- contrail ---------------------------------------------------------
    const resize = () => {
      const c = canvas.current;
      if (!c) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = innerWidth * dpr;
      c.height = innerHeight * dpr;
      c.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const drawTrail = () => {
      const c = canvas.current;
      if (!c) return;
      // the canvas mounts after this effect first runs, so size it on first use
      if (c.width !== Math.round(innerWidth * Math.min(window.devicePixelRatio || 1, 2))) resize();
      const ctx = c.getContext("2d");
      if (!ctx) return;
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      const t = s.trail;
      if (t.length < 2) return;
      // one continuous "- - - -" contrail along the whole path
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.setLineDash([7, 8]);
      ctx.strokeStyle = "rgba(255,255,255,0.9)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(t[0].x, t[0].y);
      for (let i = 1; i < t.length; i++) ctx.lineTo(t[i].x, t[i].y);
      ctx.stroke();
    };

    const addPoint = (px: number, py: number) => {
      const l = s.trail[s.trail.length - 1];
      if (l && (px - l.x) ** 2 + (py - l.y) ** 2 < 9) return; // keep points ~3px apart
      s.trail.push({ x: px, y: py });
      if (s.trail.length > TRAIL_MAX) s.trail.shift();
    };

    // --- animation loop (only runs while flying, returning or fading the trail)
    const loop = (now: number) => {
      if (s.mode === "fly") {
        const t = (now - s.flyStart) / 1000;
        const w = innerWidth;
        const h = innerHeight;
        // a slow, lazy figure-of-eight across the whole screen
        const px = w / 2 + w * 0.4 * Math.sin(t * 0.26);
        const py = h / 2 + h * 0.34 * Math.sin(t * 0.52);
        const k = Math.min(1, t / 2.4); // ease off the parked spot into the loop
        const e = k * k * (3 - 2 * k);
        const nx = s.from.x + (px - s.from.x) * e;
        const ny = s.from.y + (py - s.from.y) * e;
        turnTo(nx - s.pos.x, ny - s.pos.y);
        place(nx, ny);
        addPoint(nx, ny);
      } else if (s.mode === "return") {
        const dx = s.pointer.x - s.pos.x;
        const dy = s.pointer.y - s.pos.y;
        if (dx * dx + dy * dy < 4) {
          place(s.pointer.x, s.pointer.y);
          setM("follow");
        } else {
          turnTo(dx, dy);
          place(s.pos.x + dx * 0.09, s.pos.y + dy * 0.09);
          addPoint(s.pos.x, s.pos.y);
        }
      } else if (s.trail.length) {
        s.trail.splice(0, Math.max(4, Math.ceil(s.trail.length / 45))); // wipe the contrail away from its start
      }
      drawTrail();
      if (s.mode !== "follow" || s.trail.length) s.raf = requestAnimationFrame(loop);
      else s.raf = 0;
    };
    const kick = () => {
      if (!s.raf) s.raf = requestAnimationFrame(loop);
    };

    // --- input ------------------------------------------------------------
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      s.pointer = { x: e.clientX, y: e.clientY };
      s.lastMove = performance.now();
      s.visible = true;
      setVisible(true);
      const t = e.target as HTMLElement;
      s.text = !!t.closest?.(TEXT);
      setState(s.text ? "text" : t.closest?.(INTERACTIVE) ? "hover" : "default");

      if (s.mode === "fly") {
        setM("return"); // fly back to the pointer
        kick();
      } else if (s.mode === "follow") {
        turnTo(e.clientX - s.pos.x, e.clientY - s.pos.y);
        place(e.clientX, e.clientY);
      }
    };
    const idleCheck = setInterval(() => {
      if (reduced || s.mode !== "follow" || !s.visible || s.text || document.hidden) return;
      if (performance.now() - s.lastMove > IDLE_MS) {
        s.from = { ...s.pos };
        s.flyStart = performance.now();
        s.trail = [];
        setM("fly");
        kick();
      }
    }, 400);
    const leave = (e: MouseEvent) => {
      if (!e.relatedTarget) {
        s.visible = false; // left the window or entered an iframe
        setVisible(false);
      }
    };
    const press = () => setDown(true);
    const release = () => setDown(false);
    const blur = () => {
      s.visible = false;
      setVisible(false);
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("mouseout", leave);
    window.addEventListener("pointerdown", press);
    window.addEventListener("pointerup", release);
    window.addEventListener("blur", blur);
    window.addEventListener("resize", resize);
    return () => {
      clearInterval(idleCheck);
      cancelAnimationFrame(s.raf);
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("mouseout", leave);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("blur", blur);
      window.removeEventListener("resize", resize);
    };
  }, [x, y, heading]);

  if (!enabled) return null;

  const flying = mode !== "follow";
  const show = flying || (visible && state !== "text");

  return (
    <>
      <canvas ref={canvas} aria-hidden className="pointer-events-none fixed inset-0 z-[199] size-full mix-blend-difference" />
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
          animate={{ scale: !flying && state === "hover" ? (down ? 0.85 : 1) : 0.3, opacity: !flying && state === "hover" ? 1 : 0 }}
          transition={{ type: "spring", stiffness: 420, damping: 26 }}
        />
        {/* the plane (a touch bigger while it's out flying) */}
        <motion.span className="absolute left-0 top-0 block" style={{ rotate: rot, translateX: "-50%", translateY: "-50%" }}>
          <motion.svg
            viewBox="0 0 24 24"
            className="block size-7"
            fill="currentColor"
            animate={{ scale: flying ? 1.35 : down ? 0.8 : state === "hover" ? 1.1 : 1, rotateX: down && !flying ? 35 : 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 24 }}
          >
            <path d="M21.5 12c0-.83-.67-1.5-1.5-1.5h-5.6L9.2 2.5H7.1l2.6 8H5.2L3.6 8.4H2l1.1 3.6L2 15.6h1.6l1.6-2.1h4.5l-2.6 8h2.1l5.2-8H20c.83 0 1.5-.67 1.5-1.5Z" />
          </motion.svg>
        </motion.span>
      </motion.div>
    </>
  );
}
