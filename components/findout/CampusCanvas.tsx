"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { buildCampus, spots } from "./campusModel";

/**
 * Draws the campus and keeps the HTML labels on their buildings.
 * It only draws while it can be seen, and stops when the tab is hidden.
 */
export default function CampusCanvas({ labels, onReady }: { labels: React.RefObject<HTMLElement | null>; onReady: () => void }) {
  const holder = useRef<HTMLDivElement>(null);
  const ready = useRef(onReady);
  useEffect(() => {
    const el = holder.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    } catch {
      return; // no WebGL: the still picture stays
    }
    const small = window.matchMedia("(width < 768px)").matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 1.75));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.shadowMap.autoUpdate = false; // light and buildings don't move, so shadows are drawn once
    renderer.shadowMap.needsUpdate = true;
    renderer.domElement.className = "block size-full";
    renderer.domElement.setAttribute("aria-hidden", "true");
    el.append(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(26, 1, 1, 100);
    camera.position.set(17, 13.5, 21);
    camera.lookAt(0.2, -0.35, 0.3);
    scene.add(new THREE.HemisphereLight(0xffffff, 0xd8cdb4, 2.1));
    const sun = new THREE.DirectionalLight(0xfff0d0, 2.6);
    sun.position.set(-7, 13, 9);
    sun.castShadow = true;
    sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
    Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 34 });
    sun.shadow.normalBias = 0.04;
    const model = buildCampus();
    // The light turns with the island, so the shadows drawn once stay right.
    model.root.add(sun, sun.target);
    scene.add(model.root);

    const tags = [...(labels.current?.querySelectorAll<HTMLElement>("[data-spot]") ?? [])].flatMap((t) => {
      const s = spots.find((x) => x.id === t.dataset.spot);
      return s && t.offsetWidth ? [{ t, at: new THREE.Vector3(...s.at) }] : [];
    });
    let w = 1;
    let h = 1;
    const v = new THREE.Vector3();
    const place = () => {
      for (const { t, at } of tags) {
        v.copy(at).applyMatrix4(model.root.matrixWorld).project(camera);
        const half = t.offsetWidth / 2 + 4;
        const x = Math.min(w - half, Math.max(half, ((v.x + 1) / 2) * w));
        t.style.left = "0";
        t.style.top = "0";
        t.style.transform = `translate3d(${x.toFixed(1)}px, ${(((1 - v.y) / 2) * h).toFixed(1)}px, 0) translate(-50%, -100%)`;
      }
    };

    let turn = 0;
    let goal = 0;
    let swing = 0;
    let held = false;
    let from = 0;
    let time = 0;
    const down = (e: PointerEvent) => {
      held = true;
      from = e.clientX;
      el.setPointerCapture(e.pointerId);
    };
    const drag = (e: PointerEvent) => {
      if (!held) return;
      goal += (e.clientX - from) * 0.006;
      from = e.clientX;
    };
    const up = () => (held = false);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", drag);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);

    const draw = () => {
      model.root.rotation.y = turn + Math.sin(swing * 0.16) * 0.22;
      model.move(time);
      model.root.updateMatrixWorld();
      renderer.render(scene, camera);
      place();
    };
    const size = () => {
      w = el.clientWidth || 1;
      h = el.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // Keep the whole island in view on narrow screens.
      camera.fov = 26 * Math.max(1, (small ? 1.22 : 1.52) / (w / h));
      camera.updateProjectionMatrix();
      draw();
    };
    const ro = new ResizeObserver(size);
    ro.observe(el);

    let frame = 0;
    let before = 0;
    let seen = false;
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - before) / 1000);
      before = now;
      time += dt;
      if (!held) swing += dt;
      turn += (goal - turn) * Math.min(1, dt * 6);
      draw();
      frame = requestAnimationFrame(loop);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      if (!seen || document.hidden) return;
      before = performance.now();
      frame = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      update();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", update);
    size();
    ready.current();

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", update);
      model.dispose();
      sun.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [labels]);
  return <div ref={holder} data-campus className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing" />;
}
