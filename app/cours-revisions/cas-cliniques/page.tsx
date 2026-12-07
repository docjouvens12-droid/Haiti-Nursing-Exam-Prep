import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { studyCases } from "@/lib/study-cases";
import CaseQuestion from "@/components/CaseQuestion";

export default async function ClinicalCasesPage() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims?.sub) redirect("/connexion");

  return <main style={{maxWidth:920,margin:"auto",padding:"26px 18px 100px"}}>
    <Link href="/cours-revisions">← Cours & Révisions</Link>
    <h1>Cas cliniques d’entraînement</h1>
    {studyCases.map(item => <article key={item.title} style={{background:"#fff",border:"1px solid #dfe6f0",borderRadius:16,padding:18,marginBottom:18,color:"#0b1f59"}}>
      <h2>{item.title}</h2>
      <p>{item.context}</p>
      {item.questions.map(question => <CaseQuestion key={question.prompt} question={question} />)}
      <p><Link href={item.course}>Voir le cours</Link></p>
      <p><a href={item.source} target="_blank" rel="noreferrer">Source clinique</a></p>
    </article>)}
  </main>;
}
