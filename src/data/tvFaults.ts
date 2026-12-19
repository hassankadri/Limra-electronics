// Public IDs are the only symptom information carried into the preview.
export const tvFaults = [
  {
    id: "black-screen",
    title: "No picture",
    detail: "The screen stays black. Mention whether you can still hear the programme or see a menu.",
  },
  {
    id: "backlight",
    title: "Dim or uneven picture",
    detail: "Part of the picture looks darker. Tell us where the dark patches appear and if they move.",
  },
  {
    id: "audio",
    title: "Missing or distorted sound",
    detail: "The picture plays, but the sound cuts out or crackles. Does it happen on every channel?",
  },
  {
    id: "power",
    title: "No power or restarts",
    detail: "The TV won’t start or keeps restarting. Mention whether a standby light or logo appears.",
  },
  {
    id: "lines",
    title: "Lines or flicker",
    detail: "Lines run across the picture or the image flickers. Are they visible over the TV menu too?",
  },
  {
    id: "smart",
    title: "Apps or Wi-Fi",
    detail: "An app keeps loading or the TV loses its connection. Tell us which apps are affected.",
  },
] as const;

export type TvFault = (typeof tvFaults)[number];
