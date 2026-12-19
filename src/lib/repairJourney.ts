import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { createLaptopRig, ramp, shell } from "./laptopScene";
import { surface } from "./laptopTextures";

type Rig = ReturnType<typeof createLaptopRig>["rig"];

// An illustrative exchange. Keep it inside the phone and out of the live UI.
export function handset({ scene, mount, rim, black, metal, map }: Rig, photo: HTMLImageElement) {
  const phone = new THREE.Group();
  scene.add(phone);
  const ctx = surface(640, 1336);
  function paint() {
    ctx.fillStyle = "#f5f7fb";
    ctx.fillRect(0, 0, 640, 1336);
    function panel(x: number, y: number, w: number, h: number, r: number, color: string) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, r);
      ctx.fill();
    }
    function text(label: string, x: number, y: number, size = 40, color = "#14171d") {
      ctx.fillStyle = color;
      ctx.font = `650 ${size}px Limra, Arial`;
      ctx.fillText(label, x, y);
    }
    panel(0, 0, 640, 302, 0, "#fff");
    panel(215, 18, 210, 52, 26, "#080a0f");
    panel(381, 31, 26, 26, 13, "#171d2b");
    panel(389, 35, 8, 8, 4, "#455e7c");
    ctx.strokeStyle = "#0066cc";
    ctx.lineWidth = 14;
    ctx.lineCap = "round";
    for (const [i, h] of [32, 60, 76, 40].entries()) {
      const x = 283 + i * 25;
      ctx.beginPath();
      ctx.moveTo(x - h / 4, 150 + h / 2);
      ctx.lineTo(x + h / 4, 150 - h / 2);
      ctx.stroke();
    }
    ctx.textAlign = "center";
    text("Limra Electronics", 320, 259, 43);
    ctx.textAlign = "left";
    panel(173, 353, 427, 330, 40, "#fff");
    ctx.drawImage(photo, 180, 359, 413, 314);
    panel(116, 706, 484, 152, 42, "#0066cc");
    text("My laptop won’t", 150, 768, 43, "white");
    text("switch on.", 150, 822, 43, "white");
    panel(40, 1169, 560, 87, 44, "#fff");
    text("Message", 78, 1226, 34, "#64707f");
    panel(215, 1302, 210, 11, 6, "#181b21");
  }

  paint();
  const glass = new THREE.MeshBasicMaterial({ map: map(ctx.canvas) });
  const edge = new THREE.MeshPhongMaterial({ color: 0x59616e, specular: 0xffffff, shininess: 75 });
  // Radiused milled edge, polished lip, glass surround and inset active display.
  for (const [inset, depth, z, material] of [
    [0, .151, 0, metal], [.005, .012, .071, rim],
    [.019, .013, .081, black], [.091, .006, .09, glass],
  ] as const) {
    mount(phone, shell(1.414 - inset, 2.858 - inset, depth, .233 - inset / 2),
      material, 0, 0, z).rotation.x = Math.PI / 2;
  }
  for (const [side, y, length] of [[1, .33, .32], [-1, .5, .23], [-1, .19, .23]]) {
    mount(phone, new RoundedBoxGeometry(.035, length, .061, 3, .014), edge, side * .71, y, 0);
  }

  // Keep the display texture resident. Only the small reply moves during the exchange.
  const bubble = surface(544, 152);
  bubble.fillStyle = "#e1e6ed";
  bubble.beginPath();
  bubble.roundRect(0, 0, 544, 152, 42);
  bubble.fill();
  bubble.fillStyle = "#14171d";
  bubble.font = "650 42px Limra, Arial";
  bubble.fillText("Does the charging", 31, 63);
  bubble.fillText("light come on?", 31, 116);
  const answer = new THREE.MeshBasicMaterial({ map: map(bubble.canvas), transparent: true });
  const reply = mount(phone, new THREE.PlaneGeometry(1.125, .315), answer, -.023, -.63, .094);

  return (t: number) => {
    answer.opacity = ramp(t, .44, .8);
    reply.position.y = -.73 + .1 * answer.opacity;
    const discuss = ramp(t, 0, 1.28);
    // Turn edge-on to clear the near corner, then pass behind the chassis.
    const leave = ramp(t, 1.07, 1.48);
    const behind = ramp(t, 1.47, 1.82);
    phone.visible = behind < 1;
    phone.scale.setScalar(.946 + discuss * .06 - leave * .62);
    phone.rotation.set(-.085 + leave * .1, .36 - discuss * .48 + leave * 1.63,
      -.115 + discuss * .18 - 1.62 * ramp(t, 1.45, 1.59), "ZXY");
    phone.position.set(-.934 + discuss * .22 - leave * .72 + behind * 1.46,
      .01 + .08 * Math.sin(t * 3), 3 - 5 * ramp(t, 1.31, 1.58));
    return phone;
  };
}

export function createJourney(canvas: HTMLCanvasElement, wallpaper: HTMLImageElement,
  board: HTMLImageElement, photo: HTMLImageElement) {
  const laptop = createLaptopRig(canvas, wallpaper, true);
  const { body, map, mount, metal, black, pixels, led } = laptop.rig;
  const movePhone = handset(laptop.rig, photo);
  const bounce = new THREE.DirectionalLight(0xfffaf3, 1.35);
  bounce.position.set(-2, -4, 2);
  laptop.rig.scene.add(bounce);
  const interior = new THREE.MeshBasicMaterial({ map: map(board), transparent: true });
  mount(body, new THREE.PlaneGeometry(3.19, 2.11), interior, 0, -.114, 0).rotation.x = Math.PI / 2;
  const plate = mount(body, shell(3.18, 2.1, .027, .13), metal, 0, -.13, 0);
  for (const x of [-1.32, 1.32]) {
    for (const z of [-.85, .85]) {
      mount(plate, new THREE.CylinderGeometry(.085, .085, .022, 28), black, x, -.016, z);
    }
  }

  return {
    resize: laptop.resize,
    dispose: laptop.dispose,
    draw(t: number) {
      const close = ramp(t, 1.04, 1.64);
      const inspect = ramp(t, 1.46, 1.98) - ramp(t, 2.32, 2.81);
      const lift = ramp(t, 1.67, 2.04) - ramp(t, 2.16, 2.52);
      const open = ramp(t, 2.52, 3);
      const focus = ramp(t, 1.23, 1.92);
      // The same machine stays in the shot from the first message to power-on.
      laptop.draw(.59 * (1 - close) + .65 * open, "display", Math.sin(t * 3), () => {
        movePhone(t);
        body.scale.setScalar(.745 + .23 * focus - .046 * inspect);
        body.position.x = .38 * (1 - focus);
        body.position.y += .17 * lift;
        body.rotation.x += .12 * (1 - close) - 1.46 * inspect;
        body.rotation.y = -.47 + .65 * ramp(t, 0, 1.6) - .4 * open;
        body.rotation.z = .09 * inspect + .22 * Math.sin(Math.PI * close)
          + .17 * Math.sin(Math.PI * inspect);
        plate.position.set(0, -.13 - 1.08 * lift, -.57 * lift);
        plate.rotation.x = 1.02 * lift;
        pixels.color.setScalar(.001 + .999 * ramp(open, .55, .94));
        led.color.setHex(open > .65 ? 0x90f1ff : 0x151820);
      });
    },
  };
}
