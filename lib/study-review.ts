export function courseForTopic(category?: string | null, topic?: string | null) {
  const label = (topic ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const system = [
    [/electrolyt|acido.bas|hydratation|kaliemi|natremi|potassium|sodium/, "equilibre-hydroelectrolytique"],
    [/cardiovasc|cardiaque/, "cardiovasculaire"],
    [/respiratoire/, "respiratoire"],
    [/neurolog/, "neurologie"],
    [/digest|gastro/, "gastro-intestinal"],
    [/renal|renaux/, "renal"],
    [/endocrin|diabete/, "endocrinologie"],
    [/hematolog|anemi/, "hematologie"],
    [/signes vitaux|constantes/, "fondements/constantes-douleur"],
  ] as const;
  const chapter = system.find(([pattern]) => pattern.test(label))?.[1];
  return "/cours-revisions" + (chapter ? "/" + chapter : category === "Pédiatrie" ? "/pediatrie/maladies-pediatriques" : "");
}

export function practiceForTopic(category: string, topic: string, status = "toutes") {
  return "/pratique?" + new URLSearchParams({ categorie: category, sous_categorie: topic, nombre: "10", statut: status });
}

export const REVIEW_DELAY_MS = 3 * 24 * 60 * 60 * 1000;

export function examBankLabel(authenticity: string | null) {
  const value = (authenticity ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  if (/reconstitu/.test(value)) return "Examen reconstitué";
  if (/^(annale verifiee|annale_verifiee)$/.test(value)) return "Annale vérifiée";
  if (/entrainement|original/.test(value)) return "Questions d’entraînement";
  return "Provenance à vérifier";
}
