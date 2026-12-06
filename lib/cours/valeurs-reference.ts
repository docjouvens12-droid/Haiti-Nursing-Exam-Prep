type Source = readonly [nom: string, url: string];

export type TableauReference = {
  titre: string;
  contexte: string;
  colonnes: readonly [string, string, ...string[]];
  lignes: readonly (readonly [string, string, ...string[]])[];
  sources: readonly Source[];
};

const bilanMetabolique = ["MedlinePlus — Bilan métabolique", "https://medlineplus.gov/ency/article/003468.htm"] as const;
const laboratoire = "Chez l’adulte. Pour un résultat clinique, utiliser l’intervalle et les unités du laboratoire.";

const constantes: TableauReference = {
  titre: "Constantes vitales de l’adulte",
  contexte: "Repères pour un adulte en bonne santé, au repos. Interpréter la température selon la méthode de mesure.",
  colonnes: ["Paramètre", "Valeur de référence"],
  lignes: [
    ["Pouls", "60–100 battements/min"],
    ["Fréquence respiratoire", "12–18 respirations/min"],
    ["Pression artérielle", "90/60 à 120/80 mmHg"],
    ["Température", "36,5–37,3 °C"],
  ],
  sources: [["MedlinePlus — Signes vitaux", "https://medlineplus.gov/ency/article/002341.htm"]],
};

const electrolytes: TableauReference = {
  titre: "Électrolytes sanguins",
  contexte: laboratoire,
  colonnes: ["Paramètre", "Intervalle indicatif"],
  lignes: [
    ["Sodium", "135–145 mmol/L"],
    ["Potassium", "3,7–5,2 mmol/L"],
    ["Chlorure", "96–106 mmol/L"],
    ["Calcium total", "2,13–2,55 mmol/L (8,5–10,2 mg/dL)"],
    ["Magnésium sérique", "0,70–0,91 mmol/L (1,7–2,2 mg/dL)"],
  ],
  sources: [bilanMetabolique, ["MedlinePlus — Magnésium sérique", "https://medlineplus.gov/ency/article/003487.htm"]],
};

const gazArteriel: TableauReference = {
  titre: "Gaz du sang artériel",
  contexte: laboratoire + " Tenir compte de l’altitude et de l’oxygène administré pour interpréter la PaO₂.",
  colonnes: ["Paramètre", "Intervalle indicatif"],
  lignes: [
    ["pH", "7,35–7,45"],
    ["PaCO₂", "35–45 mmHg"],
    ["HCO₃⁻", "22–26 mmol/L"],
    ["PaO₂", "75–100 mmHg"],
  ],
  sources: [["MedlinePlus — Gaz du sang artériel", "https://medlineplus.gov/lab-tests/arterial-blood-gas-abg-test/"]],
};

const renal: TableauReference = {
  titre: "Bilan biologique rénal",
  contexte: laboratoire + " Interpréter la créatinine avec le débit de filtration glomérulaire estimé et l’évolution des résultats.",
  colonnes: ["Paramètre", "Intervalle indicatif"],
  lignes: [
    ["Créatinine sanguine", "53–115 µmol/L (0,6–1,3 mg/dL)"],
    ["Azote uréique sanguin (BUN)", "6–20 mg/dL"],
  ],
  sources: [bilanMetabolique],
};

const hemogramme: TableauReference = {
  titre: "Hémogramme de l’adulte (NFS)",
  contexte: laboratoire + " L’altitude et la grossesse peuvent modifier les valeurs attendues.",
  colonnes: ["Paramètre", "Intervalle indicatif"],
  lignes: [
    ["Hémoglobine — femme", "12–16 g/dL"],
    ["Hémoglobine — homme", "13–18 g/dL"],
    ["Leucocytes", "4,5–11 × 10⁹/L"],
    ["Plaquettes", "150–400 × 10⁹/L"],
    ["Volume globulaire moyen (VGM)", "80–100 fL"],
  ],
  sources: [
    ["MedlinePlus — Hémogramme", "https://medlineplus.gov/ency/article/003642.htm"],
    ["MedlinePlus — Numération plaquettaire", "https://medlineplus.gov/ency/article/003647.htm"],
  ],
};

const diabete: TableauReference = {
  titre: "Glycémie à jeun et HbA1c — seuils diagnostiques",
  contexte: "Repères hors grossesse. La glycémie plasmatique à jeun se mesure après au moins 8 heures de jeûne. Un second test est généralement nécessaire pour confirmer le diagnostic.",
  colonnes: ["Catégorie", "Glycémie à jeun", "HbA1c"],
  lignes: [
    ["Plage usuelle selon les critères de dépistage", "< 100 mg/dL", "< 5,7 %"],
    ["Prédiabète", "100–125 mg/dL", "5,7–6,4 %"],
    ["Diabète", "≥ 126 mg/dL", "≥ 6,5 %"],
  ],
  sources: [["NIDDK — Tests et diagnostic du diabète", "https://www.niddk.nih.gov/health-information/diabetes/overview/tests-diagnosis"]],
};

const sourcePediatrie = ["Société canadienne de pédiatrie — Constantes vitales selon l’âge", "https://cps.ca/en/documents/position/diagnosis-and-management-of-sepsis-in-the-paediatric-patient"] as const;

const pediatrie: TableauReference = {
  titre: "Fréquences cardiaque et respiratoire selon l’âge",
  contexte: "La fréquence cardiaque indiquée est celle de l’enfant éveillé. Interpréter les mesures en tenant compte de l’état clinique et de leur évolution.",
  colonnes: ["Groupe d’âge", "Pouls (battements/min)", "Respiration (cycles/min)"],
  lignes: [
    ["Nourrisson", "100–180", "30–53"],
    ["Jeune enfant", "98–140", "22–37"],
    ["Âge préscolaire", "80–120", "20–28"],
    ["Âge scolaire", "75–118", "18–25"],
    ["Adolescent", "60–100", "12–20"],
  ],
  sources: [sourcePediatrie],
};

const nouveauNe: TableauReference = {
  titre: "Constantes du nouveau-né",
  contexte: "Repères pour l’examen néonatal. Relever la respiration sur une minute chez un bébé calme.",
  colonnes: ["Paramètre", "Valeur de référence"],
  lignes: [
    ["Pouls à l’éveil", "100–205 battements/min"],
    ["Pouls pendant le sommeil", "90–160 battements/min"],
    ["Fréquence respiratoire au calme", "30–60 respirations/min"],
  ],
  sources: [
    sourcePediatrie,
    ["OMS — Examen du nouveau-né", "https://cdn.who.int/media/docs/default-source/mca-documents/nbh/enc-course/modules/8-facilitator-notes-examination-of-the-newborn-16.03.22.pdf#page=26"],
  ],
};

export const tableauxParChapitre: Readonly<Partial<Record<string, readonly TableauReference[]>>> = {
  "fondements/constantes-douleur": [constantes],
  "fondements/perfusion-hydrique": [electrolytes],
  "fondements/prelevements": [hemogramme],
  "equilibre-hydroelectrolytique": [electrolytes, gazArteriel],
  respiratoire: [gazArteriel],
  endocrinologie: [diabete],
  renal: [renal, electrolytes],
  hematologie: [hemogramme],
  "pediatrie/croissance-developpement": [pediatrie],
  "pediatrie/nouveau-ne": [nouveauNe],
  "pediatrie/urgences-pediatriques": [pediatrie],
};
