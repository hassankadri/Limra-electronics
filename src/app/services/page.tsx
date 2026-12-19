import Image from "next/image";
import { ArrowUp, ChevronRight } from "lucide-react";
import RouteLink from "@/components/RouteLink";
import { catalogue, type Appliance } from "@/data/catalogue";
import { ApplianceIndex, LiveProduct } from "./motion";
import home from "@/components/porcelain/home.module.css";
import s from "./catalogue.module.css";

export const metadata = {
  title: "Repair services",
  description: "Explore eight appliance categories and speak directly with the independent repair specialist at Limra Electronics.",
};

function Product({ item }: { item: Appliance }) {
  const id = item.id;
  return <div className={s.visual} role="img" aria-label={item.alt}>
    {id === "home-theatre" ? (
      <div className={s.array}>
        {["left", "center", "right"].map(part => (
          <Image key={part} alt="" src={`/catalogue/${part}.webp`} width={part === "center" ? 542 : 241} height={660} unoptimized />
        ))}
      </div>
    ) : id === "tv" || id === "laptop" ? (
      <>
        {id === "laptop" && <div className={s.monitor}>
          <Image src="/catalogue/desktop.webp" alt="" width={624} height={487} unoptimized />
        </div>}
        <LiveProduct id={id} />
      </>
    ) : (
      <div className={s.still}>
        <Image src={`/catalogue/${id}.webp`} alt="" fill unoptimized />
        {id === "washing-machine" && <div className={s.drum} />}
      </div>
    )}
  </div>;
}

function Chapter({ item, number }: { item: Appliance; number: number }) {
  return <section id={item.id} data-appliance="" className={s.chapter} aria-labelledby={item.id + "-title"} tabIndex={-1}>
    <div className={s.copy}>
      <h2 id={item.id + "-title"}><span aria-hidden="true">0{number}</span> {item.name}</h2>
      <p className={s.question}>{item.headline}</p>
      <ul>{item.types.map(type => <li key={type}>{type}</li>)}</ul>
      <div className={s.links}>
        <RouteLink className={home.link} href={`/book-a-repair?service=${item.id}`}>
          Book a repair<span className="sr-only"> for {item.name}</span> <ChevronRight aria-hidden="true" />
        </RouteLink>
        <a href="#appliances" className={s.back}>All appliances <ArrowUp aria-hidden="true" /></a>
      </div>
    </div>
    <Product item={item} />
  </section>;
}

export default function ServicesPage() {
  return (
    <main id="main" data-path="/services" tabIndex={-1} className={`${home.home} ${s.page}`}>
      <section aria-labelledby="intro" className={s.intro}>
        <div>
          <h1 id="intro">Different<br /> appliances.<br /> <span>One specialist.</span></h1>
          <p>Choose your appliance or speak to me directly about the fault.</p>
          <RouteLink href="/book-a-repair#contact" className={home.link}>Get in touch <ChevronRight aria-hidden="true" /></RouteLink>
        </div>
        <picture>
          <source media="(max-width: 650px)" srcSet="/catalogue/lineup-small.webp" />
          <Image src="/catalogue/lineup.webp" width={1536} height={1024} alt="Refrigerator, washing machine, television, projector and tower speaker" unoptimized fetchPriority="high" loading="eager" />
        </picture>
      </section>
      <div className={s.gallery}>
        <ApplianceIndex />
        {catalogue.map((item, index) => <Chapter key={item.id} item={item} number={index + 1} />)}
      </div>
      <aside className={s.other}>
        <div>
          <h2>Something else needs fixing?</h2>
          <p>Tell me about your household equipment and I’ll let you know if I can help.</p>
        </div>
        <RouteLink className={home.link} href="/book-a-repair?service=other">Ask about a repair <ChevronRight aria-hidden="true" /></RouteLink>
      </aside>
      <section className={s.end} aria-labelledby="next">
        <h2 id="next">Whatever stopped working.<br /><span>Let’s get it working again.</span></h2>
        <RouteLink className={home.button} href="/book-a-repair">Book a repair <ChevronRight aria-hidden="true" /></RouteLink>
      </section>
    </main>
  );
}
