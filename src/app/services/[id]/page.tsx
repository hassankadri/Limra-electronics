import { notFound } from "next/navigation";
import { getService, services } from "@/data/services";
import Image from "next/image";
import RouteLink from "@/components/RouteLink";
import TvServicePage from "@/components/TvServicePage";
import LaptopServicePage from "@/components/LaptopServicePage";

export function generateStaticParams() {
  return services.map((service) => ({ id: service.id }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const service = getService(id);

  if (!service) {
    notFound();
  }

  if (service.id === "laptop") {
    return <LaptopServicePage />;
  }
  if (service.id === "tv") {
    return <TvServicePage name={service.name} />;
  }

  return (
    <main id="main" tabIndex={-1} data-path={`/services/${id}`} className="relative isolation">
      <section data-tone="light" className="scroll-mt-[80px] border-t border-line bg-surface py-24 md:py-32">
        <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16 lg:items-end">
            <div className="lg:col-span-7">
              <RouteLink
                href="/services"
                className="inline-flex min-h-[48px] items-center gap-2 text-sm font-500 leading-[1.25] text-secondary hover:text-accent"
              >
                All services
              </RouteLink>
              <h1 className="mt-4 text-balance text-4xl font-500 leading-[1.1] tracking-tight md:text-5xl">
                {service.name}
              </h1>
              <p className="mt-6 max-w-34ch leading-relaxed text-secondary">{service.short}</p>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a
                  href={`/book-a-repair?service=${service.id}`}
                  className="group inline-flex min-h-[52px] items-center gap-2 rounded-md bg-primary px-[24px] py-3 text-base font-500 leading-[1.25] text-surface hover:bg-accent focus-visible:outline-accent focus-visible:outline-3 focus-visible:outline-offset-3"
                >
                  Book a repair
                </a>
                <a
                  href="/book-a-repair#contact"
                  className="inline-flex min-h-[52px] items-center gap-2 rounded-md border border-outline px-[24px] py-3 text-base font-500 leading-[1.25] text-primary hover:border-accent focus-visible:outline-accent focus-visible:outline-3 focus-visible:outline-offset-3"
                >
                  Contact
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[3/2] overflow-hidden rounded-md border border-line bg-neutral">
                <Image
                  src={service.image}
                  alt={service.imageAlt || `${service.name} product shot`}
                  width={1800}
                  height={1200}
                  className="w-full h-full object-cover"
                  sizes="(max-width: 1023px) 100vw, 40vw"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section data-tone="light" className="border-t border-line bg-neutral py-24 md:py-32">
        <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
          <h2 className="text-balance text-3xl font-500 leading-[1.18] tracking-[-0.022em]">
            Does this sound familiar?
          </h2>
          <div className="mt-8 space-y-6">
            {service.faults.map((fault, index) => (
              <div
                key={index}
                className="border-t border-line pt-6 first:border-t-0 first:pt-0 min-h-[60px] flex flex-col"
              >
                <h3 className="text-base font-500 leading-[1.25] text-primary">{fault}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section data-tone="light" className="border-t border-line bg-surface py-24 md:py-32">
        <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
          <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-line bg-neutral">
            <Image
              src={service.image}
              alt={`${service.name} detail crop`}
              width={1200}
              height={900}
              className="w-full h-full object-cover"
              sizes="(max-width: 1023px) 100vw, 40vw"
            />
          </div>
        </div>
      </section>

      <section data-tone="dark" className="border-t border-line bg-primary py-24 md:py-32 text-white">
        <div className="mx-auto w-full max-w-7xl px-5 md:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <h2 className="text-balance text-3xl font-500 leading-[1.18] tracking-[-0.022em] text-white">
                What to include
              </h2>
              <p className="mt-6 max-w-34ch leading-relaxed text-inverse">
                {getPrompt(service.id)}
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col justify-end lg:justify-start">
              <a
                href={`/book-a-repair?service=${service.id}`}
                className="mt-6 lg:mt-0 inline-flex min-h-[52px] items-center gap-2 rounded-md bg-accent px-[24px] py-3 text-base font-500 leading-[1.25] text-white hover:bg-hover focus-visible:outline-signal focus-visible:outline-3 focus-visible:outline-offset-3"
              >
                Book a repair
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function getPrompt(id: string): string {
  const prompts: Record<string, string> = {
    tv: "Tell us whether you can hear sound and whether the menu appears.",
    laptop: "Say whether the screen lights up at all and what happens when you press the power button.",
    refrigerator: "Mention which compartment is affected and when you first noticed it.",
    microwave: "Describe what the display showed and whether the timer ran.",
    "washing-machine": "Name the cycle and the last stage that worked.",
    "air-conditioner": "Mention when the cooling changed and where you noticed any water.",
    projector: "Say whether the image changed immediately or after the projector warmed up.",
    "home-theatre": "Tell us which speakers you could hear and what was playing.",
  };
  return prompts[id] || "";
}
