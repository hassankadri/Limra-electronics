/**
 * Three.js scene for the television disassembly film.
 * Dynamically imported only after WebGL capability checks.
 *
 * Five-group procedural model per IMPLEMENTATION.md buildable model recipe,
 * finished to Gate 4 art standard: beveled (rounded-box) geometry, studio
 * environment reflections at 0.65 intensity, instanced LED lenses, internal
 * components (diffuser frame, driver strip, LCD backplate), and soft contact
 * shadow. The MOTION.md §2 contract in draw(pose) is unchanged: independent
 * local-Z separation (E), tray backlight emission (L), left-to-right picture
 * reveal (P), blue tray hairline.
 *
 * Exports: init(canvas), draw(pose), resize(), dispose()
 */

import * as THREE from "three";
import type { SampledPose } from "./tvPose";

// Gate 4 regression fix: RoundedBoxGeometry and RoomEnvironment are loaded
// optionally at init time. A failed addon load or PMREM compile must degrade
// bevels/reflections only — never take down the whole scene (which routed
// some browsers to the static poster).
type RoundedBoxCtor = typeof import("three/examples/jsm/geometries/RoundedBoxGeometry.js").RoundedBoxGeometry;
type RoomEnvironmentCtor = typeof import("three/examples/jsm/environments/RoomEnvironment.js").RoomEnvironment;
let RoundedBox: RoundedBoxCtor | null = null;
let RoomEnv: RoomEnvironmentCtor | null = null;

async function loadOptional<T>(load: () => Promise<T>): Promise<T | null> {
  try {
    return await load();
  } catch {
    return null;
  }
}

let renderer: THREE.WebGLRenderer | null = null;
let scene: THREE.Scene | null = null;
let camera: THREE.PerspectiveCamera | null = null;
let rootGroup: THREE.Group | null = null;
let layers: Record<string, THREE.Group> = {};
let disposed = false;

let ledMat: THREE.MeshStandardMaterial | null = null;
let trayMat: THREE.MeshStandardMaterial | null = null;
let hairline: THREE.Mesh | null = null;
let screenUniforms: { uMap: { value: THREE.Texture | null }; uReveal: { value: number } } | null = null;

// Rest Z positions (metres) at assembled state (E=0). Meshes sit at z=0
// inside their group; the group carries restZ + offset*E.
const REST_Z: Record<string, number> = {
  rear: -0.0135,
  tray: 0.0105,
  diffuser: 0.018,
  lcd: 0.0235,
  trim: 0.0295,
};

const LAYER_ORDER: string[] = ["rear", "tray", "diffuser", "lcd", "trim"];

let domElement: HTMLCanvasElement | OffscreenCanvas | null = null;
let reflections: THREE.WebGLRenderTarget | null = null;

export function draw(pose: SampledPose) {
  if (!renderer || !scene || !camera || !rootGroup) return;

  const { root, rotation, scale } = pose;
  rootGroup.position.set(root[0], root[1], root[2]);
  rootGroup.rotation.set(
    (rotation[0] * Math.PI) / 180,
    (rotation[1] * Math.PI) / 180,
    (rotation[2] * Math.PI) / 180,
  );
  // Presentation scale: enlarges the set within the frame while preserving
  // the exact pose sequence (rotation, separation, camera keys unchanged).
  const presentationScale = scale * 1.15;
  rootGroup.scale.set(presentationScale, presentationScale, presentationScale);

  camera.position.set(pose.camera[0], pose.camera[1], pose.camera[2]);
  camera.lookAt(0, 0, 0);
  camera.fov = pose.fov;
  camera.updateProjectionMatrix();

  for (const layerName of LAYER_ORDER) {
    const layer = layers[layerName];
    if (layer) {
      layer.position.z = REST_Z[layerName] + pose.layerZ[layerName];
    }
  }

  // Backlight: LED emission rises 0 -> 1.15 with L (MOTION.md §2).
  if (ledMat) ledMat.emissiveIntensity = 1.15 * pose.l;
  if (trayMat) trayMat.emissiveIntensity = 0.35 * pose.l;

  // Restored picture reveal P, left to right with a soft feather.
  if (screenUniforms) screenUniforms.uReveal.value = pose.img;

  // Blue hairline along the tray's lower edge: visible 44-72%, extends
  // left to right with L over 54-66%.
  if (hairline) {
    const p = pose.percent;
    const fadeIn = Math.min(1, Math.max(0, (p - 44) / 10));
    const fadeOut = Math.min(1, Math.max(0, (72 - p) / 6));
    const mat = hairline.material as THREE.MeshBasicMaterial;
    mat.opacity = Math.min(fadeIn, fadeOut);
    hairline.visible = mat.opacity > 0.01;
    const grow = Math.min(1, Math.max(0, (p - 54) / 12));
    hairline.scale.x = Math.max(0.001, grow);
  }

  renderer.render(scene, camera);
}

export function resize(width: number, height: number) {
  if (!renderer || !camera) return;
  if (width <= 0 || height <= 0) return;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height, false);
}

function disposeObject(root: THREE.Object3D) {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) mesh.geometry.dispose();
    const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
    const disposeMat = (m: THREE.Material) => {
      const withMap = m as THREE.MeshBasicMaterial;
      if (withMap.map) withMap.map.dispose();
      const shaderMat = m as THREE.ShaderMaterial;
      const mapUniform = shaderMat.uniforms?.uMap?.value as THREE.Texture | null | undefined;
      if (mapUniform) mapUniform.dispose();
      m.dispose();
    };
    if (Array.isArray(mat)) mat.forEach(disposeMat);
    else if (mat) disposeMat(mat);
  });
}

export function dispose() {
  disposed = true;
  reflections?.dispose();
  reflections = null;
  if (scene) disposeObject(scene);
  if (renderer) {
    // Release the context promptly: browsers cap live WebGL contexts, and
    // SPA revisits otherwise accumulate them until creation fails.
    try {
      renderer.forceContextLoss();
    } catch {
      // context already gone
    }
    renderer.dispose();
    renderer = null;
  }
  scene = null;
  camera = null;
  rootGroup = null;
  layers = {};
  ledMat = null;
  trayMat = null;
  hairline = null;
  screenUniforms = null;
  domElement = null;
}

export function getDomElement() {
  return domElement;
}

/** Painted "late sun across a cobalt sea" fallback artwork for the screen. */
function paintScreenCanvas(): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 576;
  const ctx = c.getContext("2d");
  if (!ctx) return c;
  const W = 1024;
  const H = 576;
  const horizon = 296;

  const sky = ctx.createLinearGradient(0, 0, 0, horizon);
  sky.addColorStop(0, "#a9c6e8");
  sky.addColorStop(0.45, "#d7e2ec");
  sky.addColorStop(0.78, "#f0dcb4");
  sky.addColorStop(1, "#f6c384");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, horizon);

  // Sun glow + disc.
  const sunX = 648;
  const glow = ctx.createRadialGradient(sunX, horizon, 8, sunX, horizon, 240);
  glow.addColorStop(0, "rgba(255, 238, 196, 0.85)");
  glow.addColorStop(0.35, "rgba(255, 214, 150, 0.35)");
  glow.addColorStop(1, "rgba(255, 214, 150, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(sunX - 260, horizon - 220, 520, 240);
  ctx.fillStyle = "#fff1cf";
  ctx.beginPath();
  ctx.arc(sunX, horizon - 6, 40, 0, Math.PI * 2);
  ctx.fill();

  // Thin cloud bands.
  ctx.fillStyle = "rgba(255, 250, 240, 0.35)";
  for (const [y, hgt, x0, x1] of [
    [64, 7, 90, 430],
    [118, 5, 520, 900],
    [176, 6, 180, 560],
  ] as const) {
    ctx.beginPath();
    ctx.ellipse((x0 + x1) / 2, y, (x1 - x0) / 2, hgt, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const sea = ctx.createLinearGradient(0, horizon, 0, H);
  sea.addColorStop(0, "#3a6db4");
  sea.addColorStop(0.1, "#24579e");
  sea.addColorStop(0.55, "#143d7d");
  sea.addColorStop(1, "#08234e");
  ctx.fillStyle = sea;
  ctx.fillRect(0, horizon, W, H - horizon);

  // Sun reflection path: soft dashes widening and fading with depth.
  for (let i = 0; i < 46; i++) {
    const y = horizon + 8 + i * 5.9;
    const w = 34 + i * 3.4 + ((i * 37) % 15);
    const alpha = Math.max(0, 0.42 - i * 0.008);
    ctx.fillStyle = `rgba(255, 228, 178, ${alpha.toFixed(3)})`;
    ctx.beginPath();
    ctx.ellipse(sunX + ((i * 29) % 13) - 6, y, w / 2, 1.7, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // Ambient sparkle across the sea.
  ctx.fillStyle = "rgba(214, 232, 255, 0.5)";
  for (let i = 0; i < 180; i++) {
    const x = (i * 173) % W;
    const y = horizon + 6 + ((i * 97) % (H - horizon - 12));
    ctx.fillRect(x, y, 5 + (i % 4) * 3, 1.4);
  }
  // Horizon light + gentle vignette.
  ctx.fillStyle = "rgba(255, 244, 214, 0.85)";
  ctx.fillRect(0, horizon - 1, W, 2);
  const vig = ctx.createRadialGradient(W / 2, H / 2, H * 0.42, W / 2, H / 2, H * 0.95);
  vig.addColorStop(0, "rgba(0,0,0,0)");
  vig.addColorStop(1, "rgba(2,8,20,0.28)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);
  return c;
}

function makeScreenTexture(): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(paintScreenCanvas());
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Soft elliptical contact-shadow alpha texture (no hard-edged plane). */
function makeShadowTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext("2d");
  if (ctx) {
    const g = ctx.createRadialGradient(128, 64, 4, 128, 64, 120);
    g.addColorStop(0, "rgba(0,0,0,0.92)");
    g.addColorStop(0.55, "rgba(0,0,0,0.45)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 128);
  }
  return new THREE.CanvasTexture(c);
}

function rboxGeo(w: number, h: number, d: number, r: number): THREE.BufferGeometry {
  return RoundedBox ? new RoundedBox(w, h, d, 3, r) : new THREE.BoxGeometry(w, h, d);
}

function rbox(w: number, h: number, d: number, r: number, mat: THREE.Material): THREE.Mesh {
  return new THREE.Mesh(rboxGeo(w, h, d, r), mat);
}

export async function init(canvas: HTMLCanvasElement | OffscreenCanvas, artwork?: HTMLImageElement | ImageBitmap): Promise<void> {
  disposed = false;
  domElement = canvas;

  // Optional enhancements; failures fall back to plain boxes / lights only.
  const [rbMod, reMod] = await Promise.all([
    loadOptional(() => import("three/examples/jsm/geometries/RoundedBoxGeometry.js")),
    loadOptional(() => import("three/examples/jsm/environments/RoomEnvironment.js")),
  ]);
  RoundedBox = rbMod?.RoundedBoxGeometry ?? null;
  RoomEnv = reMod?.RoomEnvironment ?? null;
  if (disposed || domElement !== canvas) return;

  renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio || 1, 1.5));
  const w = ("clientWidth" in canvas ? canvas.clientWidth : canvas.width) || 1;
  const h = ("clientHeight" in canvas ? canvas.clientHeight : canvas.height) || 1;
  renderer.setSize(w, h, false);
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  scene = new THREE.Scene();

  // Studio reflections (MOTION.md: studio map at 0.65 intensity). Guarded:
  // PMREM compilation is the most driver-sensitive step in init and must
  // never abort scene construction.
  if (RoomEnv) {
    try {
      const pmrem = new THREE.PMREMGenerator(renderer);
      const studio = new RoomEnv();
      reflections = pmrem.fromScene(studio, 0.04);
      studio.dispose();
      scene.environment = reflections.texture;
      scene.environmentIntensity = artwork ? 1.05 : 0.65;
      pmrem.dispose();
    } catch (err) {
      console.warn("[Limra TV] Environment reflections unavailable; continuing with studio lights.", err);
    }
  }

  camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 12);
  camera.position.set(0.04, 0.13, 2.28);
  camera.lookAt(0, 0, 0);

  rootGroup = new THREE.Group();
  scene.add(rootGroup);

  // ---- Lighting in world space (relative intensities 1 / .65 / .22) ----
  scene.add(new THREE.AmbientLight(0xffffff, 0.22));

  const lightKey = new THREE.DirectionalLight(0xffffff, 1.15);
  lightKey.position.set(-3, 4, 3);
  lightKey.lookAt(0, 0, 0);
  scene.add(lightKey);

  const lightRim = new THREE.DirectionalLight(0x91b5ff, 0.75);
  lightRim.position.set(3, 2, -2);
  lightRim.lookAt(0, 0, 0);
  scene.add(lightRim);

  const lightFill = new THREE.DirectionalLight(0xffffff, 0.28);
  lightFill.position.set(0, 1, 4);
  lightFill.lookAt(0, 0, 0);
  scene.add(lightFill);

  // ---- Materials ----
  const shellMat = new THREE.MeshStandardMaterial({
    color: 0x272e37,
    roughness: 0.42,
    metalness: 0.18,
    envMapIntensity: 0.7,
  });
  const shellInnerMat = new THREE.MeshStandardMaterial({
    color: 0x171c23,
    roughness: 0.6,
    metalness: 0.1,
    envMapIntensity: 0.4,
  });
  trayMat = new THREE.MeshStandardMaterial({
    color: 0x454f5a,
    roughness: 0.48,
    metalness: 0.55,
    emissive: 0xcfe0ff,
    emissiveIntensity: 0,
    envMapIntensity: 0.7,
  });
  ledMat = new THREE.MeshStandardMaterial({
    color: 0xe8efff,
    roughness: 0.35,
    metalness: 0.0,
    emissive: 0xa9c4ff,
    emissiveIntensity: 0,
    envMapIntensity: 0.5,
  });
  const diffuserMat = new THREE.MeshStandardMaterial({
    color: 0xe9edf1,
    roughness: 0.72,
    metalness: 0.0,
    envMapIntensity: 0.45,
  });
  const frameMat = new THREE.MeshStandardMaterial({
    color: 0x9aa5b1,
    roughness: 0.35,
    metalness: 0.8,
    envMapIntensity: 0.9,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: 0x828d9b,
    roughness: 0.28,
    metalness: 0.85,
    envMapIntensity: 1.0,
  });
  const pcbMat = new THREE.MeshStandardMaterial({
    color: 0x1d242c,
    roughness: 0.55,
    metalness: 0.3,
    envMapIntensity: 0.5,
  });
  const glassSheenMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.08,
    metalness: 0,
    transparent: true,
    opacity: 0.1,
    clearcoat: 1,
    clearcoatRoughness: 0.12,
    envMapIntensity: 1.4,
    depthWrite: false,
  });

  // ---- Rear shell: beveled body, recessed back panel, twin feet ----
  const rearGroup = new THREE.Group();
  rearGroup.add(rbox(1.2, 0.69, 0.038, 0.012, shellMat));
  const backPanel = rbox(1.1, 0.59, 0.006, 0.008, shellInnerMat);
  backPanel.position.z = -0.021;
  rearGroup.add(backPanel);
  // Vent slits along the top rear edge.
  const ventGeo = new THREE.BoxGeometry(0.05, 0.004, 0.002);
  const vents = new THREE.InstancedMesh(ventGeo, pcbMat, 16);
  {
    const m = new THREE.Matrix4();
    for (let i = 0; i < 16; i++) {
      m.setPosition(-0.45 + i * 0.06, 0.3, -0.0245);
      vents.setMatrixAt(i, m);
    }
    vents.instanceMatrix.needsUpdate = true;
  }
  rearGroup.add(vents);
  const footGeo = rboxGeo(0.2, 0.028, 0.085, 0.008);
  for (const fx of [-0.42, 0.42]) {
    const foot = new THREE.Mesh(footGeo, shellMat);
    foot.position.set(fx, -0.358, -0.002);
    rearGroup.add(foot);
    const pad = rbox(0.16, 0.006, 0.06, 0.002, pcbMat);
    pad.position.set(fx, -0.374, -0.002);
    rearGroup.add(pad);
  }
  layers.rear = rearGroup;
  rootGroup.add(rearGroup);

  // ---- LED tray: beveled plate, instanced lenses, driver strip, hairline ----
  const trayGroup = new THREE.Group();
  trayGroup.add(rbox(1.18, 0.67, 0.01, 0.006, trayMat));
  const ledGeo = new THREE.SphereGeometry(0.009, 10, 8);
  ledGeo.scale(1, 0.72, 0.45);
  const leds = new THREE.InstancedMesh(ledGeo, ledMat, 12 * 7);
  {
    const m = new THREE.Matrix4();
    let k = 0;
    for (let i = 0; i < 12; i++) {
      for (let j = 0; j < 7; j++) {
        m.setPosition(-0.53 + i * 0.096, -0.28 + j * 0.093, 0.007);
        leds.setMatrixAt(k++, m);
      }
    }
    leds.instanceMatrix.needsUpdate = true;
  }
  trayGroup.add(leds);
  // Driver board strip along the lower edge with small components.
  const driver = rbox(1.05, 0.028, 0.006, 0.003, pcbMat);
  driver.position.set(0, -0.305, 0.008);
  trayGroup.add(driver);
  const chipGeo = new THREE.BoxGeometry(0.018, 0.01, 0.004);
  const chips = new THREE.InstancedMesh(chipGeo, frameMat, 14);
  {
    const m = new THREE.Matrix4();
    for (let i = 0; i < 14; i++) {
      m.setPosition(-0.46 + i * 0.071, -0.305, 0.013);
      chips.setMatrixAt(i, m);
    }
    chips.instanceMatrix.needsUpdate = true;
  }
  trayGroup.add(chips);

  const hairGeo = new THREE.BoxGeometry(1.16, 0.004, 0.002);
  hairGeo.translate(0.58, 0, 0);
  hairline = new THREE.Mesh(
    hairGeo,
    new THREE.MeshBasicMaterial({ color: 0x2456e6, transparent: true, opacity: 0 }),
  );
  hairline.position.set(-0.58, -0.328, 0.009);
  hairline.visible = false;
  trayGroup.add(hairline);
  layers.tray = trayGroup;
  rootGroup.add(trayGroup);

  // ---- Diffuser with aluminium retaining frame ----
  const diffuserGroup = new THREE.Group();
  diffuserGroup.add(rbox(1.176, 0.666, 0.005, 0.004, diffuserMat));
  const dFrameH = new THREE.BoxGeometry(1.19, 0.016, 0.007);
  const dFrameV = new THREE.BoxGeometry(0.016, 0.679, 0.007);
  for (const fy of [-0.3315, 0.3315]) {
    const bar = new THREE.Mesh(dFrameH, frameMat);
    bar.position.y = fy;
    diffuserGroup.add(bar);
  }
  for (const fx of [-0.587, 0.587]) {
    const bar = new THREE.Mesh(dFrameV, frameMat);
    bar.position.x = fx;
    diffuserGroup.add(bar);
  }
  layers.diffuser = diffuserGroup;
  rootGroup.add(diffuserGroup);

  // ---- LCD: backplate, picture face, glass sheen ----
  const lcdGroup = new THREE.Group();
  lcdGroup.add(rbox(1.176, 0.666, 0.006, 0.004, shellInnerMat));
  const screen = artwork ? new THREE.Texture(artwork) : makeScreenTexture();
  screen.colorSpace = THREE.SRGBColorSpace;
  screen.needsUpdate = true;
  screenUniforms = {
    uMap: { value: screen },
    uReveal: { value: 0 },
  };
  const screenShader = new THREE.ShaderMaterial({
    uniforms: screenUniforms,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D uMap;
      uniform float uReveal;
      varying vec2 vUv;
      void main() {
        vec3 tex = texture2D(uMap, vUv).rgb;
        float edge = uReveal * 1.19 - 0.18;
        float m = smoothstep(edge, edge + 0.175, vUv.x);
        float reflection = smoothstep(0.55, 1.4, vUv.y - 0.5 * vUv.x);
        vec3 glass = vec3(.003,.005,.009) + reflection * .044;
        gl_FragColor = vec4(mix(tex, glass, m), 1.0);
        #include <colorspace_fragment>
      }`,
  });
  const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.16, 0.65), screenShader);
  screenMesh.position.z = 0.004;
  lcdGroup.add(screenMesh);
  const sheen = new THREE.Mesh(new THREE.PlaneGeometry(1.16, 0.65), glassSheenMat);
  sheen.position.z = 0.006;
  lcdGroup.add(sheen);
  layers.lcd = lcdGroup;
  rootGroup.add(lcdGroup);

  // ---- Hollow front trim: beveled bars, aperture 1.16 x 0.65 ----
  const trimGroup = new THREE.Group();
  const topBar = rbox(1.2, 0.022, 0.007, 0.003, trimMat);
  topBar.position.y = 0.334;
  const bottomBar = rbox(1.2, 0.022, 0.007, 0.003, trimMat);
  bottomBar.position.y = -0.334;
  const leftBar = rbox(0.022, 0.646, 0.007, 0.003, trimMat);
  leftBar.position.x = -0.589;
  const rightBar = rbox(0.022, 0.646, 0.007, 0.003, trimMat);
  rightBar.position.x = 0.589;
  trimGroup.add(topBar, bottomBar, leftBar, rightBar);
  layers.trim = trimGroup;
  rootGroup.add(trimGroup);

  // The white Home stage supplies a soft floor shadow outside the WebGL viewport.
  if (artwork) return;
  // ---- Soft contact shadow beneath the feet ----
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.55, 0.5),
    new THREE.MeshBasicMaterial({ map: makeShadowTexture(), transparent: true, opacity: 0.26, depthWrite: false }),
  );
  shadow.position.set(0, -0.378, -0.01);
  shadow.rotation.x = -Math.PI / 2;
  rootGroup.add(shadow);
}
