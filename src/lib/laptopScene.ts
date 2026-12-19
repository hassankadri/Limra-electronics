import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { alloy, display, keyboard, keyLayout, surface } from "./laptopTextures";
import type { LaptopFault } from "@/data/laptopFaults";

export function ramp(value: number, from: number, to: number) {
  const t = THREE.MathUtils.clamp((value - from) / (to - from), 0, 1);
  return t * t * (3 - 2 * t);
}

// A 320 × 212 mm enclosure. One scene unit is 100 mm. Independent corner
// and edge radii keep the lid thin while rounding its plan-view silhouette.
export function shell(width: number, depth: number, height: number, radius: number) {
  const edge = Math.min(.009, height * .22);
  const x = width / 2 - edge;
  const y = depth / 2 - edge;
  const outline = new THREE.Shape();
  outline.moveTo(-x + radius, -y);
  outline.lineTo(x - radius, -y);
  outline.quadraticCurveTo(x, -y, x, -y + radius);
  outline.lineTo(x, y - radius);
  outline.quadraticCurveTo(x, y, x - radius, y);
  outline.lineTo(-x + radius, y);
  outline.quadraticCurveTo(-x, y, -x, y - radius);
  outline.lineTo(-x, -y + radius);
  outline.quadraticCurveTo(-x, -y, -x + radius, -y);
  const geometry = new THREE.ExtrudeGeometry(outline, {
    depth: height - 2 * edge, bevelSize: edge, bevelThickness: edge, bevelSegments: 3, curveSegments: 8,
  });
  geometry.center();
  const { position, uv } = geometry.attributes;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, position.getX(i) / width + .5, position.getY(i) / depth + .5);
  }
  return geometry.rotateX(-Math.PI / 2);
}

export function createLaptop(canvas: HTMLCanvasElement | OffscreenCanvas, image: HTMLImageElement | ImageBitmap, silver = false) {
  const { resize, draw, dispose } = createLaptopRig(canvas, image, silver);
  return { resize, draw, dispose };
}

export function createLaptopRig(canvas: HTMLCanvasElement | OffscreenCanvas, image: HTMLImageElement | ImageBitmap, silver = false, frameWidth = 4.1) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-frameWidth / 2, frameWidth / 2, 1.65, -1.65, .1, 20);
  camera.position.z = 7;
  const body = new THREE.Group();
  const hinge = new THREE.Group();
  scene.add(body);
  body.add(hinge);
  hinge.position.set(0, .034, -1.034);

  const textures: THREE.Texture[] = [];
  function map(source: HTMLCanvasElement | OffscreenCanvas | HTMLImageElement) {
    const texture = new THREE.CanvasTexture(source);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    textures.push(texture);
    return texture;
  }
  function mount(parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material,
    x: number, y: number, z: number) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }
  const metal = new THREE.MeshPhongMaterial({ map: map(alloy(silver)), specular: silver ? 0x999999 : 0x879bb6, shininess: 52 });
  const satin = new THREE.MeshPhongMaterial({ color: silver ? 0x989ba0 : 0x596677, specular: 0xc0d6ec, shininess: 28 });
  const rim = new THREE.MeshPhongMaterial({ color: 0xbccde2, specular: 0xffffff, shininess: 45 });
  const black = new THREE.MeshPhongMaterial({ color: 0x090b10, specular: 0x202331, shininess: 28 });
  const charcoal = new THREE.MeshBasicMaterial({ color: 0x07090d });
  mount(body, shell(3.19, 2.11, .043, .133), black, 0, -.09, 0);
  mount(body, shell(3.2, 2.12, .093, .13), satin, 0, -.05, 0);
  mount(body, shell(3.2, 2.12, .008, .13), rim, 0, -.006, 0);
  mount(body, shell(3.194, 2.114, .007, .129), metal, 0, -.002, 0);
  // Front finger recess and side sockets.
  mount(body, new RoundedBoxGeometry(.64, .036, .024, 3, .012), black, 0, -.014, 1.05);
  for (const side of [-1, 1]) {
    for (const z of [-.7, -.46]) {
      mount(body, shell(.046, .129, .006, .018), rim, 1.599 * side, -.048, z).rotation.z = Math.PI / 2;
      mount(body, shell(.035, .118, .006, .014), charcoal, 1.601 * side, -.048, z).rotation.z = Math.PI / 2;
      mount(body, new THREE.BoxGeometry(.005, .006, .073), satin, 1.603 * side, -.048, z);
    }
    mount(body, new THREE.CylinderGeometry(.038, .038, .48, 28), black, side * 1.02, .012, -1.011).rotation.z = Math.PI / 2;
  }
  const led = new THREE.MeshBasicMaterial();
  mount(body, new THREE.SphereGeometry(.009, 12, 8), led, 1.39, -.048, 1.06);
  mount(body, shell(2.67, 1.09, .011, .052), charcoal, 0, .002, -.33);
  mount(body, shell(1.21, .66, .007, .04), black, 0, .002, .63);
  mount(body, shell(1.195, .645, .007, .038), satin, 0, .004, .63);

  const keys = keyLayout();
  const keyCaps = new THREE.InstancedMesh(new RoundedBoxGeometry(1, .014, 1, 1, .005), black, keys.length);
  keys.forEach(({ x, y, w, h }, i) => {
    const matrix = new THREE.Matrix4().makeScale(w / 500, 1, h / 500);
    matrix.setPosition((x + w / 2 - 800) / 500, .013, (y + h / 2 - 530) / 500);
    keyCaps.setMatrixAt(i, matrix);
  });
  body.add(keyCaps);
  const legends = surface(1600, 1060);
  const keyMap = map(legends.canvas);
  const keyMaterial = new THREE.MeshBasicMaterial({ map: keyMap, transparent: true, depthWrite: false });
  mount(body, new THREE.PlaneGeometry(3.2, 2.12), keyMaterial, 0, .0205, 0).rotation.x = -Math.PI / 2;

  mount(hinge, shell(3.196, 2.092, .043, .13), metal, 0, .021, 1.046);
  mount(hinge, shell(3.19, 2.085, .009, .13), rim, 0, .001, 1.046);
  mount(hinge, shell(3.171, 2.07, .009, .12), black, 0, -.005, 1.046);
  const screen = surface(1280, 800);
  const screenMap = map(screen.canvas);
  const pixels = new THREE.MeshBasicMaterial({ map: screenMap });
  mount(hinge, new THREE.PlaneGeometry(3.045, 1.903), pixels, 0, -.011, 1.068).rotation.x = Math.PI / 2;
  mount(hinge, new THREE.CylinderGeometry(.016, .016, .004, 24), black, 0, -.011, 2.052);
  mount(hinge, new THREE.CylinderGeometry(.006, .006, .004, 16), satin, 0, -.014, 2.052);

  scene.add(new THREE.HemisphereLight(0xf2f7ff, 0x475c7a, 1.25));
  function lamp(colour: number, intensity: number, x: number, y: number, z: number) {
    const light = new THREE.DirectionalLight(colour, intensity);
    light.position.set(x, y, z);
    scene.add(light);
    return light;
  }
  lamp(0xf6faff, 1.8, -5, 4, 2);
  lamp(silver ? 0xfff9f3 : 0x629bff, 2.4, 2, 2, -4);
  const strip = lamp(0xc3e3ff, 1.25, 2, 4, -2);
  let lastMode = "";
  let width = 0;
  // Optional stage direction runs after the standard hinge pose, before rendering.
  const rig = { scene, body, pixels, led, metal, rim, black, map, mount };
  return {
    rig,
    resize(cssWidth: number) {
      const ratio = Math.min(globalThis.devicePixelRatio || 1, globalThis.innerWidth < 800 ? 1.25 : 1.5);
      const next = Math.min(1600, Math.round(cssWidth * ratio));
      if (!next || width === next) return;
      width = next;
      renderer.setSize(width, Math.round(width * 3.3 / frameWidth), false);
    },
    draw(progress: number, fault: LaptopFault["id"], pointer: number, direct?: () => void) {
      const open = ramp(progress, 0, .64);
      const inspect = ramp(progress, .6, .86);
      const angle = open * 1.855;
      const mode = progress < .86 ? "awake" : fault;
      if (mode !== lastMode) {
        display(screen, image, mode);
        keyboard(legends, mode);
        screenMap.needsUpdate = keyMap.needsUpdate = true;
        lastMode = mode;
      }
      const dim = fault === "power" ? 1 - ramp(progress, .70, .86) : 1;
      pixels.color.setScalar(ramp(open, .38, .95) * dim + (mode === "power" ? 1 : 0));
      led.color.setHex(mode === "power" ? 0x10141d : mode === "battery" ? 0xff9e47 : 0x85f6ff);
      hinge.rotation.x = -angle;
      const clearance = ramp(open, 0, .06);
      hinge.position.y = .017 + .017 * clearance;
      keyCaps.visible = clearance > 0;
      keyMaterial.visible = clearance > 0;
      const pitch = .28 + .27 * Math.sin(Math.PI * open) - .12 * open + .12 * inspect;
      const yaw = .48 - .88 * open + .4 * inspect + pointer * .075 * (1 - inspect);
      body.rotation.set(pitch, yaw, 0);
      // Keep the front lip and top of the raised lid balanced around the optical centre.
      const top = Math.sin(angle) * 2.092 * Math.cos(pitch)
        + (1.034 - Math.cos(angle) * 2.092) * Math.sin(pitch) * Math.cos(yaw);
      const bottom = -1.06 * Math.sin(pitch) * Math.cos(yaw) - .11;
      body.position.y = -(Math.max(top, -bottom) + bottom) * .5;
      strip.position.x = 1.5 + pointer * 1.8 - open * 4;
      direct?.();
      renderer.render(scene, camera);
    },
    dispose() {
      const materials = new Set<THREE.Material>();
      scene.traverse(object => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          materials.add(object.material);
          if (object instanceof THREE.InstancedMesh) object.dispose();
        }
      });
      materials.forEach(material => material.dispose());
      textures.forEach(texture => texture.dispose());
      renderer.dispose();
    },
  };
}

