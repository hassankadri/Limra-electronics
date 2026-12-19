import { permanentRedirect } from "next/navigation";

export default function ContactPage() {
  permanentRedirect("/book-a-repair#contact");
}
