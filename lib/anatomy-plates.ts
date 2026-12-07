type Plate = {
  id: string;
  title: string;
  filename: string;
  author?: string;
  licence?: "3.0" | "4.0" | "CC0" | "BY-SA 4.0" | "PD";
  description: string;
  crop?: readonly [left: number, top: number, width: number, height: number];
  terms: readonly (readonly [string, string, number, number])[];
};

const plates: Record<string, Plate> = {
  coupe: {
    id: "coeur-interne", title: "Coupe interne du cœur", filename: "2008_Internal_Anatomy_of_the_HeartN.jpg",
    description: "Coupe montrant les cavités cardiaques, les gros vaisseaux et les structures internes du cœur.",
    terms: [["Right atrium", "Oreillette droite", 36, 42], ["Left atrium", "Oreillette gauche", 59, 33], ["Right ventricle", "Ventricule droit", 40, 63], ["Left ventricle", "Ventricule gauche", 62, 63], ["Aorta", "Aorte", 49, 13], ["Pulmonary trunk", "Tronc pulmonaire", 50, 26]],
  },
  coeur: {
    id: "coeur", title: "Les quatre valves du cœur", filename: "2011_Heart_Valves.jpg",
    description: "Vue des quatre valves cardiaques et de leur position relative.",
    terms: [["Tricuspid valve", "Valve tricuspide", 34, 31], ["Mitral valve", "Valve mitrale", 63, 37], ["Pulmonary valve", "Valve pulmonaire", 49, 75], ["Aortic valve", "Valve aortique", 44, 54]],
  },
  respiration: {
    id: "respiration", title: "Les voies respiratoires et les poumons", filename: "2301_Major_Respiratory_Organs.jpg",
    description: "Repères des voies aériennes supérieures, de la trachée, des bronches et du diaphragme.",
    terms: [["Nasal cavity", "Cavité nasale", 35, 22], ["Larynx", "Larynx", 45, 40], ["Trachea", "Trachée", 47, 48], ["Left main bronchus", "Bronche principale gauche", 49, 61], ["Left lung", "Poumon gauche", 57, 72], ["Diaphragm", "Diaphragme", 57, 86]],
  },
  alveoles: {
    id: "alveoles", title: "Bronchioles et alvéoles pulmonaires", filename: "2309_The_Respiratory_Zone.jpg",
    description: "Agrandissement de la zone où le sang capillaire échange l’oxygène et le dioxyde de carbone avec l’air alvéolaire.",
    terms: [["Respiratory bronchiole", "Bronchiole respiratoire", 47, 49], ["Alveolar duct", "Canal alvéolaire", 39, 59], ["Alveolar sac", "Sac alvéolaire", 20, 74], ["Alveolus", "Alvéole", 54, 62], ["Capillary network", "Réseau capillaire", 67, 77]],
  },
  nerfs: {
    id: "nerfs", title: "Système nerveux central et périphérique", filename: "1201_Overview_of_Nervous_System.jpg", licence: "4.0",
    description: "Vue d’ensemble de l’encéphale, de la moelle épinière et du réseau nerveux périphérique.",
    terms: [["Brain", "Encéphale", 50, 9], ["Spinal cord", "Moelle épinière", 51, 19], ["Central nervous system", "Système nerveux central", 51, 13], ["Nerve", "Nerf périphérique", 36, 55]],
  },
  digestion: {
    id: "digestion", title: "Le tube digestif et les organes annexes", filename: "2401_Components_of_the_Digestive_System.jpg",
    description: "Trajet des aliments et position du foie, de la vésicule biliaire et du pancréas.",
    terms: [["Esophagus", "Œsophage", 49, 42], ["Stomach", "Estomac", 54, 62], ["Liver", "Foie", 36, 54], ["Gallbladder", "Vésicule biliaire", 40, 61], ["Pancreas", "Pancréas", 48, 67], ["Small intestine", "Intestin grêle", 50, 81], ["Large intestine", "Gros intestin", 63, 83]],
  },
  endocrine: {
    id: "endocrine", title: "Les principales glandes endocrines", filename: "1801_The_Endocrine_System.jpg",
    description: "Localisation des glandes endocrines dans le corps.",
    terms: [["Pituitary gland", "Hypophyse", 62, 13], ["Thyroid gland", "Thyroïde", 33, 31], ["Adrenal gland", "Surrénale", 27, 59], ["Pancreas", "Pancréas", 33, 65], ["Ovary", "Ovaire", 27, 79], ["Testis", "Testicule", 32, 90]],
  },
  urinaire: {
    id: "urinaire", title: "L’appareil urinaire", filename: "Urinary_system.jpg", author: "Robystarm07", licence: "CC0",
    description: "Les reins, les uretères, la vessie et l’urètre.",
    terms: [["Kidney", "Rein", 33, 35], ["Ureter", "Uretère", 38, 45], ["Bladder", "Vessie", 49, 55], ["Urethra", "Urètre", 50, 66]],
  },
  sang: {
    id: "sang", title: "Trois types de granulocytes", filename: "0337_Hematopoiesis.jpg", licence: "4.0",
    description: "Comparaison de trois globules blancs : neutrophile, éosinophile et basophile.",
    terms: [["Neutrophil", "Neutrophile", 11, 44], ["Eosinophil", "Éosinophile", 48, 42], ["Basophil", "Basophile", 86, 42]],
  },
  reproduction: {
    id: "reproduction", title: "Les organes reproducteurs internes féminins", filename: "Basic_Female_Reproductive_System_(English).svg", author: "Svenskbygderna, d’après LouisBB", licence: "BY-SA 4.0",
    description: "Vue frontale montrant les ovaires, les trompes, l’utérus et le col.",
    terms: [["Ovary", "Ovaire", 70, 52], ["Uterine tube", "Trompe utérine", 69, 46], ["Uterus", "Utérus", 50, 43], ["Cervix", "Col de l’utérus", 50, 67], ["Vagina", "Vagin", 50, 78]],
  },
  placenta: {
    id: "placenta", title: "Le placenta et la circulation fœtale", filename: "2139_Fetal_Circulation.jpg",
    description: "Le placenta permet les échanges materno-fœtaux. Le sang fœtal rejoint le placenta par les artères ombilicales et revient au fœtus par la veine ombilicale.",
    terms: [["Placenta", "Placenta", 77, 77], ["Umbilical arteries", "Artères ombilicales", 70, 69], ["Umbilical vein", "Veine ombilicale", 62, 73]],
  },
  osLong: {
    id: "os-long", title: "Coupe d’un os long", filename: "603_Anatomy_of_a_Long_Bone.jpg", licence: "4.0",
    description: "Les extrémités d’un os long sont les épiphyses. La diaphyse est la partie allongée qui les relie.",
    terms: [["Proximal epiphysis", "Épiphyse proximale", 42, 10], ["Diaphysis", "Diaphyse", 41, 40], ["Articular cartilage", "Cartilage articulaire", 60, 5], ["Yellow bone marrow", "Moelle osseuse jaune", 41, 50]],
  },
  articulations: {
    id: "articulations", title: "Les articulations synoviales et leurs mouvements", filename: "909_Types_of_Synovial_Joints.jpg",
    description: "Six types d’articulations synoviales illustrés par des exemples du squelette.",
    terms: [["Pivot joint", "Pivot : jonction entre C1 et C2", 18, 13], ["Hinge joint", "Charnière : coude", 10, 38], ["Saddle joint", "En selle : base du pouce", 24, 75], ["Plane joint", "Plane : os du tarse", 78, 74], ["Condyloid joint", "Ellipsoïde : poignet", 90, 44], ["Ball-and-socket joint", "Sphéroïde : hanche", 82, 11]],
  },
  peau: {
    id: "peau", title: "Les couches de la peau", filename: "501_Structure_of_the_skin.jpg",
    description: "L’épiderme et le derme forment la peau. L’hypoderme est le tissu sous-cutané situé sous le derme.",
    terms: [["Epidermis", "Épiderme", 82, 26], ["Dermis", "Derme", 84, 47], ["Hypodermis", "Hypoderme", 82, 72], ["Hair follicle", "Follicule pileux", 29, 52], ["Eccrine sweat gland", "Glande sudoripare eccrine", 63, 71]],
  },

  squelette: {
    id: "squelette", title: "Les principaux os du squelette", filename: "Human_skeleton_front_fr.svg",
    author: "Mariana Ruiz Villarreal (LadyofHats), traduction de Berrucomons", licence: "PD",
    description: "Vue de face du squelette, avec les os du tronc et des membres.",
    terms: [["Crâne", "Crâne", 46, 6], ["Sternum", "Sternum", 46, 23], ["Humérus", "Humérus", 73, 31], ["Os iliaque", "Os iliaque", 56, 42], ["Fémur", "Fémur", 55, 63], ["Tibia", "Tibia", 52, 80]],
  },
  muscles: {
    id: "muscles", title: "Les principaux muscles en vue de face", filename: "1105_Anterior_View_of_Muscles_High-Res.png", licence: "4.0",
    description: "Repères du cou, de l’épaule, du thorax, du bras, de l’abdomen, de la cuisse et de la jambe.",
    terms: [
      ["Deltoid", "Deltoïde", 30, 24],
      ["Pectoralis major", "Grand pectoral", 42, 25],
      ["Biceps brachii", "Biceps brachial", 29, 32],
      ["Rectus abdominis", "Droit de l’abdomen", 46, 40],
      ["Quadriceps", "Quadriceps fémoral", 41, 58],
      ["Sternocleidomastoid", "Sterno-cléido-mastoïdien", 47, 17],
      ["External oblique", "Oblique externe de l’abdomen", 38, 40],
      ["Sartorius", "Sartorius (couturier)", 42, 52],
      ["Tibialis anterior", "Tibial antérieur", 41, 77],
    ],
  },
  synoviale: {
    id: "articulation-synoviale", title: "Coupe d’une articulation synoviale", filename: "907_Synovial_Joints.jpg",
    description: "Le cartilage recouvre les surfaces articulaires et la capsule entoure la cavité qui contient le liquide synovial.",
    terms: [["Bone", "Os", 43, 26], ["Articular cartilage", "Cartilage articulaire", 45, 52], ["Synovial membrane", "Membrane synoviale", 67, 44], ["Articular capsule", "Capsule articulaire", 72, 57], ["Joint cavity", "Cavité contenant le liquide synovial", 60, 58]],
  },

  craneProfil: {
    id: "crane-profil", title: "Les os du crâne et de la face : vue de profil",
    filename: "705_Lateral_View_of_Skull-01.jpg",
    description: "Vue latérale droite. Le frontal, le pariétal, le temporal et l’occipital font partie du neurocrâne. Le zygomatique, l’os nasal, le maxillaire et la mandibule font partie du squelette de la face.",
    terms: [["Frontal bone", "Frontal", 63, 16], ["Parietal bone", "Pariétal", 35, 16], ["Temporal bone", "Temporal", 45, 45], ["Occipital bone", "Occipital", 24, 64], ["Zygomatic bone", "Zygomatique", 67, 56], ["Nasal bone", "Os nasal", 77, 47], ["Maxilla", "Maxillaire", 76, 65], ["Mandible", "Mandibule", 64, 86]],
  },

};

type BonePoint = readonly [label: string, x: number, y: number];

function skeletonRegion(id: string, title: string, description: string, crop: NonNullable<Plate["crop"]>, points: BonePoint[]): Plate {
  const [left, top, width, height] = crop;
  return {
    ...plates.squelette, id, title, description, crop,
    terms: points.map(([label, x, y]) => [label, label, (x - left) / width * 100, (y - top) / height * 100]),
  };
}

const skeletonRegions = [
  skeletonRegion("os-tete-cou", "Os de la tête et du cou",
    "Le crâne protège l’encéphale. La mandibule forme la mâchoire inférieure. Les vertèbres cervicales soutiennent la tête.",
    [10, 16, 572, 260], [["Crâne", 362, 96], ["Mandibule", 363, 211], ["Vertèbres cervicales", 362, 253]]),
  skeletonRegion("os-dos-thorax", "Colonne vertébrale et cage thoracique",
    "Les vertèbres thoraciques s’articulent avec les côtes. En avant, les côtes sont reliées au sternum directement ou indirectement pour la plupart.",
    [16, 228, 626, 358], [["Vertèbres thoraciques", 362, 270], ["Sternum", 359, 347], ["Côtes", 443, 391], ["Vertèbres lombaires", 359, 522]]),
  skeletonRegion("os-bras-main", "Os de l’épaule, du bras et de la main",
    "L’humérus forme le bras. Dans la position anatomique, le radius est du côté du pouce et l’ulna du côté de l’auriculaire.",
    [397, 243, 356, 639], [["Clavicule", 430, 269], ["Scapula (omoplate)", 469, 321], ["Humérus", 553, 513], ["Ulna (cubitus)", 561, 587], ["Radius", 595, 610], ["Os du carpe", 610, 741], ["Métacarpiens", 623, 777], ["Phalanges", 656, 835]]),
  skeletonRegion("os-bassin", "Os du bassin",
    "Le bassin osseux comprend les deux os coxaux, le sacrum et le coccyx.",
    [24, 564, 494, 190], [["Ilion (partie supérieure de l’os coxal)", 428, 639], ["Sacrum", 355, 663], ["Coccyx", 360, 689]]),
  skeletonRegion("os-jambe-pied", "Os de la cuisse, de la jambe et du pied",
    "Le fémur forme la cuisse. Dans la jambe, le tibia est médial et la fibula est latérale.",
    [187, 755, 431, 733], [["Fémur", 411, 1000], ["Patella (rotule)", 413, 1060], ["Tibia", 400, 1114], ["Fibula (péroné)", 426, 1177], ["Os du tarse", 391, 1380], ["Métatarsiens", 424, 1406], ["Phalanges", 457, 1442]]),
];


const chapters: Record<string, string[]> = {
  cardiovasculaire: ["coupe", "coeur"], respiratoire: ["respiration", "alveoles"], neurologie: ["nerfs"],
  "gastro-intestinal": ["digestion"], renal: ["urinaire"], endocrinologie: ["endocrine"], hematologie: ["sang"],
  "maternite/grossesse": ["reproduction", "placenta"], "maternite/travail-accouchement": ["reproduction"],
  "pediatrie/maladies-pediatriques": ["respiration"],
  "musculosquelettique-rhumatologie": ["squelette", "osLong", "muscles", "synoviale", "articulations"], "fondements/soins-base": ["peau"],
  "fiche-121": ["coupe", "coeur"], "fiche-140": ["respiration", "alveoles"], "fiche-157": ["nerfs"],
  "fiche-331": ["placenta"],
  "fiche-174": ["digestion"], "fiche-195": ["endocrine"], "fiche-210": ["urinaire"], "fiche-398": ["reproduction"],
};

export function anatomyPlatesFor(chapter: string) {
  const chapterPlates = (chapters[chapter] ?? []).flatMap(id => (
    chapter === "musculosquelettique-rhumatologie" && id === "squelette"
      ? [plates[id], skeletonRegions[0], plates.craneProfil, ...skeletonRegions.slice(1)]
      : [plates[id]]
  ));
  return chapterPlates.map(plate => {
    const licence = plate.licence ?? "3.0";
    return {
      ...plate,
      src: `/anatomie/${plate.crop ? "squelette" : plate.id}.${plate.id === "reproduction" ? "svg" : "webp"}`,
      source: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(plate.filename)}`,
      licenceLabel: licence === "PD" ? "Domaine public" : licence === "CC0" ? "CC0 1.0" : licence === "BY-SA 4.0" ? "CC BY-SA 4.0" : `CC BY ${licence}`,
      licenceUrl: licence === "PD" ? "https://creativecommons.org/publicdomain/mark/1.0/" : licence === "CC0" ? "https://creativecommons.org/publicdomain/zero/1.0/" : licence === "BY-SA 4.0" ? "https://creativecommons.org/licenses/by-sa/4.0/" : `https://creativecommons.org/licenses/by/${licence}/`,
      author: plate.author ?? "OpenStax College",
    };
  });
}
