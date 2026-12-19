import { Plus } from "lucide-react";
import styles from "./TvService.module.css";

const questions = [
  ["Can you repair a TV with sound but no picture?",
    "It depends on the fault. A dark screen can have several causes. If you noticed a faint picture or a brief logo when the TV started, include that detail."],
  ["Do lines mean I need a new screen?",
    "Lines alone don’t tell us which part is faulty. It helps to know whether they also appear over the TV’s own menus or only when you use one device."],
  ["What if the problem comes and goes?",
    "Tell us how long the TV was on when the problem appeared and what you were watching. Mention if the sound kept playing."],
  ["Do I need the model number?",
    "No. The make and model are useful if you have them, but you can start with a description of the problem."],
  ["Does an enquiry reserve a visit?",
    "No. You can call or send a message to discuss the repair and agree on the next step."],
];

export default function TvFaq() {
  return (
    <section data-tone="dark" data-ground="#000000" className={styles.faq} aria-labelledby="tv-faq-heading">
      <h2 id="tv-faq-heading">Before you book.</h2>
      {questions.map(([question, answer]) => (
        <details key={question} name="tv-questions">
          <summary>{question}<Plus aria-hidden="true" strokeWidth={1.5} /></summary>
          <p>{answer}</p>
        </details>
      ))}
    </section>
  );
}
