import { catalogue, type Appliance } from "./catalogue";

export const unsure = "Other / Not sure";
export const appliances = [...catalogue, { id: "other", name: unsure }] as const;
export type Category = Appliance["id"] | "other";

type Guide = { symptoms: string[] | Record<string, string>; example: string };
export type LinkedFault = { id: string; title: string };

export const guides: Record<Category, Guide> = {
  refrigerator: {
    symptoms: ["Not cooling", "Ice build-up", "Water leaking", "Unusual noise", "No power"],
    example: "The freezer is cold, but the milk in the fridge feels warm.",
  },
  "washing-machine": {
    symptoms: ["Won’t fill", "Won’t drain", "Won’t spin", "Stops mid-cycle", "Leaking", "Shaking"],
    example: "The wash stops before the spin cycle and water stays in the drum.",
  },
  tv: {
    symptoms: {
      "black-screen": "No picture", backlight: "Dim picture", audio: "Sound issues",
      power: "Power issues", lines: "Lines or flicker", smart: "Apps or Wi-Fi",
    },
    example: "I can hear the programme, but the screen goes dark after a few minutes.",
  },
  "air-conditioner": {
    symptoms: ["Not cooling", "Weak airflow", "Dripping water", "Unusual noise", "Won’t start"],
    example: "The fan runs, but the air stays warm. Sometimes the unit turns itself off.",
  },
  laptop: {
    symptoms: {
      power: "Won’t turn on", battery: "Not charging", heat: "Overheating",
      display: "Screen issues", input: "Keys or touchpad", speed: "Freezing",
    },
    example: "My computer starts, then freezes at the sign-in screen. The fan gets loud.",
  },
  microwave: {
    symptoms: ["No heat", "Uneven heating", "Controls not working", "Door won’t close", "No power"],
    example: "The timer counts down and the light comes on, but the food stays cold.",
  },
  "home-theatre": {
    symptoms: ["No sound", "Distorted sound", "One speaker silent", "Bluetooth issues", "Sound cuts out"],
    example: "Music plays through both speakers, but the left one cuts out every few minutes.",
  },
  projector: {
    symptoms: ["No image", "Dim picture", "Blurry image", "Colour issues", "Shuts off"],
    example: "The picture looks clear at first, then gets dim after about ten minutes.",
  },
  other: {
    symptoms: ["Won’t start", "Stops working", "Unusual sound", "Error code"],
    example: "What household item is it? Tell me what happens when you use it.",
  },
};

// Keep the more precise symptom in links from the original TV and laptop pages.
export function suggestions(category: Category, initialFault?: LinkedFault) {
  const list = guides[category].symptoms;
  const options = Object.entries(list).map(([id, label]) => id === initialFault?.id ? initialFault.title : label);
  return [...options, unsure];
}
