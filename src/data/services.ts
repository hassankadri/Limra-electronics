import {
  AirVent,
  Laptop,
  Microwave,
  Projector,
  Refrigerator,
  Speaker,
  Tv,
  WashingMachine,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  id: string;
  index: string;
  tab: string;
  name: string;
  short: string;
  faults: string[];
  image: string;
  imageAlt: string;
  detailImage: string;
  prompt: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  {
    id: "tv",
    index: "01",
    tab: "TVs",
    name: "Television repair",
    short: "You can hear the programme, but the screen is dark. We also look at picture lines and TVs that won’t switch on.",
    faults: ["Sound without a picture", "Lines across the screen", "No power"],
    image: "/products/tv.webp",
    imageAlt: "Television showing a sunlit sea picture, front three-quarter view",
    detailImage: "/products/tv-detail.webp",
    prompt: "Tell us whether you can hear sound and whether the menu appears.",
    icon: Tv,
  },
  {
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
  {
    id: "refrigerator",
    index: "03",
    tab: "Refrigerators",
    name: "Refrigerator repair",
    short: "The freezer still works, but the milk isn’t cold. Tell us which compartment has changed or where water collects.",
    faults: ["Fridge feels warm", "Ice builds up", "Water under the drawers"],
    image: "/products/refrigerator.webp",
    imageAlt: "Brushed stainless French-door refrigerator with bottom freezer drawer",
    detailImage: "/products/refrigerator-detail.webp",
    prompt: "Mention which compartment is affected and when you first noticed it.",
    icon: Refrigerator,
  },
  {
    id: "microwave",
    index: "04",
    tab: "Microwaves",
    name: "Microwave repair",
    short: "The timer counts down and the plate turns, but the food comes out cold. The display or keypad may also have stopped responding.",
    faults: ["Food stays cold", "Plate won’t turn", "Buttons don’t respond"],
    image: "/products/microwave.webp",
    imageAlt: "White microwave with black mesh door, dial and keypad",
    detailImage: "/products/microwave-detail.webp",
    prompt: "Describe what the display showed and whether the timer ran.",
    icon: Microwave,
  },
  {
    id: "washing-machine",
    index: "05",
    tab: "Washing machines",
    name: "Washing machine repair",
    short: "If a wash stops halfway, the point where it stopped matters. Tell us whether the drum filled, turned or drained.",
    faults: ["Drum won’t spin", "Water stays inside", "Machine shakes during spin"],
    image: "/products/washing-machine.webp",
    imageAlt: "White front-load washing machine with smoked glass door",
    detailImage: "/products/washing-machine-detail.webp",
    prompt: "Name the cycle and the last stage that worked.",
    icon: WashingMachine,
  },
  {
    id: "air-conditioner",
    index: "06",
    tab: "ACs",
    name: "Air conditioner repair",
    short: "The AC is running, but the room stays warm. Weak airflow, dripping water and unusual sounds are useful clues.",
    faults: ["Air feels warm", "Weak airflow", "Water drips indoors"],
    image: "/products/air-conditioner.webp",
    imageAlt: "Ivory wall-mounted air conditioner with open lower vane",
    detailImage: "/products/air-conditioner-detail.webp",
    prompt: "Mention when the cooling changed and where you noticed any water.",
    icon: AirVent,
  },
  {
    id: "projector",
    index: "07",
    tab: "Projectors",
    name: "Projector repair",
    short: "A dim image, uneven colour or a picture that cuts out can interrupt a presentation. Tell us what you saw on the screen.",
    faults: ["Image is faint", "Colours look uneven", "Picture cuts out"],
    image: "/products/projector.webp",
    imageAlt: "Warm grey projector with blue-coated lens and top vents",
    detailImage: "/products/projector-detail.webp",
    prompt: "Say whether the image changed immediately or after the projector warmed up.",
    icon: Projector,
  },
  {
    id: "home-theatre",
    index: "08",
    tab: "Home theatre",
    name: "Home theatre repair",
    short: "Dialogue is missing, one speaker is silent or the sound drops out. We look at the system as a whole.",
    faults: ["No dialogue", "One silent speaker", "Intermittent sound"],
    image: "/products/home-theatre.webp",
    imageAlt: "Two walnut bookshelf speakers flanking a charcoal receiver",
    detailImage: "/products/home-theatre-detail.webp",
    prompt: "Tell us which speakers you could hear and what was playing.",
    icon: Speaker,
  },
];

export function getService(id: string): Service | undefined {
  return services.find((service) => service.id === id);
}
