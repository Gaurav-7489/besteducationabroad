"use client";

import { LazyMotion } from "motion/react";

const features = () => import("./motionFeatures").then((m) => m.default);

/** The animation engine is its own file, so it never holds up the first view of a page. */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <LazyMotion features={features} strict>{children}</LazyMotion>;
}
