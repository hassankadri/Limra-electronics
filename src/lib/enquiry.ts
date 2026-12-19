import { siteConfig, type SiteConfig } from "./site";

export type RepairDetails = {
  name: string;
  appliance: string;
  symptoms: string[];
  description: string;
  started: string;
  brand: string;
  model: string;
};

export function enquiryText(details: RepairDetails) {
  const lines = [
    ["Name", details.name],
    ["Appliance", details.appliance],
    ["Brand", details.brand],
    ["Model", details.model],
    ["Symptoms", details.symptoms.join(", ")],
    ["Started", details.started],
    ["Issue", details.description],
  ].filter(([, value]) => value.trim()).map(([label, value]) => label + ": " + value.trim());
  return [
    "Hello Limra Electronics,",
    "I’d like to enquire about a repair.",
    lines.join("\n"),
    "Please let me know how we can proceed.",
  ].filter(Boolean).join("\n\n");
}

type Contacts = Pick<SiteConfig, "phone" | "alternatePhone" | "whatsapp" | "email">;

export function contactLinks(message = "", appliance = "", config: Contacts = siteConfig) {
  const number = config.whatsapp?.replace(/\D/g, "");
  const email = config.email?.trim();
  const subject = encodeURIComponent(appliance ? "Repair enquiry – " + appliance : "Repair enquiry");
  // A paste cut at the field limit can leave half an emoji. Preserve complete pairs.
  const body = encodeURIComponent(message.replace(/[\uD800-\uDFFF]/gu, "�").replace(/\r?\n/g, "\r\n"));
  const phones = [config.phone, config.alternatePhone].flatMap(value => {
    const phone = value?.replace(/\s/g, "");
    return phone ? [{ label: phone.replace(/^(\+91)(\d{5})(\d{5})$/, "$1 $2 $3"), href: "tel:" + phone }] : [];
  });
  return {
    phones,
    whatsapp: number ? "https://wa.me/" + number + (body ? "?text=" + body : "") : null,
    email: email ? "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(email) + "&su=" + subject + (body ? "&body=" + body : "") : null,
  };
}
