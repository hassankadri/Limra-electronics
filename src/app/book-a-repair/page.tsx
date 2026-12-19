import { appliances } from "@/data/enquiry";
import { tvFaults } from "@/data/tvFaults";
import { laptopFaults } from "@/data/laptopFaults";
import home from "@/components/porcelain/home.module.css";
import Enquiry from "./Enquiry";
import s from "./booking.module.css";

export const metadata = {
  title: "Book a repair",
  description: "Call, chat on WhatsApp or prepare a repair enquiry for Limra Electronics.",
};

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string | string[]; symptom?: string | string[] }>;
}) {
  const params = await searchParams;
  const category = appliances.find(item => item.id === params.service)?.id;
  const faults = category === "tv" ? tvFaults : category === "laptop" ? laptopFaults : [];
  const fault = faults.find(item => item.id === params.symptom);

  return (
    <main id="main" tabIndex={-1} data-path="/book-a-repair" className={`${home.home} ${s.page}`}>
      <Enquiry key={JSON.stringify([category, fault?.id])} initialCategory={category}
        initialFault={fault && { id: fault.id, title: fault.title }} />
      <aside className={s.help}>
        <h2>Not sure what’s wrong?</h2>
        <p>You don’t need to know the technical details. Just tell me what’s happening, and we’ll work out the next step together.</p>
      </aside>
    </main>
  );
}
