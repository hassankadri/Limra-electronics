import { readFileSync, writeFileSync } from "node:fs";

let s = readFileSync("src/data/services.ts", "utf8");

// Import the Laptop icon.
s = s.replace("  AirVent,\n", "  AirVent,\n  Laptop,\n");

// Renumber indexes after the inserted laptop entry (fridge 02 becomes 03, etc.).
const renumber = [
  ['index: "02",\n    tab: "Refrigerators"', 'index: "03",\n    tab: "Refrigerators"'],
  ['index: "03",\n    tab: "Microwaves"', 'index: "04",\n    tab: "Microwaves"'],
  ['index: "04",\n    tab: "Washing machines"', 'index: "05",\n    tab: "Washing machines"'],
  ['index: "05",\n    tab: "ACs"', 'index: "06",\n    tab: "ACs"'],
  ['index: "06",\n    tab: "Projectors"', 'index: "07",\n    tab: "Projectors"'],
  ['index: "07",\n    tab: "Home theatre"', 'index: "08",\n    tab: "Home theatre"'],
];
for (const [from, to] of renumber) {
  if (!s.includes(from)) throw new Error(`renumber anchor missing: ${from}`);
  s = s.replace(from, to);
}

// Insert the laptop entry after the TV entry (before Refrigerators).
const laptopEntry = `  {
    id: "laptop",
    index: "02",
    tab: "Laptops",
    name: "Laptop repair",
    short: "A screen that stays black, a battery that will not hold charge, or a machine that runs hot and slow. Tell us what changed and when it started.",
    faults: ["Won't switch on", "Screen stays dark", "Battery drains fast"],
    image: "/products/laptop.webp",
    imageAlt: "Silver laptop with dark screen, front three-quarter view",
    detailImage: "/products/laptop-detail.webp",
    prompt: "Say whether the screen lights up at all and what happens when you press the power button.",
    icon: Laptop,
  },
`;
const anchor = "  {\n    id: \"refrigerator\",";
if (!s.includes(anchor)) throw new Error("insert anchor missing");
s = s.replace(anchor, laptopEntry + anchor);

writeFileSync("src/data/services.ts", s);
console.log("laptop added");
