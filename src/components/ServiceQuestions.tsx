import { Plus } from "lucide-react";

type ServiceQuestionsProps = {
  group: string;
  questions: readonly (readonly [string, string])[];
};

export default function ServiceQuestions({ group, questions }: ServiceQuestionsProps) {
  return questions.map(([question, answer]) => (
    <details key={question} name={group}>
      <summary>{question}<Plus aria-hidden="true" strokeWidth={1.5} /></summary>
      <p>{answer}</p>
    </details>
  ));
}

