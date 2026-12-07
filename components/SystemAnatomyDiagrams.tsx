import styles from "./AnatomyFigures.module.css";

const physiologySource = "https://openstax.org/books/anatomy-and-physiology-2e/pages/";

type Diagramme = { titre: string; etapes: string[]; note?: string; mode?: "repères" | "branches"; source?: string };

const diagrammes: Record<string, Diagramme[]> = {
  respiratoire: [
    { titre: "Trajet de l’air", etapes: ["Nez / bouche", "Pharynx et larynx", "Trachée", "Bronches et bronchioles", "Alvéoles"] },
    { titre: "Échanges gazeux alvéolaires", mode: "repères", etapes: ["O₂ : air alvéolaire → sang capillaire → veines pulmonaires → cœur gauche", "CO₂ : sang capillaire → air alvéolaire → expiration"], note: "Ces échanges se produisent simultanément. Ils dépendent de la ventilation et de la perfusion pulmonaire.", source: "https://openstax.org/books/anatomy-and-physiology-2e/pages/22-4-gas-exchange" },
  ],
  neurologie: [
    { titre: "Organisation du système nerveux", mode: "repères", etapes: ["Système nerveux central : encéphale et moelle épinière", "Système nerveux périphérique : nerfs reliant le système central aux muscles, organes et récepteurs"] },
    {
      titre: "Du stimulus à la réponse : réflexe de retrait",
      etapes: [
        "Récepteur cutané : détecte un stimulus douloureux.",
        "Neurone sensitif : conduit le message afférent vers la moelle épinière.",
        "Moelle épinière : des interneurones relaient le signal.",
        "Neurone moteur : conduit le message efférent vers les muscles fléchisseurs.",
        "Réponse : les muscles se contractent et le membre se retire.",
      ],
      note: "Le retrait peut commencer avant la perception consciente de la douleur.",
      source: physiologySource + "14-3-motor-responses",
    },
  ],
  "gastro-intestinal": [
    { titre: "Trajet digestif", etapes: ["Bouche", "Œsophage", "Estomac", "Intestin grêle", "Côlon", "Rectum et anus"] },
    {
      titre: "De la digestion à l’absorption",
      etapes: [
        "Bouche : la mastication fragmente les aliments et la salive commence la digestion de l’amidon.",
        "Estomac : le brassage forme le chyme et la digestion des protéines commence.",
        "Duodénum : la bile aide à disperser les graisses et les enzymes pancréatiques poursuivent la digestion.",
        "Intestin grêle : les produits de la digestion traversent la paroi vers le sang ou la lymphe.",
        "Côlon : l’eau et certains électrolytes continuent d’être absorbés avant l’évacuation des selles.",
      ],
      note: "La bile est produite par le foie et stockée dans la vésicule. Elle aide à disperser les graisses.",
      source: physiologySource + "23-7-chemical-digestion-and-absorption-a-closer-look",
    },
  ],
  renal: [
    { titre: "Voies urinaires", etapes: ["Reins", "Uretères", "Vessie", "Urètre", "Élimination de l’urine"] },
    {
      titre: "Formation de l’urine dans le néphron",
      etapes: [
        "Glomérule : une partie de l’eau et des petits solutés du sang passe dans la capsule de Bowman.",
        "Tubules : une partie de l’eau et des solutés du filtrat retourne au sang par réabsorption.",
        "Tubules : certaines substances passent du sang vers le liquide tubulaire par sécrétion.",
        "Canal collecteur : la quantité d’eau réabsorbée participe à la concentration de l’urine finale.",
      ],
      note: "La réabsorption et la sécrétion peuvent se produire dans plusieurs segments du tubule. Les flèches suivent ici le trajet général du filtrat.",
      source: physiologySource + "25-5-physiology-of-urine-formation",
    },
  ],
  endocrinologie: [
    { titre: "Axes hormonaux", etapes: ["Hypothalamus", "Hypophyse", "Glande endocrine cible", "Hormone périphérique", "Organe cible"] },
    {
      titre: "Glycémie : réponse à une hausse",
      etapes: ["Après un repas, la glycémie augmente.", "Les cellules bêta du pancréas libèrent de l’insuline.", "Les muscles et le tissu adipeux captent davantage de glucose. Le foie en stocke davantage et sa production de glucose diminue.", "La glycémie diminue, ce qui réduit la stimulation de la sécrétion d’insuline."],
      source: physiologySource + "17-9-the-endocrine-pancreas",
    },
    {
      titre: "Glycémie : réponse à une baisse",
      etapes: ["Entre les repas, la glycémie baisse.", "Les cellules alpha du pancréas libèrent du glucagon.", "Le foie libère davantage de glucose dans le sang.", "La glycémie remonte, ce qui réduit la stimulation de la sécrétion de glucagon."],
      source: physiologySource + "17-9-the-endocrine-pancreas",
    },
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
