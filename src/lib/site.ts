/**
 * Central business configuration.
 *
 * Anything unconfirmed stays `null`. Components must hide null blocks
 * gracefully instead of inventing phone numbers, addresses, brands,
 * statistics, reviews, or hours. Replace nulls only with verified facts.
 */
export const siteConfig = {
  name: "Limra Electronics",
  tagline: "Appliance repair, restored to life",
  description:
    "Repair for televisions, refrigerators, microwaves, washing machines, air conditioners, projectors and home theatre systems. Tell us what has stopped working and request a repair visit.",
  phone: "+918097588550" as string | null,
  alternatePhone: "+919769013088" as string | null,
  whatsapp: "+918097260147" as string | null,
  email: "limra.aap@gmail.com" as string | null,
  address: null as string | null,
  hours: "10 AM – 9 PM" as string | null,
  serviceArea: "All over Mumbai" as string | null,
  brands: null as string[] | null,
  socials: null as { label: string; href: string }[] | null,
  /** Required attribution for the one CC BY-SA photograph (see ASSETS.md). */
  airConditionerPhotoCredit:
    "Air-conditioner photo: Infrogmation of New Orleans, CC BY-SA 4.0, via Wikimedia Commons.",
};

export type SiteConfig = typeof siteConfig;
