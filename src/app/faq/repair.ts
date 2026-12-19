import * as T from "three";
import { createLaptopRig, ramp, shell } from "@/lib/laptopScene";
import { handset } from "@/lib/repairJourney";

export async function loadRepair() {
  const [wallpaper, board, photo] = await Promise.all(["aurora", "inside", "power"].map(async name => {
    const image = new Image();
    image.src = "/laptop/" + name + ".webp";
    await image.decode();
    return image;
  }));
  return (canvas: HTMLCanvasElement) => {
    const laptop = createLaptopRig(canvas, wallpaper, true, 7.26);
    const { scene, body, metal, black, led, pixels, map, mount } = laptop.rig;
    const message = handset(laptop.rig, photo);
    const bounce = new T.DirectionalLight(0xe4f1ff, 1.6);
    bounce.position.set(-3, -4, 2);
    scene.add(bounce);
    const inside = new T.MeshBasicMaterial({ map: map(board), transparent: true });
    const circuit = mount(body, new T.PlaneGeometry(3.18, 2.1), inside, 0, -.114, 0);
    circuit.rotation.x = Math.PI / 2;
    const plate = mount(body, shell(3.18, 2.1, .027, .13), metal, 0, -.13, 0);
    const bolts = new T.Group();
    body.add(bolts);
    for (const x of [-1.34, 1.34]) {
      for (const z of [-.86, .86]) {
        mount(plate, new T.CylinderGeometry(.079,.079,.024,24),black,x,-.018,z);
        mount(bolts, new T.CylinderGeometry(.032,.032,.22,16),metal,x,0,z);
        mount(bolts, new T.CylinderGeometry(.068,.068,.047,24),black,x,-.11,z);
        mount(bolts, new T.BoxGeometry(.086,.006,.016),metal,x,-.134,z);
      }
    }
    return {
      resize: laptop.resize,
      dispose: laptop.dispose,
      draw(t: number) {
        const reply = ramp(t,0,1);
        const inspect = ramp(t,1,1.92) - ramp(t,2.13,2.84);
        const split = ramp(t,1.44,1.99) - ramp(t,2.06,2.58);
        const ready = ramp(t,2.55,3);
        const turn = ramp(t,1,1.6);
        const hinge = .25 + .39*reply - .64*turn + .64*ready;
        laptop.draw(hinge, "display", t-1, () => {
          const phone = message(t);
          phone.position.x -= .88 + .46*turn;
          body.scale.setScalar(1.02 - .17*inspect + .01*ready);
          body.position.x = 1.03 - 1.03*turn + 1.58*split;
          body.position.y += .07*inspect - .113*split;
          body.rotation.x -= 1.52*inspect;
          body.rotation.y = -.45 + .23*reply + .475*inspect - .18*ready;
          body.rotation.z = .07*inspect;
          plate.position.set(-3.08*split,-.13-1.36*split,0);
          plate.rotation.z = -.18*split;
          circuit.position.set(-1.06*split,-.114-.6*split,0);
          bolts.visible = split > .02;
          bolts.position.set(-3.08*split,-.18-1.98*split,-.09*split);
          bolts.rotation.z = plate.rotation.z;
          pixels.color.setScalar(.004+.996*ramp(ready,.55,.95));
          led.color.setHex(ready > .7 ? 0x90f1ff : 0x151820);
        });
      },
    };
  };
}
