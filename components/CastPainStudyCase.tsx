import ProgressiveClinicalCase from "./ProgressiveClinicalCase";
import type { CaseQuestionData } from "@/lib/study-cases";

const questions: CaseQuestionData[] = [
  {
    prompt: "Quel élément doit faire suspecter une complication urgente ?",
    choices: [
      "L’heure de pose du plâtre, prise isolément",
      "Une douleur croissante malgré l’analgésie, associée à de nouveaux fourmillements",
      "La présence d’un pouls, prise isolément",
    ],
    correct: 1,
    rationale: "Une douleur disproportionnée qui s’aggrave malgré l’analgésie et des paresthésies nouvelles font suspecter un syndrome des loges. Un pouls peut encore être palpable.",
    creole: "Doulè k ap ogmante malgre medikaman, ansanm ak nouvo sansasyon pikotman, ka fè sispèk sendwòm konpatiman. Poul la ka toujou prezan.",
  },
  {
    prompt: "Quelle est la priorité infirmière ?",
    choices: [
      "Attendre la prochaine évaluation programmée",
      "Se contenter de noter le score de douleur",
      "Alerter immédiatement l’équipe et réévaluer l’état neurovasculaire distal sans retarder l’alerte",
    ],
    correct: 2,
    rationale: "Une atteinte neurovasculaire possible exige une prise en charge urgente. L’alerte et la réévaluation du membre peuvent se faire en parallèle.",
    creole: "Rele ekip la tousuit. Retcheke sikilasyon, sansasyon ak mouvman nan pati manm nan ki pi lwen an san sa pa retade alèt la.",
  },
  {
    prompt: "Quelles informations transmettre à l’équipe ?",
    choices: [
      "L’heure et l’évolution des symptômes, les constatations distales et les actions déjà entreprises",
      "Le score de douleur seul",
      "La couleur du plâtre et la date de sortie prévue",
    ],
    correct: 0,
    rationale: "Les changements de douleur, de sensibilité, de motricité et de perfusion aident l’équipe à apprécier l’évolution. Indiquer aussi l’heure et les mesures prises.",
    creole: "Bay lè sentòm yo kòmanse, kijan doulè, sansasyon, mouvman ak sikilasyon chanje, ansanm ak sa ou deja fè.",
  },
];

export default function CastPainStudyCase() {
  return (
    <section id="cas-douleur-sous-platre" aria-labelledby="titre-cas-douleur-sous-platre"
      style={{ scrollMarginTop: 96, marginTop: 22, paddingTop: 16, borderTop: "1px solid #dfe6f0" }}>
      <h3 id="titre-cas-douleur-sous-platre" style={{ color: "#0b1f59", margin: "0 0 8px" }}>Cas clinique · Douleur croissante sous un plâtre</h3>
      <p style={{ color: "#334155", lineHeight: 1.65 }}>
        Quelques heures après la pose d’un plâtre pour une fracture de jambe, un adulte signale une douleur qui augmente malgré l’analgésie prescrite. Il ressent de nouveaux fourmillements aux orteils. Le pouls distal reste palpable.
      </p>
      <ProgressiveClinicalCase questions={questions} updates={[
        "À la réévaluation, la douleur augmente à l’étirement passif des orteils. Le pouls distal est toujours palpable.",
        "L’équipe arrive pendant la réévaluation. Il faut lui transmettre les observations et la chronologie.",
      ]} />
      <a href="https://www.rch.org.au/rchcpg/hospital_clinical_guideline_index/Neurovascular_observations/" target="_blank" rel="noreferrer">
        Source clinique · Royal Children’s Hospital, surveillance neurovasculaire
      </a>
    </section>
  );
}
