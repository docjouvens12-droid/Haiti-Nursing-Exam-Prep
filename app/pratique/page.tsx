import { normalizedQuestion, questionStructureIssues } from "@/lib/question-quality";
import { REVIEW_DELAY_MS } from "@/lib/study-review";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import QuestionInteractiveAvancee from "@/components/QuestionInteractiveAvancee";
import PracticeFilters from "@/components/PracticeFilters";
import { CATEGORIES_QUESTIONS, libelleCategorie } from "@/lib/categories";
import "./pratique.css";
import "./qcm-mobile.css";

type SearchParams = {
  categorie?: string;
  sous_categorie?: string;
  annee?: string;
  nombre?: string;
  statut?: string;
  chrono?: string;
  correction?: string;
  reprise?: string;
};

type PracticeStatus = "toutes" | "nouvelles" | "incorrectes" | "favorites";
type CorrectionMode = "immediate" | "fin";

const SESSION_SIZES = [10, 25, 50, 100] as const;

// Keep existing database rows and saved student results; only hide repeated
// question wording within each newly generated practice session.
function sansDoublons(questions: any[], nombre: number) {
  const dejaVues = new Set<string>();
  return questions.filter((q) => {
    const normalise = normalizedQuestion(q.question);
    if (questionStructureIssues(q).length || dejaVues.has(normalise)) return false;
    dejaVues.add(normalise);
    return true;
  }).slice(0, nombre);
}
const PRACTICE_STATUSES: { value: PracticeStatus; label: string }[] = [
  { value: "toutes", label: "Toutes les questions" },
  { value: "nouvelles", label: "Nouvelles" },
  { value: "incorrectes", label: "Incorrectes" },
  { value: "favorites", label: "Favorites" },
];

async function fetchPagedIds(buildQuery: (from: number, to: number) => any) {
  const ids: string[] = [];
  const pageSize = 1000;
  for (let from = 0; ; from += pageSize) {
    const { data, error } = await buildQuery(from, from + pageSize - 1);
    if (error) throw error;
    const rows = (data ?? []) as { question_id?: string | null; id?: string | null }[];
    ids.push(...rows.map((row) => row.question_id ?? row.id).filter(Boolean) as string[]);
    if (rows.length < pageSize) break;
  }
  return ids;
}

export default async function Pratique({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = await searchParams;
  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  if (!claimsData?.claims) redirect("/connexion");

  const userId = String(claimsData.claims.sub);
  const categorieSelectionnee = (params.categorie ?? "").trim();
  const sousCategorieSelectionnee = (params.sous_categorie ?? "").trim();
  const anneeSelectionnee = (params.annee ?? "").trim();
  const statutDemande = (params.statut ?? "toutes").trim() as PracticeStatus;
  const statutSelectionne: PracticeStatus = PRACTICE_STATUSES.some((item) => item.value === statutDemande) ? statutDemande : "toutes";
  const chronometreActif = params.chrono === "oui";
  const correctionDemandee = (params.correction ?? "immediate").trim() as CorrectionMode;
  const modeCorrection: CorrectionMode = correctionDemandee === "fin" ? "fin" : "immediate";
  const nombreDemande = Number(params.nombre ?? 25);
  const nombreQuestions = SESSION_SIZES.includes(nombreDemande as (typeof SESSION_SIZES)[number]) ? nombreDemande : 25;

  const applyScope = (query: any) => {
    let scoped = query;
    if (categorieSelectionnee) scoped = scoped.eq("categorie", categorieSelectionnee);
    if (sousCategorieSelectionnee) scoped = scoped.eq("sous_categorie", sousCategorieSelectionnee);
    if (anneeSelectionnee) scoped = scoped.eq("annee", Number(anneeSelectionnee));
    return scoped;
  };

  let questions: any[] = [];

  if (statutSelectionne === "incorrectes" && params.reprise === "oui") {
    const { data } = await supabase.from("user_answers")
      .select("question_id,correcte,answered_at,questions(id,annee,categorie,sous_categorie,question,option_a,option_b,option_c,option_d,bonne_reponse,explication)")
      .eq("user_id", userId).order("answered_at", { ascending:false }).limit(1000);
    const seen = new Set<string>();
    const overdue: { question: NonNullable<typeof data>[number]["questions"]; answeredAt: number }[] = [];
    for (const row of data ?? []) {
      if (seen.has(row.question_id)) continue;
      seen.add(row.question_id);
      const question = Array.isArray(row.questions) ? row.questions[0] : row.questions;
      const answeredAt = Date.parse(row.answered_at);
      if (!question || row.correcte || !(answeredAt <= Date.now() - REVIEW_DELAY_MS)) continue;
      if (categorieSelectionnee && question.categorie !== categorieSelectionnee) continue;
      if (sousCategorieSelectionnee && question.sous_categorie !== sousCategorieSelectionnee) continue;
      if (anneeSelectionnee && String(question.annee) !== anneeSelectionnee) continue;
      overdue.push({ question: row.questions, answeredAt });
    }
    questions = overdue.sort((a,b) => a.answeredAt - b.answeredAt)
      .map(({question}) => Array.isArray(question) ? question[0] : question);
  } else if (statutSelectionne === "toutes") {
    const { data } = await applyScope(
      supabase
        .from("questions")
        .select("id,annee,categorie,sous_categorie,question,option_a,option_b,option_c,option_d,bonne_reponse,explication")
        .order("id")
        .limit(Math.min(1000, nombreQuestions * 4))
    );
    questions = data ?? [];
  } else {
    const scopedIds = await fetchPagedIds((from, to) =>
      applyScope(supabase.from("questions").select("id").order("id").range(from, to))
    );

    let eligible = new Set<string>();
    if (statutSelectionne === "favorites") {
      const favoriteIds = await fetchPagedIds((from, to) => supabase.from("favorites").select("question_id").eq("user_id", userId).range(from, to));
      eligible = new Set(favoriteIds);
    } else {
      const answeredIds = await fetchPagedIds((from, to) => supabase.from("user_answers").select("question_id").eq("user_id", userId).range(from, to));
      if (statutSelectionne === "nouvelles") {
        const answered = new Set(answeredIds);
        eligible = new Set(scopedIds.filter((id) => !answered.has(id)));
      } else {
        const incorrectIds = await fetchPagedIds((from, to) => supabase.from("user_answers").select("question_id").eq("user_id", userId).eq("correcte", false).range(from, to));
        eligible = new Set(incorrectIds);
      }
    }

    const selectedIds = scopedIds.filter((id) => eligible.has(id)).slice(0, Math.min(1000, nombreQuestions * 4));
    if (selectedIds.length > 0) {
      const { data } = await supabase.from("questions").select("id,annee,categorie,sous_categorie,question,option_a,option_b,option_c,option_d,bonne_reponse,explication").in("id", selectedIds);
      const byId = new Map((data ?? []).map((question: any) => [question.id, question]));
      questions = selectedIds.map((id) => byId.get(id)).filter(Boolean);
    }
  }

  questions = sansDoublons(questions, nombreQuestions);

  const [{ data: taxonomyData }, { data: anneesData }] = await Promise.all([
    supabase.from("questions").select("categorie,sous_categorie").not("categorie", "is", null),
    supabase.from("questions").select("annee").not("annee", "is", null),
  ]);

  const categoriesExistantes = Array.from(new Set((taxonomyData ?? []).map((x) => x.categorie).filter(Boolean) as string[]));
  const categoriesPrincipales = CATEGORIES_QUESTIONS.filter((categorie) => categoriesExistantes.includes(categorie));
  const categoriesSupplementaires = categoriesExistantes.filter((categorie) => !CATEGORIES_QUESTIONS.includes(categorie as any)).sort((a, b) => a.localeCompare(b, "fr"));
  const categories = [...categoriesPrincipales, ...categoriesSupplementaires];
  const annees = Array.from(new Set((anneesData ?? []).map((x) => x.annee).filter(Boolean))).sort((a, b) => Number(b) - Number(a));
  const statutLabel = statutSelectionne === "incorrectes" && params.reprise === "oui" ? "Erreurs à reprendre après 3 jours" : PRACTICE_STATUSES.find((item) => item.value === statutSelectionne)?.label ?? "Toutes les questions";
  const correctionLabel = modeCorrection === "immediate" ? "Après chaque question" : "À la fin de la série";
  const cleGroupe = `${params.reprise === "oui" ? "reprise-" : ""}${categorieSelectionnee || "toutes"}-${sousCategorieSelectionnee || "toutes"}-${anneeSelectionnee || "toutes"}-${statutSelectionne}-${nombreQuestions}-${chronometreActif ? "chrono" : "libre"}-${modeCorrection}`;

  return (
    <div className="practice-shell">
      <aside className="practice-sidebar">
        <Link href="/tableau-de-bord" className="brand-lockup"><img src="/pwa-icon.svg" alt="" width={42} height={42} style={{borderRadius:10,flexShrink:0}} /><span><strong>Haiti Nursing</strong><small>EXAM PREP</small></span></Link>
        <nav className="side-nav">
          <Link href="/tableau-de-bord">⌂ <span>Accueil</span></Link>
          <Link className="active" href="/pratique">✎ <span>Questions</span></Link>
          <Link href="/examens">▣ <span>Examens</span></Link>
          <Link href="/questions-incorrectes">⊗ <span>Questions incorrectes</span></Link>
          <Link href="/favoris">♡ <span>Favoris</span></Link>
          <Link href="/nightingale">✦ <span>Nightingale AI</span></Link>
        </nav>
        <div className="practice-sidebar-note"><strong>Conseil d’étude</strong><p>Choisissez la correction immédiate pour apprendre question par question, ou la correction à la fin pour vous tester sans voir les réponses pendant la série.</p></div>
      </aside>

      <main className="practice-main">
        <header className="practice-topbar"><div><span className="practice-breadcrumb">Accueil / Questions</span><h1>Pratique de questions</h1></div></header>
        <section className="practice-content">
          <div className="practice-filter-card">
            <div><span className="practice-eyebrow">Programme infirmier haïtien</span><h2>Choisissez le domaine que vous souhaitez réviser</h2><p>Configurez votre série, puis choisissez si vous voulez voir les corrections après chaque question ou seulement à la fin.</p></div>
            <PracticeFilters
              categories={categories}
              topicRows={taxonomyData ?? []}
              statuses={PRACTICE_STATUSES}
              sessionSizes={SESSION_SIZES}
              annees={annees}
              initial={{ categorie: categorieSelectionnee, sousCategorie: sousCategorieSelectionnee, statut: statutSelectionne, nombre: nombreQuestions, chrono: chronometreActif, annee: anneeSelectionnee, correction: modeCorrection }}
            />
          </div>

          <div className="practice-session-summary">
            <div><span>Catégorie</span><strong>{categorieSelectionnee ? libelleCategorie(categorieSelectionnee) : "Toutes"}</strong></div>
            <div><span>Thématique</span><strong>{sousCategorieSelectionnee || "Toutes"}</strong></div>
            <div><span>Type</span><strong>{statutLabel}</strong></div>
            <div><span>Correction</span><strong>{correctionLabel}</strong></div>
            <div><span>Chronomètre</span><strong>{chronometreActif ? "Activé" : "Désactivé"}</strong></div>
            <div><span>Questions chargées</span><strong>{questions.length} / {nombreQuestions}</strong></div>
          </div>

          {questions.length === 0 ? (
            <div className="practice-empty-state"><span>?</span><h2>Aucune question trouvée</h2><p>Aucune question ne correspond à ces filtres pour votre compte. Modifiez le type de questions, la catégorie ou la thématique.</p></div>
          ) : (
            <QuestionInteractiveAvancee key={cleGroupe} questions={questions} chronometre={chronometreActif} correctionMode={modeCorrection} />
          )}
        </section>
      </main>
    </div>
  );
}
