"use client";

import { useState } from "react";
import CaseQuestion from "./CaseQuestion";
import type { CaseQuestionData } from "@/lib/study-cases";

export default function ProgressiveClinicalCase({ questions, updates }: {
  questions: CaseQuestionData[];
  updates: readonly string[];
}) {
  const [step, setStep] = useState(0);
  const [answered, setAnswered] = useState(false);
  const question = questions[step];
  const isLast = step === questions.length - 1;
  if (!question) return null;

  return (
    <div>
      <h4 aria-live="polite" style={{ margin: "16px 0 8px" }}>Étape {step + 1} sur {questions.length}</h4>
      {updates[step - 1] && <p style={{ background: "#eef6ff", padding: 12, borderRadius: 8 }}>{updates[step - 1]}</p>}
      <CaseQuestion key={question.prompt} question={question} onAnswer={() => setAnswered(true)} />
      {answered && (
        <button type="button" style={{ minHeight: 44, marginBottom: 12 }}
          onClick={() => { setStep(isLast ? 0 : step + 1); setAnswered(false); }}>
          {isLast ? "Recommencer le cas" : "Étape suivante"}
        </button>
      )}
    </div>
  );
}
