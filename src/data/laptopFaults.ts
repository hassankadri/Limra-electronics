export const laptopFaults = [
  { id: "power", label: "Power", title: "Won’t turn on", detail: "When you press the power button, do you see a light or hear the fan? Mention what happens with the charger connected." },
  { id: "battery", label: "Battery", title: "Battery drains or won’t charge", detail: "Does the charge stay low even when plugged in? Tell us how long the laptop runs on battery alone." },
  { id: "heat", label: "Heat & fan", title: "Runs hot or gets loud", detail: "Tell us what you’re doing when the fan speeds up and where the case feels warm." },
  { id: "display", label: "Display", title: "Cracked, blank or flickering screen", detail: "Describe what you see when the laptop starts. If you’ve tried another monitor, mention whether it showed a picture." },
  { id: "input", label: "Keys & pad", title: "Keys or touchpad stop responding", detail: "Which keys miss a press? Let us know if the pointer stops moving or the touchpad won’t click." },
  { id: "speed", label: "Performance", title: "Slows down, freezes or shuts off", detail: "Does it happen as soon as you sign in or only after a while? Mention any apps you have open at the time." },
] as const;

export type LaptopFault = (typeof laptopFaults)[number];

