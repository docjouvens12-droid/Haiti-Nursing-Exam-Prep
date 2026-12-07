"use client";

import { useState } from "react";
import type { CaseQuestionData } from "@/lib/study-cases";

export default function CaseQuestion({ question, onAnswer }: { question: CaseQuestionData; onAnswer?: () => void }) {
  const [selected, setSelected] = useState<number | null>(null);
  return <fieldset style={{margin:"16px 0",padding:14,border:"1px solid #dfe6f0",borderRadius:10}}>
    <legend>{question.prompt}</legend>
    <div style={{display:"grid",gap:8}}>
      {question.choices.map((choice,index) => <button type="button" key={choice}
        aria-pressed={selected === index} onClick={() => { setSelected(index); onAnswer?.(); }}
        style={{textAlign:"left",padding:10,border:"1px solid #b7c9eb",borderRadius:8,background:selected === index ? "#dbeafe" : "#fff",color:"#0b1f59"}}>{choice}</button>)}
    </div>
    {selected !== null && <>
      <p role="status"><strong>{selected === question.correct ? "Bonne réponse." : `Bonne réponse : ${question.choices[question.correct]}.`}</strong> {question.rationale}</p>
      <details><summary>Eksplikasyon an kreyòl</summary><p lang="ht">{question.creole}</p></details>
    </>}
  </fieldset>;
}
