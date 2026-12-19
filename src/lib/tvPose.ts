/**
 * Pure pose sampler for the television disassembly film (MOTION.md §2).
 *
 * Given a scroll progress percentage (0-100), returns interpolated values for
 * the set transform, rotation, scale, camera position, FOV, and the E/L/P
 * normalised drivers. No side effects, no imports of window or WebGL.
 */

type Pose = {
  p: number;
  root: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  camera: [number, number, number];
  fov: number;
  e: number;
  l: number;
  img: number;
  copy: string;
};

const clamp = (v: number) => Math.min(100, Math.max(0, v));
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => v * v * (3 - 2 * v);

const KEYS: Pose[] = [
  { p: 0, root: [0, -0.02, 0], rotation: [0, -13, 0], scale: 1, camera: [0.04, 0.13, 2.28], fov: 36, e: 0, l: 0, img: 0, copy: "A" },
  { p: 18, root: [0.02, 0, 0], rotation: [0, -25, 0], scale: 1.02, camera: [0.10, 0.10, 2.23], fov: 36, e: 0, l: 0, img: 0, copy: "A→B" },
  { p: 36, root: [0.02, 0.02, 0], rotation: [0, -44, 0], scale: 0.98, camera: [0.16, 0.15, 2.32], fov: 38, e: 0.42, l: 0, img: 0, copy: "B" },
  { p: 54, root: [0, 0.02, 0], rotation: [0, -58, 0], scale: 0.94, camera: [0.20, 0.20, 2.48], fov: 39, e: 1, l: 0, img: 0, copy: "C" },
  { p: 66, root: [0, 0.01, 0], rotation: [0, -55, 0], scale: 0.96, camera: [0.16, 0.16, 2.42], fov: 39, e: 1, l: 1, img: 0, copy: "C" },
  { p: 84, root: [-0.01, 0, 0], rotation: [0, -18, 0], scale: 1, camera: [0.08, 0.10, 2.30], fov: 37, e: 0, l: 1, img: 0, copy: "D" },
  { p: 96, root: [0, -0.02, 0], rotation: [0, -4, 0], scale: 1.02, camera: [0, 0.04, 2.30], fov: 36, e: 0, l: 1, img: 1, copy: "D" },
  { p: 100, root: [0, -0.02, 0], rotation: [0, -4, 0], scale: 1.02, camera: [0, 0.04, 2.30], fov: 36, e: 0, l: 1, img: 1, copy: "D" },
];

// Offsets local to the rotated set, added to each exported rest Z (metres).
// Applied as restZ + offset * mix(a.E, b.E).
export const LAYER_OFFSETS: Record<string, number> = {
  rear: -0.39,
  tray: -0.17,
  diffuser: 0.03,
  lcd: 0.23,
  trim: 0.41,
};

export type SampledPose = {
  /** Scroll progress percent, 0-100. */
  percent: number;
  root: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  camera: [number, number, number];
  fov: number;
  /** Separation driver E, 0-1. */
  e: number;
  /** Backlight intensity driver L, 0-1. */
  l: number;
  /** Image reveal driver P, 0-1 (MOTION.md table column P). */
  img: number;
  copy: string;
  layerZ: Record<string, number>;
};

/**
 * Sample the pose at a given scroll progress percentage (0-100).
 * Returns interpolated values plus per-layer Z offsets based on E.
 */
export function samplePose(percent: number): SampledPose {
  const p = clamp(percent);
  const i = KEYS.findIndex((k) => k.p >= p);
  const a = KEYS[Math.max(0, i - 1)];
  const b = KEYS[i === -1 ? KEYS.length - 1 : i];
  const u = ease(clamp01((p - a.p) / (b.p - a.p || 1)));
  const mix = (x: number, y: number) => x + (y - x) * u;

  const e = mix(a.e, b.e);
  const l = mix(a.l, b.l);
  const img = mix(a.img, b.img);

  const layerZ: Record<string, number> = {};
  for (const [layer, offset] of Object.entries(LAYER_OFFSETS)) {
    layerZ[layer] = offset * e;
  }

  return {
    percent: p,
    root: [mix(a.root[0], b.root[0]), mix(a.root[1], b.root[1]), mix(a.root[2], b.root[2])] as [number, number, number],
    rotation: [mix(a.rotation[0], b.rotation[0]), mix(a.rotation[1], b.rotation[1]), mix(a.rotation[2], b.rotation[2])] as [number, number, number],
    scale: mix(a.scale, b.scale),
    camera: [mix(a.camera[0], b.camera[0]), mix(a.camera[1], b.camera[1]), mix(a.camera[2], b.camera[2])] as [number, number, number],
    fov: mix(a.fov, b.fov),
    e,
    l,
    img,
    copy: p < 18 ? "A" : p < 36 ? "A→B" : p < 54 ? "B" : p < 84 ? "C" : "D",
    layerZ,
  };
}
