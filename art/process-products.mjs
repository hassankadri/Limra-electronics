import sharp from "sharp";
import { mkdir, stat } from "node:fs/promises";

const ids = [
  "tv",
  "refrigerator",
  "microwave",
  "washing-machine",
  "air-conditioner",
  "projector",
  "home-theatre",
];

await mkdir("public/products", { recursive: true });

for (const id of ids) {
  for (const suffix of ["", "-detail"]) {
    const src = `art/products-raw/${id}${suffix}.png`;
    const dst = `public/products/${id}${suffix}.webp`;
    const info = await sharp(src).webp({ quality: 82, alphaQuality: 90, effort: 5 }).toFile(dst);
    const size = (await stat(dst)).size;
    console.log(`${dst} ${info.width}x${info.height} ${(size / 1024).toFixed(1)}KB`);
  }
}
