import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { caseSubjects, studyCases } from "@/lib/study-cases";
import styles from "./clinical-cases.module.css";

export default async function ClinicalCasesPage() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims?.sub) redirect("/connexion");

  return <main className={styles.page}>
    <Link href="/cours-revisions">← Cours & Révisions</Link>
    <h1>Cas cliniques d’entraînement</h1>
    <p>{studyCases.length} cas · {studyCases.reduce((total, item) => total + item.questions.length, 0)} questions</p>
    <div className={styles.subjects}>
      {Object.entries(caseSubjects).map(([subject, label]) => (
        <section className={styles.card} id={subject} key={subject}>
          <h2>{label}</h2>
          <ul className={styles.caseList}>
            {studyCases.filter(item => item.subject === subject).map(item => (
              <li key={item.id}>
                <Link href={`/cours-revisions/cas-cliniques/${item.id}`}>
                  <strong>{item.title}</strong>
                  <span>{item.questions.length} questions →</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  </main>;
}
