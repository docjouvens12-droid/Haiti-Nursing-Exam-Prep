import styles from "./AnatomyFigures.module.css";

type Diagramme = { titre: string; etapes: string[]; note?: string; mode?: "repères" | "branches"; source?: string };

const diagrammes: Record<string, Diagramme[]> = {
  respiratoire: [
    { titre: "Trajet de l’air", etapes: ["Nez / bouche", "Pharynx et larynx", "Trachée", "Bronches et bronchioles", "Alvéoles"] },
    { titre: "Échanges gazeux alvéolaires", mode: "repères", etapes: ["O₂ : air alvéolaire → sang capillaire → veines pulmonaires → cœur gauche", "CO₂ : sang capillaire → air alvéolaire → expiration"], note: "Ces échanges se produisent simultanément. Ils dépendent de la ventilation et de la perfusion pulmonaire.", source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/22-4-gas-exchange" },
  ],
  neurologie: [
    { titre: "Organisation du système nerveux", mode: "repères", etapes: ["Système nerveux central : encéphale et moelle épinière", "Système nerveux périphérique : nerfs reliant le système central aux muscles, organes et récepteurs"] },
    { titre: "Voie fonctionnelle simplifiée", etapes: ["Stimulus sensoriel", "Message afférent vers le SNC", "Intégration cérébrale ou médullaire", "Message efférent", "Réponse motrice ou autonome"], note: "Les fonctions neurologiques dépendent d’une perfusion cérébrale et d’une oxygénation adéquates." },
  ],
  "gastro-intestinal": [
    { titre: "Trajet digestif", etapes: ["Bouche", "Œsophage", "Estomac", "Intestin grêle", "Côlon", "Rectum et anus"] },
    { titre: "Digestion et absorption", mode: "repères", etapes: ["Foie : production de bile", "Vésicule : stockage de la bile", "Pancréas : enzymes digestives", "Duodénum : mélange des sécrétions", "Intestin grêle : absorption des nutriments"], note: "Le foie, la vésicule biliaire et le pancréas sont des organes annexes : les aliments ne les traversent pas." },
  ],
  renal: [
    { titre: "Voies urinaires", etapes: ["Reins", "Uretères", "Vessie", "Urètre", "Élimination de l’urine"] },
    { titre: "Formation de l’urine dans le néphron", etapes: ["Filtration glomérulaire", "Réabsorption tubulaire", "Sécrétion tubulaire", "Concentration dans le tube collecteur", "Urine finale"], note: "Les reins participent aussi à l’équilibre hydro-électrolytique, acido-basique et à la régulation de la pression artérielle." },
  ],
  endocrinologie: [
    { titre: "Axes hormonaux", etapes: ["Hypothalamus", "Hypophyse", "Glande endocrine cible", "Hormone périphérique", "Organe cible"] },
    { titre: "Exemple : régulation de la glycémie", etapes: ["Glycémie augmente", "Pancréas sécrète de l’insuline", "Entrée et stockage du glucose", "Glycémie diminue", "Rétrocontrôle"], note: "Les systèmes endocriniens fonctionnent souvent par boucles de rétrocontrôle qui stabilisent l’environnement interne." },
  ],
  hematologie: [
    { titre: "Hématopoïèse", mode: "branches", etapes: ["Cellules souches hématopoïétiques de la moelle osseuse", "Globules rouges", "Globules blancs", "Plaquettes"] },
    { titre: "Hémostase simplifiée", etapes: ["Lésion vasculaire", "Vasoconstriction", "Adhésion et agrégation plaquettaire", "Cascade de coagulation", "Caillot de fibrine"], note: "Les globules rouges transportent surtout l’oxygène, les leucocytes participent à la défense et les plaquettes à l’hémostase." },
  ],
};

export default function SystemAnatomyDiagrams({ systeme }: { systeme: string }) {
  const items = diagrammes[systeme];
  if (!items?.length) return null;

  return <section className={styles.gallery}>
    <h2>Schémas explicatifs</h2>
    {items.map((diagramme) => (
      <figure className={styles.figure} key={diagramme.titre}>
        <figcaption>{diagramme.titre}</figcaption>
        <ol className={`${styles.flow} ${diagramme.mode === "branches" ? styles.branches : diagramme.mode === "repères" ? styles.points : ""}`}>
          {diagramme.etapes.map((etape, index) => (
            <li key={etape}>{!diagramme.mode && <span aria-hidden="true">{index + 1}</span>}{etape}</li>
          ))}
        </ol>
        {diagramme.note && <p className={styles.note}>{diagramme.note}</p>}
        {diagramme.source && <a href={diagramme.source} target="_blank" rel="noreferrer">Référence pédagogique</a>}
      </figure>
    ))}
  </section>;
}
