import Link from "next/link";
import { courseForTopic, practiceForTopic } from "@/lib/study-review";
import { answerLetters, parseExplanation, type AnswerLetter } from "@/lib/answer-explanation";

type Question = {
  categorie?: string | null;
  sous_categorie?: string | null;
  bonne_reponse: string;
  explication: string | null;
  option_a?: string; option_b?: string; option_c?: string; option_d?: string;
};
export default function AnswerExplanation({ question, selected }: { question: Question; selected?: string | null }) {
  const detail = parseExplanation(question.explication);
  const option = (letter: string) => {
    const key = `option_${letter.toLowerCase()}` as "option_a" | "option_b" | "option_c" | "option_d";
    return `${letter}${question[key] ? ` — ${question[key]}` : ""}`;
  };
  const validChoice = answerLetters.includes(selected as AnswerLetter);
  const incorrect = validChoice && selected !== question.bonne_reponse;
  return <div style={{ display: "grid", gap: 12, overflowWrap: "anywhere", whiteSpace: "pre-wrap" }}>
    {selected !== undefined && <p><strong>Votre réponse : </strong>{validChoice ? option(selected!) : "Aucune réponse"}</p>}
    {incorrect && <div><strong>Pourquoi ce choix est incorrect</strong><p>{detail.options[selected as AnswerLetter] || "L’explication spécifique à ce choix n’est pas encore renseignée. Consultez le corrigé général ci-dessous."}</p></div>}
    <div><strong>Bonne réponse : {option(question.bonne_reponse)}</strong>
      <p>{detail.options[question.bonne_reponse as AnswerLetter] || detail.general || "Le corrigé explicatif n’est pas encore renseigné."}</p>
    </div>
    {detail.general && detail.options[question.bonne_reponse as AnswerLetter] && <div><strong>Corrigé général</strong><p>{detail.general}</p></div>}
    {answerLetters.some((letter) => letter !== selected && letter !== question.bonne_reponse && detail.options[letter]) && (
      <details><summary>Voir les autres propositions</summary><ul>{answerLetters.filter(letter => letter !== selected && letter !== question.bonne_reponse && detail.options[letter]).map(letter => <li key={letter}><strong>{option(letter)}</strong> — {detail.options[letter]}</li>)}</ul></details>
    )}
    <Link href={courseForTopic(question.categorie, question.sous_categorie)}>Voir le cours</Link>
    {question.categorie && question.sous_categorie && (
      <Link href={practiceForTopic(question.categorie, question.sous_categorie, "nouvelles")}>Pratiquer d’autres questions sur ce thème</Link>
    )}
    {detail.takeaway && <div><strong>À retenir</strong><p>{detail.takeaway}</p></div>}
  </div>;
}
