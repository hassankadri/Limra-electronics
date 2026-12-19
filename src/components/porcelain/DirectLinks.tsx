import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/lib/site";
import s from "./home.module.css";

// WhatsApp and voice numbers are verified independently. Never infer one from the other.
const { phone, alternatePhone, whatsapp, email } = siteConfig;

export function DirectLinks({ footer = false }: { footer?: boolean }) {
  const subject = encodeURIComponent("Repair enquiry");
  const message = encodeURIComponent("Hello Limra Electronics, I’d like to ask about a repair.");
  return <>
    {whatsapp && (
      <a className={s.link} href={`https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${message}`}>
        WhatsApp {!footer && <ArrowUpRight aria-hidden="true" />}
      </a>
    )}
    {email && (
      <a className={s.link} href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${subject}`}>
        {footer ? email : "Gmail"} {!footer && <ArrowUpRight aria-hidden="true" />}
      </a>
    )}
    {footer ? [phone, alternatePhone].map(number => number && (
      <a className={s.link} key={number} href={`tel:${number}`}>
        {number.replace(/^(\+91)(\d{5})(\d{5})$/, "$1 $2 $3")}
      </a>
    )) : phone && (
      <a className={s.link} href={`tel:${phone}`}>Call me <ArrowUpRight aria-hidden="true" /></a>
    )}
  </>;
}
