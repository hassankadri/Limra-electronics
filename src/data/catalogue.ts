// Public order and labels. IDs also key the existing booking and symptom links.
export const catalogue = [
  {
    id: "refrigerator", name: "Refrigerator", short: "Refrigerator",
    headline: "Not cold enough?",
    types: ["Single door", "Double door", "Side-by-side"],
    alt: "Silver refrigerator with one door open and the interior lit",
  },
  {
    id: "washing-machine", name: "Washing machine", short: "Washing machine",
    headline: "Stuck mid‑cycle?",
    types: ["Semi-automatic", "Fully automatic", "Top-loading", "Front-loading"],
    alt: "Brushed steel front-loading washing machine",
  },
  {
    id: "tv", name: "Television", short: "Television",
    headline: "Sound, but no picture?",
    types: ["LCD", "LED", "Plasma", "QLED"],
    alt: "Widescreen television with a blue wave on the display",
  },
  {
    id: "air-conditioner", name: "Air conditioner", short: "Air conditioner",
    headline: "Cool air again.",
    types: ["Window air conditioner", "Split air conditioner"],
    alt: "White split air conditioner with the vent open",
  },
  {
    id: "laptop", name: "Laptop & Desktop", short: "Computers",
    headline: "Won’t start up?",
    types: ["Laptop computers", "Desktop computers"],
    alt: "Silver laptop beside a desktop computer, monitor and keyboard",
  },
  {
    id: "microwave", name: "Microwave & Oven", short: "Microwave & Oven",
    headline: "Turns but won’t heat?",
    types: ["Microwave", "Oven", "OTG"],
    alt: "Stainless steel microwave with a warm interior light",
  },
  {
    id: "home-theatre", name: "Audio & Home Theatre", short: "Audio",
    headline: "Hear every channel.",
    types: ["2.1 home theatre systems", "5.1 home theatre systems", "7.1 home theatre systems", "Bluetooth speakers", "Tower music systems"],
    alt: "Surround sound system with two towers, a subwoofer and three speakers",
  },
  {
    id: "projector", name: "Projector", short: "Projector",
    headline: "Back in focus.",
    types: ["Projectors"],
    alt: "Home cinema projector with an illuminated glass lens",
  },
] as const;

export type Appliance = (typeof catalogue)[number];
