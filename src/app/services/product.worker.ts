// One worker owns one approaching product. Termination releases its GPU context.
import { samplePose } from "@/lib/tvPose";

type Frame = { width: number; height: number; progress: number };
type Init = { canvas: OffscreenCanvas; id: "tv" | "laptop" };

async function prepare({ canvas, id }: Init) {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true, failIfMajorPerformanceCaveat: true });
  if (!gl) throw new Error("WebGL unavailable");
  const debug = gl.getExtension("WEBGL_debug_renderer_info");
  if (debug && /swiftshader|llvmpipe|software rasterizer/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL))) {
    throw new Error("Hardware acceleration unavailable");
  }
  canvas.addEventListener("webglcontextlost", () => postMessage("fallback"));
  const tv = id === "tv";
  const response = await fetch(tv ? "/porcelain/wave.webp" : "/laptop/aurora.webp");
  const image = await createImageBitmap(await response.blob(), tv ? { imageOrientation: "flipY" } : {});
  if (tv) {
    const model = await import("@/lib/tvScene");
    await model.init(canvas, image);
    return ({ width, height, progress }: Frame) => {
      if (width !== canvas.width || height !== canvas.height) model.resize(width, height);
      const pose = samplePose(100);
      pose.rotation[1] = -24 + 31 * progress;
      pose.scale = 1.23 + .06 * progress;
      pose.img = Math.min(1, progress * 1.75);
      model.draw(pose);
    };
  }
  const { createLaptop } = await import("@/lib/laptopScene");
  const laptop = createLaptop(canvas, image, true);
  return ({ width, progress }: Frame) => {
    laptop.resize(width);
    laptop.draw(.12 + .66 * progress, "display", 0);
  };
}

self.onmessage = async ({ data }: MessageEvent<Init>) => {
  try {
    const paint = await prepare(data);
    self.onmessage = ({ data }: MessageEvent<Frame>) => {
      paint(data);
      postMessage("drawn");
    };
    postMessage("ready");
  } catch {
    postMessage("fallback");
  }
};
