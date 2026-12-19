import type { LaptopFault } from "@/data/laptopFaults";

type Surface = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;
type Mode = LaptopFault["id"] | "awake";

export function surface(width: number, height: number): Surface {
  if (typeof document === "undefined") return new OffscreenCanvas(width, height).getContext("2d")!;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas.getContext("2d")!;
}

function panel(ctx: Surface, x: number, y: number, w: number, h: number, r: number, colour: string | CanvasGradient) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

// A brushed finish with broad softbox reflections and fine, low-contrast grain.
export function alloy(silver = false) {
  const ctx = surface(1280, 832);
  const band = ctx.createLinearGradient(0, 200, 1190, 740);
  const stops: [number, string][] = silver
    ? [[0, "#a3a7ac"], [.28, "#d4d5d6"], [.55, "#95979b"], [.84, "#686a6e"], [1, "#a4a6a8"]]
    : [[0, "#72829a"], [.22, "#a7b8cd"], [.5, "#677285"], [.84, "#313a4a"], [1, "#556678"]];
  for (const [at, colour] of stops) {
    band.addColorStop(at, colour);
  }
  ctx.fillStyle = band;
  ctx.fillRect(0, 0, 1280, 832);
  const grain = ctx.getImageData(0, 0, 1280, 832);
  let seed = 91;
  for (let i = 0; i < grain.data.length; i += 4) {
    seed = (seed * 16807) % 2147483647;
    const noise = (seed / 2147483647 - .5) * 11;
    for (let j = 0; j < 3; j++) grain.data[i + j] += noise;
  }
  ctx.putImageData(grain, 0, 0);
  return ctx.canvas;
}

const rows = [
  "esc F1 F2 F3 F4 F5 F6 F7 F8 F9 F10 F11 F12 ⏻",
  "~ 1 2 3 4 5 6 7 8 9 0 - = delete",
  "tab Q W E R T Y U I O P [ ] |",
  "caps A S D F G H J K L : ’ return",
  "shift Z X C V B N M , . / shift",
  "fn ctrl alt cmd _ cmd alt ◀ ▲ ▼ ▶",
];
const spans: Record<string, number> = { esc: 1.35, delete: 1.8, tab: 1.65, caps: 1.86, return: 1.94, shift: 2.35, cmd: 1.32, _: 5.5 };

// Key centres are shared by the printed legends and the raised key meshes.
export function keyLayout() {
  return rows.flatMap((row, index) => {
    const keys = row.split(" ");
    const unit = 1320 / keys.reduce((sum, key) => sum + (spans[key] ?? 1), 0);
    let x = 140;
    return keys.map(key => {
      const width = unit * (spans[key] ?? 1);
      const box = { key, x: x + 5, y: index ? 164 + (index - 1) * 94 : 102, w: width - 10, h: index ? 82 : 49 };
      x += width;
      return box;
    });
  });
}

export function keyboard(ctx: Surface, mode: Mode) {
  ctx.clearRect(0, 0, 1600, 1060);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (const { key, x, y, w, h } of keyLayout()) {
    const highlight = mode === "input" && ["A", "S", "D", "F", "J", "K"].includes(key);
    const fill = ctx.createLinearGradient(x, y, x, y + h);
    fill.addColorStop(0, highlight ? "#94daff" : "#505661");
    fill.addColorStop(.055, highlight ? "#246eea" : "#292e36");
    fill.addColorStop(1, highlight ? "#123f99" : "#101116");
    panel(ctx, x, y, w, h, 10, fill);
    ctx.font = (key.length > 1 || h < 60 ? "17px" : "25px") + " Arial";
    ctx.fillStyle = key === "⏻" && mode !== "power" ? "#8ae2ff" : "#eef3ff";
    if (key !== "_") ctx.fillText(key, x + w / 2, y + h / 2);
  }
  if (mode === "input") {
    panel(ctx, 500, 682, 600, 325, 19, "#85dfff");
    panel(ctx, 508, 690, 584, 309, 13, "#3271bc");
  }
  if (mode === "heat") {
    for (const x of [320, 1280]) {
      const heat = ctx.createRadialGradient(x, 190, 0, x, 190, 330);
      heat.addColorStop(0, "#ffde7dcf");
      heat.addColorStop(.44, "#ff4c10ab");
      heat.addColorStop(1, "#d42f0000");
      ctx.fillStyle = heat;
      ctx.fillRect(x - 330, 0, 660, 530);
    }
  }
}

export function display(ctx: Surface, image: HTMLImageElement | ImageBitmap, mode: Mode) {
  const w = ctx.canvas.width, h = ctx.canvas.height;
  ctx.drawImage(image, 0, 0, w, h);
  if (mode === "power") {
    const glass = ctx.createLinearGradient(0, 0, w, h);
    glass.addColorStop(0, "#222b39");
    glass.addColorStop(.47, "#070a10");
    glass.addColorStop(1, "#101620");
    ctx.fillStyle = glass;
    ctx.fillRect(0, 0, w, h);
  }
  if (mode === "display") {
    ctx.fillStyle = "#06070d";
    ctx.fillRect(290, 0, 230, h);
    for (let i = 0; i < 62; i++) {
      ctx.fillStyle = ["#5da6ff", "#eb80f7", "#e8faff", "#142365"][i % 4];
      ctx.fillRect(295 + (i * 79) % 263, 0, i % 5 === 0 ? 4 : 1, h);
    }
    ctx.fillStyle = "#d8ecff";
    ctx.fillRect(w * .73, 0, 3, h);
    ctx.drawImage(image, 0, image.height * .6, image.width, image.height * .08, -60, h * .67, w, h * .08);
  }
  if (mode === "battery" || mode === "speed" || mode === "heat") {
    ctx.fillStyle = "#020611aa";
    ctx.fillRect(0, 0, w, h);
    ctx.save();
    ctx.translate(w / 2, h / 2 - 42);
    ctx.textAlign = "center";
    ctx.font = "500 47px Arial";
    ctx.fillStyle = "white";
    if (mode === "battery") {
      ctx.fillText("4%  ·  Not charging", 0, 155);
      panel(ctx, -130, -68, 250, 136, 24, "white");
      panel(ctx, -119, -57, 228, 114, 15, "#081226");
      panel(ctx, 127, -22, 12, 44, 5, "white");
      panel(ctx, -109, -47, 24, 94, 8, "#ff624a");
    } else if (mode === "speed") {
      ctx.fillText("App not responding", 0, 125);
      for (let i = 0; i < 12; i++) {
        ctx.rotate(Math.PI / 6);
        panel(ctx, -7, -75, 14, 36, 7, "rgba(255,255,255," + (i + 1) / 12 + ")");
      }
    } else {
      ctx.fillText("Fan running high", 0, 150);
      for (let i = 0; i < 8; i++) {
        ctx.rotate(Math.PI / 4);
        panel(ctx, -18, -88, 36, 64, 17, "#ffc592");
      }
    }
    ctx.restore();
  }
}

