import * as THREE from "three";

/** The buildings a label can point at, with the height the label floats above. */
export type Spot = { id: string; at: [number, number, number] };
export const spots: Spot[] = [
  { id: "universities", at: [-0.4, 4.35, -1.05] },
  { id: "courses", at: [3.7, 1.8, 0.9] },
  { id: "budget", at: [-4.75, 2.0, 0.85] },
  { id: "scholarships", at: [1.3, 1.35, 4.2] },
  { id: "destinations", at: [-2.35, 1.1, 5.35] },
];

const c = { snow: 0xf7f6f1, grass: 0xc9d6b4, soil: 0xb79f7c, water: 0x9cc3d1, red: 0xa63d2d, roof: 0x34373d, wood: 0xd3a873, glass: 0x5f8fa3, sun: 0xf2cf5b, white: 0xfffdf6, pine: 0x37614a, pine2: 0x4c7a57, path: 0xe9dfc8, ink: 0x1b1b1f };

/** A small Nordic campus on a lake island, built from simple shapes. No downloads. */
export function buildCampus() {
  const root = new THREE.Group();
  const mats = new Map<number, THREE.MeshLambertMaterial>();
  const mat = (color: number) => mats.get(color) ?? mats.set(color, new THREE.MeshLambertMaterial({ color, flatShading: true })).get(color)!;
  const add = (g: THREE.BufferGeometry, color: number, x: number, y: number, z: number, parent: THREE.Object3D = root, ry = 0) => {
    const m = new THREE.Mesh(g, mat(color));
    m.position.set(x, y, z);
    m.rotation.y = ry;
    m.castShadow = m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
  /** Gable roof: a triangular prism, ridge along x. */
  const gable = (w: number, h: number, d: number) => {
    const s = new THREE.Shape([new THREE.Vector2(-d / 2, 0), new THREE.Vector2(d / 2, 0), new THREE.Vector2(0, h)]);
    const g = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false });
    g.translate(0, 0, -w / 2);
    g.rotateY(Math.PI / 2);
    return g;
  };
  const windows = (n: number, w: number, y: number, z: number, parent: THREE.Object3D, size: [number, number] = [0.22, 0.34], color = c.white) => {
    const m = new THREE.InstancedMesh(box(size[0], size[1], 0.05), mat(color), n);
    const o = new THREE.Object3D();
    for (let i = 0; i < n; i++) {
      o.position.set(-w / 2 + (w / n) * (i + 0.5), y, z);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    }
    parent.add(m);
  };

  // Lake and island
  const lake = add(new THREE.CylinderGeometry(9.4, 9.4, 0.3, 72), c.water, 0, -0.95, 0);
  lake.castShadow = false;
  const blob = (r: number, wobble: number) => {
    const s = new THREE.Shape();
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      const k = r + wobble * (Math.sin(a * 3 + 0.6) * 0.5 + Math.cos(a * 2) * 0.35 + Math.sin(a * 5) * 0.15);
      if (i) s.lineTo(Math.cos(a) * k, Math.sin(a) * k);
      else s.moveTo(Math.cos(a) * k, Math.sin(a) * k);
    }
    return s;
  };
  const slab = (r: number, h: number, color: number, y: number) => {
    const g = new THREE.ExtrudeGeometry(blob(r, 0.9), { depth: h, bevelEnabled: false });
    g.rotateX(-Math.PI / 2);
    add(g, color, 0, y, 0);
  };
  slab(6.7, 0.7, c.soil, -0.8);
  slab(6.62, 0.12, c.grass, -0.1);

  // Paths join the buildings at a small square
  const path = (x1: number, z1: number, x2: number, z2: number, w = 0.42) => {
    const len = Math.hypot(x2 - x1, z2 - z1);
    add(box(len, 0.03, w), c.path, (x1 + x2) / 2, 0.035, (z1 + z2) / 2, root, -Math.atan2(z2 - z1, x2 - x1)).castShadow = false;
  };
  add(new THREE.CylinderGeometry(1.05, 1.05, 0.04, 32), c.path, 0.1, 0.04, 1.5).castShadow = false;
  path(0.1, 1.5, -0.4, -0.4, 0.6);
  path(0.1, 1.5, 3.2, 1.6);
  path(0.1, 1.5, -3.7, 2.1);
  path(0.1, 1.5, 1.2, 3.7);
  path(-0.3, 2.1, -2.3, 5.4);

  // Main building: red walls, white windows, clock tower
  const main = new THREE.Group();
  main.position.set(-0.4, 0, -1.6);
  root.add(main);
  add(box(4.4, 1.7, 1.7), c.red, 0, 0.87, 0, main);
  add(gable(4.7, 0.95, 2.05), c.roof, 0, 1.72, 0, main);
  windows(7, 4.1, 1.25, 0.87, main);
  windows(3, 1.6, 0.6, 0.87, main);
  add(box(1.05, 3.1, 1.05), c.white, 0, 1.55, 0.55, main);
  add(new THREE.ConeGeometry(0.86, 1.0, 4), c.roof, 0, 3.6, 0.55, main, Math.PI / 4);
  add(new THREE.CylinderGeometry(0.3, 0.3, 0.06, 24).rotateX(Math.PI / 2), c.sun, 0, 2.62, 1.09, main);
  add(box(0.5, 0.75, 0.08), c.ink, 0, 0.42, 1.08, main);

  // Library: glass box with timber fins
  const lib = new THREE.Group();
  lib.position.set(3.7, 0, 0.9);
  lib.rotation.y = -0.25;
  root.add(lib);
  add(box(2.1, 1.35, 1.7), c.glass, 0, 0.72, 0, lib);
  add(box(2.45, 0.16, 2.05), c.wood, 0, 1.48, 0, lib);
  windows(9, 2.1, 0.72, 0.9, lib, [0.07, 1.35], c.wood);
  windows(9, 2.1, 0.72, -0.9, lib, [0.07, 1.35], c.wood);

  // Student homes in three colours
  ([[c.sun, -5.0, 0.0, 0.15], [c.white, -4.75, 1.45, 0.35], [c.red, -4.0, 2.75, 0.6]] as const).forEach(([color, x, z, r]) => {
    const h = new THREE.Group();
    h.position.set(x, 0, z - 0.6);
    h.rotation.y = r + Math.PI / 2;
    root.add(h);
    add(box(1.0, 1.15, 0.72), color, 0, 0.59, 0, h);
    add(gable(1.15, 0.6, 0.95), c.roof, 0, 1.15, 0, h);
    windows(2, 0.8, 0.78, 0.38, h, [0.2, 0.26], color === c.white ? c.ink : c.white);
  });

  // Auditorium: low drum with a yellow entrance
  add(new THREE.CylinderGeometry(0.95, 1.02, 0.75, 28), c.white, 1.3, 0.4, 4.2);
  add(new THREE.SphereGeometry(0.95, 28, 10, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.42, 1), c.glass, 1.3, 0.77, 4.2);
  add(box(0.45, 0.5, 0.2), c.sun, 0.85, 0.28, 3.32, root, 0.45);

  // Sauna hut on the jetty, and a sailing boat
  add(box(0.5, 0.07, 2.4), c.wood, -2.5, -0.25, 6.5);
  add(box(0.85, 0.6, 0.75), c.wood, -2.35, 0.32, 5.35);
  add(gable(1.0, 0.36, 0.95), c.roof, -2.35, 0.62, 5.35);
  const boat = new THREE.Group();
  add(box(0.9, 0.18, 0.34), c.red, 0, 0, 0, boat);
  add(new THREE.ConeGeometry(0.42, 1.15, 3).scale(1, 1, 0.12), c.white, 0.02, 0.68, 0, boat);
  root.add(boat);

  // Wind turbine
  add(new THREE.CylinderGeometry(0.06, 0.12, 3.4, 10), c.white, 4.5, 1.7, -2.6);
  const blades = new THREE.Group();
  blades.position.set(4.5, 3.4, -2.42);
  for (let i = 0; i < 3; i++) {
    const b = new THREE.Mesh(box(0.11, 1.35, 0.03).translate(0, 0.72, 0), mat(c.white));
    b.rotation.z = (i / 3) * Math.PI * 2;
    blades.add(b);
  }
  root.add(blades);

  // Trees: two shades of pine, fixed positions so the picture never changes
  const trees: [number, number, number][] = [];
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const busy = [[-0.4, -1.4, 2.7], [3.7, 0.9, 1.8], [-4.7, 0.6, 1.9], [-3.7, 2.2, 1.2], [1.3, 4.2, 1.5], [-2.4, 5.3, 1.1], [0.1, 1.5, 1.7], [4.5, -2.6, 0.6], [-2.2, 1.9, 0.9], [-1.2, 3.8, 0.9], [2, 1.6, 0.8]];
  while (trees.length < 74) {
    const a = rnd() * Math.PI * 2;
    const r = 1.2 + rnd() * 4.9;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    if (busy.some(([bx, bz, br]) => Math.hypot(x - bx, z - bz) < br)) continue;
    trees.push([x, z, 0.55 + rnd() * 0.65]);
  }
  ([[0, c.pine], [1, c.pine2]] as const).forEach(([part, color]) => {
    const own = trees.filter((_, i) => i % 2 === part);
    const cone = new THREE.InstancedMesh(new THREE.ConeGeometry(0.36, 1.35, 7).translate(0, 0.9, 0), mat(color), own.length);
    const trunk = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.05, 0.06, 0.35, 5).translate(0, 0.17, 0), mat(c.soil), own.length);
    const o = new THREE.Object3D();
    own.forEach(([x, z, s], i) => {
      o.position.set(x, 0, z);
      o.scale.setScalar(s);
      o.updateMatrix();
      cone.setMatrixAt(i, o.matrix);
      trunk.setMatrixAt(i, o.matrix);
    });
    cone.castShadow = true;
    root.add(cone, trunk);
  });

  const move = (t: number) => {
    blades.rotation.z = -t * 0.9;
    const a = 0.9 + Math.sin(t * 0.09) * 0.5;
    boat.position.set(Math.cos(a) * 8.1, -0.68 + Math.sin(t * 1.4) * 0.03, Math.sin(a) * 8.1);
    boat.rotation.y = -a + Math.PI / 2;
  };
  move(0);
  const dispose = () => {
    root.traverse((o) => (o as THREE.Mesh).geometry?.dispose());
    mats.forEach((m) => m.dispose());
  };
  return { root, move, dispose };
}
