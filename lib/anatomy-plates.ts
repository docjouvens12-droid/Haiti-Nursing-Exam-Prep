type Plate = {
  id: string;
  title: string;
  filename: string;
  author?: string;
  licence?: "3.0" | "4.0" | "CC0" | "BY-SA 4.0";
  description: string;
  terms: readonly (readonly [string, string])[];
};

const plates: Record<string, Plate> = {
  coupe: {
    id: "coeur-interne", title: "Coupe interne du cœur", filename: "2008_Internal_Anatomy_of_the_HeartN.jpg",
    description: "Coupe montrant les cavités cardiaques, les gros vaisseaux et les structures internes du cœur.",
    terms: [["Right atrium", "Oreillette droite"], ["Left atrium", "Oreillette gauche"], ["Right ventricle", "Ventricule droit"], ["Left ventricle", "Ventricule gauche"], ["Aorta", "Aorte"], ["Pulmonary trunk", "Tronc pulmonaire"]],
  },
  coeur: {
    id: "coeur", title: "Les quatre valves du cœur", filename: "2011_Heart_Valves.jpg",
    description: "Vue des quatre valves cardiaques et de leur position relative.",
    terms: [["Tricuspid valve", "Valve tricuspide"], ["Mitral valve", "Valve mitrale"], ["Pulmonary valve", "Valve pulmonaire"], ["Aortic valve", "Valve aortique"]],
  },
  respiration: {
    id: "respiration", title: "Les voies respiratoires et les poumons", filename: "2301_Major_Respiratory_Organs.jpg",
    description: "Repères des voies aériennes supérieures, de la trachée, des bronches et du diaphragme.",
    terms: [["Nasal cavity", "Cavité nasale"], ["Larynx", "Larynx"], ["Trachea", "Trachée"], ["Bronchus", "Bronche"], ["Lung", "Poumon"], ["Diaphragm", "Diaphragme"]],
  },
  alveoles: {
    id: "alveoles", title: "Bronchioles et alvéoles pulmonaires", filename: "2309_The_Respiratory_Zone.jpg",
    description: "Agrandissement de la zone où le sang capillaire échange l’oxygène et le dioxyde de carbone avec l’air alvéolaire.",
    terms: [["Respiratory bronchiole", "Bronchiole respiratoire"], ["Alveolar duct", "Canal alvéolaire"], ["Alveolar sac", "Sac alvéolaire"], ["Alveolus", "Alvéole"], ["Capillary network", "Réseau capillaire"]],
  },
  nerfs: {
    id: "nerfs", title: "Système nerveux central et périphérique", filename: "1201_Overview_of_Nervous_System.jpg", licence: "4.0",
    description: "Vue d’ensemble de l’encéphale, de la moelle épinière et du réseau nerveux périphérique.",
    terms: [["Brain", "Encéphale"], ["Spinal cord", "Moelle épinière"], ["Central nervous system", "Système nerveux central"], ["Peripheral nervous system", "Système nerveux périphérique"]],
  },
  digestion: {
    id: "digestion", title: "Le tube digestif et les organes annexes", filename: "2401_Components_of_the_Digestive_System.jpg",
    description: "Trajet des aliments et position du foie, de la vésicule biliaire et du pancréas.",
    terms: [["Esophagus", "Œsophage"], ["Stomach", "Estomac"], ["Liver", "Foie"], ["Gallbladder", "Vésicule biliaire"], ["Pancreas", "Pancréas"], ["Small intestine", "Intestin grêle"], ["Large intestine", "Gros intestin"]],
  },
  endocrine: {
    id: "endocrine", title: "Les principales glandes endocrines", filename: "1801_The_Endocrine_System.jpg",
    description: "Localisation des glandes endocrines dans le corps.",
    terms: [["Pituitary gland", "Hypophyse"], ["Thyroid gland", "Thyroïde"], ["Adrenal gland", "Surrénale"], ["Pancreas", "Pancréas"], ["Ovary", "Ovaire"], ["Testis", "Testicule"]],
  },
  urinaire: {
    id: "urinaire", title: "L’appareil urinaire", filename: "Urinary_system.jpg", author: "Robystarm07", licence: "CC0",
    description: "Les reins, les uretères, la vessie et l’urètre.",
    terms: [["Kidney", "Rein"], ["Ureter", "Uretère"], ["Bladder", "Vessie"], ["Urethra", "Urètre"]],
  },
  sang: {
    id: "sang", title: "Trois types de granulocytes", filename: "0337_Hematopoiesis.jpg", licence: "4.0",
    description: "Comparaison de trois globules blancs : neutrophile, éosinophile et basophile.",
    terms: [["Neutrophil", "Neutrophile"], ["Eosinophil", "Éosinophile"], ["Basophil", "Basophile"]],
  },
  reproduction: {
    id: "reproduction", title: "Les organes reproducteurs internes féminins", filename: "Basic_Female_Reproductive_System_(English).svg", author: "Svenskbygderna, d’après LouisBB", licence: "BY-SA 4.0",
    description: "Vue frontale montrant les ovaires, les trompes, l’utérus et le col.",
    terms: [["Ovary", "Ovaire"], ["Fallopian tube", "Trompe utérine"], ["Uterus", "Utérus"], ["Cervix", "Col de l’utérus"], ["Vagina", "Vagin"]],
  },
};

const chapters: Record<string, string[]> = {
  cardiovasculaire: ["coupe", "coeur"], respiratoire: ["respiration", "alveoles"], neurologie: ["nerfs"],
  "gastro-intestinal": ["digestion"], renal: ["urinaire"], endocrinologie: ["endocrine"], hematologie: ["sang"],
  "maternite/grossesse": ["reproduction"], "maternite/travail-accouchement": ["reproduction"],
  "pediatrie/maladies-pediatriques": ["respiration"],
  "fiche-121": ["coupe", "coeur"], "fiche-140": ["respiration", "alveoles"], "fiche-157": ["nerfs"],
  "fiche-174": ["digestion"], "fiche-195": ["endocrine"], "fiche-210": ["urinaire"], "fiche-398": ["reproduction"],
};

export function anatomyPlatesFor(chapter: string) {
  return (chapters[chapter] ?? []).map(id => {
    const plate = plates[id];
    const licence = plate.licence ?? "3.0";
    return {
      ...plate,
      src: `/anatomie/${plate.id}.${plate.filename.endsWith(".svg") ? "svg" : "webp"}`,
      source: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(plate.filename)}`,
      licenceLabel: licence === "CC0" ? "CC0 1.0" : licence === "BY-SA 4.0" ? "CC BY-SA 4.0" : `CC BY ${licence}`,
      licenceUrl: licence === "CC0" ? "https://creativecommons.org/publicdomain/zero/1.0/" : licence === "BY-SA 4.0" ? "https://creativecommons.org/licenses/by-sa/4.0/" : `https://creativecommons.org/licenses/by/${licence}/`,
      author: plate.author ?? "OpenStax College",
    };
  });
}
