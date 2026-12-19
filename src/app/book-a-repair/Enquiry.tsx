"use client";

import Image from "next/image";
import { Fragment, useState } from "react";
import { ArrowUpRight, ChevronDown, Clock, Mail, MapPin, MessageCircleMore, Phone, Plus } from "lucide-react";
import { appliances, guides, suggestions, type Category, type LinkedFault } from "@/data/enquiry";
import { contactLinks, enquiryText } from "@/lib/enquiry";
import { siteConfig } from "@/lib/site";
import home from "@/components/porcelain/home.module.css";
import s from "./booking.module.css";

function DirectContact({ links }: { links: ReturnType<typeof contactLinks> }) {
  const { whatsapp, phones, email } = links;
  return (
    <section className={s.contact} id="contact" aria-labelledby="book-title">
      <h1 id="book-title">Let’s get it<br /><span>working again.</span></h1>
      <p>A conversation is all it takes to get started.</p>
      <address aria-label="Direct contact">
        {whatsapp && <a href={whatsapp} rel="noreferrer" target="_blank">
          <MessageCircleMore aria-hidden="true" strokeWidth={1.65} />
          <span>Chat on WhatsApp<small>Share photos or videos of the issue.</small></span>
          <ArrowUpRight aria-hidden="true" strokeWidth={1.8} />
        </a>}
        {phones.length > 0 && <div className={s.call} role="group" aria-labelledby="call-title">
          <Phone aria-hidden="true" strokeWidth={1.65} />
          <span>
            <span id="call-title">Give me a call</span>
            <small>
              {phones.map(({ label, href }, index) => (
                <Fragment key={href}>
                  {index > 0 && <span aria-hidden="true"> / </span>}
                  <a href={href}>{label}</a>
                </Fragment>
              ))}
            </small>
          </span>
          <ArrowUpRight aria-hidden="true" strokeWidth={1.8} />
        </div>}
        {email && <a href={email}>
          <Mail aria-hidden="true" strokeWidth={1.65} />
          <span>Send an email<small>{siteConfig.email}</small></span>
          <ArrowUpRight aria-hidden="true" strokeWidth={1.8} />
        </a>}
        {siteConfig.serviceArea && <span className={s.infoRow}>
          <MapPin aria-hidden="true" strokeWidth={1.65} />
          <span>{siteConfig.serviceArea}<small>Service area</small></span>
        </span>}
        {siteConfig.hours && <span className={s.infoRow}>
          <Clock aria-hidden="true" strokeWidth={1.65} />
          <span>{siteConfig.hours}<small>Working hours</small></span>
        </span>}
        {!whatsapp && !phones.length && !email && !siteConfig.serviceArea && !siteConfig.hours && <p>Direct contact details aren’t available yet.</p>}
      </address>
    </section>
  );
}

const empty = { name: "", brand: "", model: "", started: "", description: "" };

export default function Enquiry({ initialCategory, initialFault }: {
  initialCategory?: Category;
  initialFault?: LinkedFault;
}) {
  const [category, setCategory] = useState(initialCategory);
  const [symptoms, setSymptoms] = useState<string[]>(initialFault ? [initialFault.title] : []);
  const [fields, setFields] = useState(empty);
  const appliance = appliances.find(item => item.id === category)?.name ?? "";
  const message = enquiryText({ ...fields, appliance, symptoms });
  const links = contactLinks(message, appliance);
  const options = category ? suggestions(category, category === initialCategory ? initialFault : undefined) : [];

  function field(key: keyof typeof empty) {
    return {
      value: fields[key],
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const value = event.currentTarget.value;
        setFields(current => ({ ...current, [key]: value }));
      },
    };
  }

  return (
    <div className={s.layout}>
      <DirectContact links={links} />
      <form id="enquiry" className={s.form} aria-labelledby="enquiry-heading"
        autoComplete="off" onSubmit={event => event.preventDefault()}>
        <div className={s.heading}>
          <h2 id="enquiry-heading">Repair enquiry</h2>
          <span>All fields optional</span>
        </div>
        <p className={s.guide}>The more details you provide, the better I can understand the problem and prepare for your repair.</p>

        <div className={s.row}>
          <label>Appliance
            <span className={s.select}>
              {category && category !== "other" && (
                <Image key={category} src={`/porcelain/${category}.webp`} width={36} height={36} alt="" unoptimized />
              )}
              <select id="bk-appliance" value={category ?? ""} onChange={event => {
                setCategory(appliances.find(item => item.id === event.target.value)?.id);
                setSymptoms([]);
              }}>
                <option value="">Choose an appliance</option>
                {appliances.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}
              </select>
              <ChevronDown aria-hidden="true" />
            </span>
          </label>
          <label>Your name
            <input id="bk-name" autoComplete="off" enterKeyHint="next" maxLength={80} placeholder="Name" {...field("name")} />
          </label>
        </div>

        <div className={s.expand} data-open={!!category}>
          <div>
            {category && <fieldset className={s.symptoms} key={category}>
              <legend>What have you noticed? <span>Select any that apply.</span></legend>
              <div>
                {options.map(label => (
                  <label key={label}>
                    <input type="checkbox" checked={symptoms.includes(label)} onChange={e => {
                      const checked = e.currentTarget.checked;
                      setSymptoms(current => checked ? [...current, label] : current.filter(item => item !== label));
                    }} />
                    <span>{label}</span>
                  </label>
                ))}
              </div>
            </fieldset>}
          </div>
        </div>

        <label className={s.description}>Describe the problem
          <textarea id="bk-fault" rows={3} maxLength={800} {...field("description")}
            placeholder={category ? guides[category].example : "What happens when you try to use it?"}
            aria-describedby="fault-hint" />
        </label>
        <p id="fault-hint" className={s.hint}>Mention any error codes, unusual sounds, problems that come and go, or previous repairs.</p>
        <details className={s.details}>
          <summary><Plus aria-hidden="true" /> Add more details (optional)</summary>
          <div className={s.extras}>
            <label>When did it start?
              <input id="bk-started" maxLength={100} placeholder="e.g. Last week" enterKeyHint="next" {...field("started")} />
            </label>
            <label>Brand
              <input id="bk-brand" maxLength={60} placeholder="If known" enterKeyHint="next" {...field("brand")} />
            </label>
            <label>Model
              <input id="bk-model" maxLength={80} placeholder="If known" enterKeyHint="done" {...field("model")} />
            </label>
          </div>
        </details>
        <div className={s.actions}>
          {links.whatsapp && <a href={links.whatsapp} target="_blank" rel="noreferrer" className={home.button}>
            Continue on WhatsApp <ArrowUpRight aria-hidden="true" />
          </a>}
          {links.email && <a href={links.email} className={home.link}>Send email enquiry <ArrowUpRight aria-hidden="true" /></a>}
        </div>
        <p className={s.hint}>{links.whatsapp || links.email
          ? "Review your message before sending. No repair is booked automatically."
          : "Messaging and email are currently unavailable."}</p>
      </form>
    </div>
  );
}
