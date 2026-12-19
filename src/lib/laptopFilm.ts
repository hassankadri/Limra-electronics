import { laptopFaults, type LaptopFault } from "@/data/laptopFaults";

export function hasHardwareRenderer() {
  const probe = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  if (!probe) return false;
  const info = probe.getExtension("WEBGL_debug_renderer_info");
  const driver = info ? probe.getParameter(info.UNMASKED_RENDERER_WEBGL) : "";
  probe.getExtension("WEBGL_lose_context")?.loseContext();
  return !/swiftshader|llvmpipe|software rasterizer/i.test(driver);
}

async function read(name: string) {
  const image = new Image();
  image.src = "/laptop/" + name + ".webp";
  await image.decode();
  return image;
}

// Software rasterizers replay the same 3D shot. Each WebP packs eight poses
// in two rows. The final pose aligns with the separate fault renders.
export async function createFilm(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d")!;
  const [sheets, examples] = await Promise.all([
    Promise.all(Array.from({ length: 8 }, (_, i) => read("film/" + i))),
    Promise.all(laptopFaults.map(item => read(item.id))),
  ]);
  const width = sheets[0].width / 4;
  const height = sheets[0].height / 2;
  return {
    resize() {
      if (canvas.width === width) return;
      canvas.width = width;
      canvas.height = height;
    },
    draw(progress: number, fault: LaptopFault["id"]) {
      const frame = Math.min(63, Math.round(progress / .86 * 63));
      const blend = Math.max(0, Math.min(1, (progress - .86) / .09));
      context.clearRect(0, 0, width, height);
      if (blend < 1) {
        const sheet = sheets[Math.floor(frame / 8)];
        const x = frame % 4 * width;
        const y = Math.floor(frame % 8 / 4) * height;
        context.drawImage(sheet, x, y, width, height, 0, 0, width, height);
      }
      if (blend > 0) {
        context.globalAlpha = blend;
        context.drawImage(examples[laptopFaults.findIndex(item => item.id === fault)], 0, 0, width, height);
        context.globalAlpha = 1;
      }
    },
    dispose() {
      sheets.length = 0;
      examples.length = 0;
      canvas.width = 1;
    },
  };
}

