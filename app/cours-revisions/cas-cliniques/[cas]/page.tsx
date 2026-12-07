import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { caseSubjects, studyCases } from "@/lib/study-cases";
import CaseQuestion from "@/components/CaseQuestion";
import styles from "../clinical-cases.module.css";

export default async function ClinicalCasePage({ params }: { params: Promise<{ cas: string }> }) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims?.sub) redirect("/connexion");

  const { cas } = await params;
  const item = studyCases.find(candidate => candidate.id === cas);
  if (!item) notFound();

  return <main className={styles.page}>
    <Link href={`/cours-revisions/cas-cliniques#${item.subject}`}>← Tous les cas cliniques</Link>
    <p className={styles.subjectLabel}>{caseSubjects[item.subject]}</p>
    <h1>{item.title}</h1>
    <article className={styles.card}>
      <p>{item.context}</p>
      {item.questions.map(question => <CaseQuestion key={question.prompt} question={question} />)}
      <div className={styles.links}>
        <Link href={item.course}>Voir le cours</Link>
        <a href={item.source} target="_blank" rel="noreferrer">Source clinique</a>
      </div>
    </article>
  </main>;
}
