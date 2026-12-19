import { readFileSync, writeFileSync } from "node:fs";

const alts = {
  tv: "Television showing a sunlit sea picture, front three-quarter view",
  refrigerator: "Brushed stainless French-door refrigerator with bottom freezer drawer",
  microwave: "White microwave with black mesh door, dial and keypad",
  "washing-machine": "White front-load washing machine with smoked glass door",
  "air-conditioner": "Ivory wall-mounted air conditioner with open lower vane",
  projector: "Warm grey projector with blue-coated lens and top vents",
  "home-theatre": "Two walnut bookshelf speakers flanking a charcoal receiver",
};

let s = readFileSync("src/data/services.ts", "utf8");
for (const id of Object.keys(alts)) {
  s = s.split(`/images/${id}.jpg`).join(`/products/${id}.webp`);
}
s = s.replace(/detailImage: "(\/products\/[a-z-]+\.webp)"/g, (_m, p1) => {
  return `detailImage: "${p1.replace(".webp", "-detail.webp")}"`;
});
for (const [id, alt] of Object.entries(alts)) {
  const re = new RegExp(`(id: "${id}"[\\s\\S]*?imageAlt: ")[^"]*(")`);
  s = s.replace(re, `$1${alt}$2`);
}
writeFileSync("src/data/services.ts", s);
console.log("done");
