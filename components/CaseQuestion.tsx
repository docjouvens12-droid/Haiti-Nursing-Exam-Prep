"use client";

import { useState } from "react";

export default function CaseQuestion({ question }: { question: {
  prompt: string; choices: string[]; correct: number; rationale: string; creole: string;
} }) {
  const [selected, setSelected] = useState<number | null>(null);
  return <fieldset style={{margin:"16px 0",padding:14,border:"1px solid #dfe6f0",borderRadius:10}}>
    <legend>{question.prompt}</legend>
    <div style={{display:"grid",gap:8}}>
      {question.choices.map((choice,index) => <button type="button" key={choice}
        aria-pressed={selected === index} onClick={() => setSelected(index)}
        style={{textAlign:"left",padding:10,border:"1px solid #b7c9eb",borderRadius:8,background:selected === index ? "#dbeafe" : "#fff",color:"#0b1f59"}}>{choice}</button>)}
    </div>
    {selected !== null && <>
      <p role="status"><strong>{selected === question.correct ? "Bonne réponse." : "À revoir."}</strong> {question.rationale}</p>
      <details><summary>Eksplikasyon an kreyòl</summary><p lang="ht">{question.creole}</p></details>
    </>}
  </fieldset>;
}
