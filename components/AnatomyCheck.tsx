"use client";

import { useId, useState } from "react";
import CaseQuestion from "./CaseQuestion";
import type { CaseQuestionData } from "@/lib/study-cases";
import styles from "./AnatomyFigures.module.css";

export default function AnatomyCheck({ questions }: { questions: CaseQuestionData[] }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  if (!questions.length) return null;

  return <div className={styles.plateCheck}>
    <button type="button" className={styles.zoomButton} aria-expanded={open} aria-controls={id}
      onClick={() => setOpen(value => !value)}>
      {open ? "Masquer les questions" : `Vérifier mes acquis · ${questions.length} questions`}
    </button>
    <div id={id} hidden={!open}>
      {questions.map(question => <CaseQuestion key={question.prompt} question={question} />)}
    </div>
  </div>;
}
