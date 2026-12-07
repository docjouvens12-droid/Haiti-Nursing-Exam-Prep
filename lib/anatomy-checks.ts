import type { CaseQuestionData } from "./study-cases";

type Check = readonly [
  prompt: string, choices: [string, string, string], correct: 0 | 1 | 2,
  rationale: string, creole: string,
];

const checks: Record<string, readonly [Check, Check]> = {
  "coeur-interne": [
    ["Quelle cavité reçoit le sang des veines caves ?", ["Oreillette droite", "Ventricule gauche", "Oreillette gauche"], 0, "Les veines caves se jettent dans l’oreillette droite.", "De venn kav yo pote san nan orèyèt dwat la."],
    ["Quelle cavité éjecte le sang vers l’aorte ?", ["Ventricule droit", "Ventricule gauche", "Oreillette droite"], 1, "Le ventricule gauche éjecte le sang vers l’aorte par la valve aortique.", "Vantrikil goch la voye san nan awòt la atravè valv awòt la."],
  ],
  coeur: [
    ["Quelle valve sépare l’oreillette droite du ventricule droit ?", ["Mitrale", "Aortique", "Tricuspide"], 2, "La valve tricuspide se trouve entre les deux cavités droites.", "Valv trikisplid la separe de kavite ki adwat yo."],
    ["Où va le sang après la valve pulmonaire ?", ["Dans le tronc pulmonaire", "Dans l’aorte", "Dans les veines pulmonaires"], 0, "Du ventricule droit, le sang franchit la valve pulmonaire pour rejoindre le tronc pulmonaire.", "San ki soti nan vantrikil dwat la travèse valv pilmonè a pou antre nan twon pilmonè a."],
  ],
  respiration: [
    ["Quel conduit se divise en deux bronches principales ?", ["La trachée", "Le larynx", "L’œsophage"], 0, "La trachée se divise en bronche principale droite et gauche.", "Trache a separe an de bwonch prensipal, youn adwat ak youn agoch."],
    ["Que fait normalement le diaphragme à l’inspiration ?", ["Il se relâche", "Il se contracte et descend", "Il ferme les bronches"], 1, "En se contractant, le diaphragme s’abaisse et augmente le volume thoracique.", "Lè dyafram nan kontrakte, li desann epi li bay pwatrin nan plis espas."],
  ],
  alveoles: [
    ["Dans quel sens l’oxygène diffuse-t-il ?", ["Du sang vers l’air alvéolaire", "De l’air alvéolaire vers le sang", "Du sang vers les bronches"], 1, "L’oxygène traverse la paroi alvéolo-capillaire vers le sang.", "Oksijèn travèse soti nan lè ki nan alvewòl la pou antre nan san."],
    ["Où va le CO₂ du sang au niveau des alvéoles ?", ["Dans la plèvre", "Dans les globules rouges uniquement", "Dans l’air alvéolaire"], 2, "Le CO₂ diffuse dans l’air alvéolaire, puis il est expiré.", "CO₂ sot nan san an pou antre nan lè alvewòl yo, epi nou lage l lè nou soufle."],
  ],
  nerfs: [
    ["Quels organes forment le système nerveux central ?", ["Encéphale et moelle épinière", "Encéphale et nerfs périphériques", "Moelle épinière et muscles"], 0, "L’encéphale et la moelle épinière constituent le système nerveux central.", "Sèvo a ak mwèl epinyè a fè pati sistèm nève santral la."],
    ["Quel signal va d’un récepteur cutané vers la moelle ?", ["Un signal moteur efférent", "Un signal sensitif afférent", "Un signal moteur vers le muscle"], 1, "Le signal afférent va du récepteur au système nerveux central.", "Mesaj sansitif aferan an soti nan reseptè po a pou ale nan sistèm nève santral la."],
  ],
  digestion: [
    ["Où se fait l’essentiel de l’absorption des nutriments ?", ["Dans l’œsophage", "Dans l’intestin grêle", "Dans le rectum"], 1, "La paroi de l’intestin grêle absorbe l’essentiel des nutriments.", "Se nan trip grèl la pifò eleman nitritif antre nan kò a."],
    ["Quel organe produit la bile ?", ["Foie", "Vésicule biliaire", "Pancréas"], 0, "Le foie produit la bile, que la vésicule peut stocker entre les repas.", "Fwa a pwodui bil. Vezikil bilyè a ka estoke li ant repa yo."],
  ],
  endocrine: [
    ["Quelle glande est située à la base de l’encéphale ?", ["Thyroïde", "Surrénale", "Hypophyse"], 2, "L’hypophyse est située à la base de l’encéphale.", "Ipofiz la chita anba sèvo a."],
    ["Quelle glande libère de l’insuline ?", ["Pancréas", "Thyroïde", "Surrénale"], 0, "Les cellules bêta du pancréas sécrètent l’insuline.", "Selil beta nan pankreyas la pwodui ensilin."],
  ],
  urinaire: [
    ["Quel conduit transporte l’urine d’un rein vers la vessie ?", ["Urètre", "Uretère", "Artère rénale"], 1, "Chaque uretère relie un rein à la vessie.", "Chak irètè mennen pipi soti nan yon ren pou rive nan blad pipi a."],
    ["Par quel conduit l’urine quitte-t-elle la vessie ?", ["Uretère", "Veine rénale", "Urètre"], 2, "L’urètre conduit l’urine de la vessie vers l’extérieur.", "Irèt la mennen pipi soti nan blad pipi a pou ale deyò."],
  ],
  sang: [
    ["Quel granulocyte est le plus à gauche sur la planche ?", ["Neutrophile", "Éosinophile", "Basophile"], 0, "Le repère 1 correspond au neutrophile.", "Nimewo 1 an montre netwofil la."],
    ["Quel granulocyte est présenté au centre ?", ["Basophile", "Éosinophile", "Neutrophile"], 1, "Le repère 2 désigne l’éosinophile.", "Nimewo 2 a montre eozinofil la."],
  ],
  reproduction: [
    ["Où a généralement lieu la fécondation ?", ["Dans le col de l’utérus", "Dans le vagin", "Dans une trompe utérine"], 2, "La fécondation a généralement lieu dans la trompe utérine.", "Se anjeneral nan yon twonp matris fekondasyon fèt."],
    ["Quelle structure relie la partie basse de l’utérus au vagin ?", ["Col de l’utérus", "Ovaire", "Trompe utérine"], 0, "Le col forme la partie basse de l’utérus et s’ouvre dans le vagin.", "Kòl matris la se pati anba matris la ki ouvri nan vajen an."],
  ],
  placenta: [
    ["Quel vaisseau transporte le sang plus oxygéné vers le fœtus ?", ["Une artère ombilicale", "La veine ombilicale", "La veine cave de la mère"], 1, "La veine ombilicale ramène au fœtus du sang plus oxygéné depuis le placenta.", "Venn lonbrit la pote san ki gen plis oksijèn soti nan plasenta a pou ale jwenn fetis la."],
    ["Dans quel sens circule le sang dans les artères ombilicales ?", ["Du fœtus vers le placenta", "Du placenta vers le fœtus", "Du placenta vers le cœur de la mère"], 0, "Les deux artères ombilicales conduisent le sang fœtal vers le placenta.", "De atè lonbrit yo pote san fetis la nan direksyon plasenta a."],
  ],
  "os-long": [
    ["Comment appelle-t-on la partie allongée au centre d’un os long ?", ["Épiphyse", "Cartilage articulaire", "Diaphyse"], 2, "La diaphyse forme le corps de l’os long entre ses extrémités.", "Dyafiz la se pati long nan mitan zo a."],
    ["Quel tissu recouvre la surface d’une extrémité qui participe à l’articulation ?", ["Cartilage articulaire", "Moelle osseuse", "Os spongieux exposé"], 0, "Le cartilage recouvre les surfaces articulaires représentées en bleu.", "Se katilaj artikilè ki kouvri sifas zo a kote zo yo rankontre nan jwenti a."],
  ],
  articulations: [
    ["Quel type d’articulation illustre l’exemple du coude sur la planche ?", ["Sphéroïde", "Charnière", "Plane"], 1, "Le coude illustre une articulation en charnière, surtout en flexion et en extension.", "Koud la montre yon jwenti charnyè, sitou pou pliye epi detire bra a."],
    ["Quel type d’articulation la planche montre-t-elle à la hanche ?", ["Plane", "Pivot", "Sphéroïde"], 2, "La tête du fémur arrondie s’articule dans la cavité de la hanche.", "Tèt zo kwis la won epi li antre nan kavite anch lan."],
  ],
  peau: [
    ["Quelle couche est la plus superficielle ?", ["Épiderme", "Derme", "Hypoderme"], 0, "L’épiderme est la couche externe de la peau.", "Epidèm nan se kouch ki pi deyò nan po a."],
    ["Quelle couche de la peau contient des vaisseaux sanguins et des follicules pileux ?", ["L’épiderme seul", "Le derme", "La couche cornée"], 1, "Le derme contient notamment des vaisseaux et des follicules pileux.", "Dèm nan gen veso sangen ak folikil kote pwal soti."],
  ],
  squelette: [
    ["Quel os se situe dans la cuisse ?", ["Fémur", "Humérus", "Sternum"], 0, "Le fémur relie la hanche au genou.", "Femì a se zo kwis la, ant anch lan ak jenou an."],
    ["Quel os repéré appartient au bras ?", ["Tibia", "Humérus", "Crâne"], 1, "L’humérus se trouve entre l’épaule et le coude.", "Imeris la se zo ki ant zepòl la ak koud la."],
  ],
  muscles: [
    ["Quel muscle forme le relief de l’épaule ?", ["Grand pectoral", "Quadriceps", "Deltoïde"], 2, "Le deltoïde recouvre la partie latérale de l’épaule.", "Deltoyid la fòme bò deyò zepòl la."],
    ["Quel groupe musculaire étend le genou ?", ["Quadriceps", "Biceps brachial", "Droit de l’abdomen"], 0, "Le quadriceps, à l’avant de la cuisse, participe à l’extension du genou.", "Kwatrisèps la devan kwis la epi li ede drese jenou an."],
  ],
  "articulation-synoviale": [
    ["Quel tissu recouvre les surfaces osseuses dans cette articulation ?", ["Membrane synoviale", "Cartilage articulaire", "Tissu adipeux"], 1, "Le cartilage articulaire recouvre les extrémités osseuses représentées en bleu.", "Katilaj artikilè a kouvri bout zo nou wè an ble sou planch la."],
    ["Où se trouve le liquide synovial ?", ["Dans la moelle osseuse", "Dans la diaphyse", "Dans la cavité articulaire"], 2, "Le liquide de la cavité articulaire facilite le glissement des surfaces.", "Likid sinovyal la nan kavite jwenti a epi li ede sifas yo glise."],
  ],

  "os-tete-cou": [
    ["Quel os forme la mâchoire inférieure ?", ["Mandibule", "Clavicule", "Sternum"], 0, "Le repère 2 désigne la mandibule.", "Repè 2 a montre mandib la, zo machwè anba a."],
    ["Quelles vertèbres se trouvent dans le cou ?", ["Thoraciques", "Cervicales", "Lombaires"], 1, "Les vertèbres cervicales, au repère 3, constituent la région du cou.", "Vèteb sèvikal yo nan kou a, nan repè 3 a."],
  ],
  "os-dos-thorax": [
    ["Quel os se trouve au milieu de la cage thoracique, en avant ?", ["Fémur", "Sacrum", "Sternum"], 2, "Le sternum est au repère 2, sur la ligne médiane à l’avant du thorax.", "Estènòm nan se zo ki nan mitan pwatrin nan devan, nan repè 2 a."],
    ["Où se situent les vertèbres lombaires ?", ["Sous les vertèbres thoraciques", "Au-dessus du crâne", "Dans le cou"], 0, "Le repère 4 montre la région lombaire, sous la région thoracique.", "Repè 4 la montre vèteb lonbè yo, anba vèteb torasik yo."],
  ],
  "os-bras-main": [
    ["En position anatomique, quel os de l’avant-bras est du côté du pouce ?", ["Ulna", "Radius", "Humérus"], 1, "Le radius est au repère 5, du côté du pouce quand la paume est tournée vers l’avant.", "Radyis la sou bò pous la lè pla men an vire devan. Se repè 5 lan."],
    ["Quels os sont situés entre le carpe et les phalanges ?", ["Clavicules", "Vertèbres", "Métacarpiens"], 2, "Les métacarpiens, au repère 7, forment le squelette de la paume.", "Metakapyen yo se zo pla men an, ant ponyèt la ak dwèt yo. Yo nan repè 7 la."],
  ],
  "os-bassin": [
    ["Quel os se trouve au centre, entre les deux os coxaux, au-dessus du coccyx ?", ["Sacrum", "Fémur", "Tibia"], 0, "Le sacrum est montré au repère 2, entre les deux os coxaux.", "Sakwòm nan nan mitan de zo basen yo, nan repè 2 a."],
    ["Quel petit os se situe sous le sacrum ?", ["Ilion", "Coccyx", "Sternum"], 1, "Le coccyx, au repère 3, se trouve à l’extrémité inférieure de la colonne.", "Koksis la anba sakwòm nan. Se repè 3 a."],
  ],
  "os-jambe-pied": [
    ["Quel os est latéral dans la jambe ?", ["Tibia", "Fémur", "Fibula"], 2, "La fibula, au repère 4, est du côté externe de la jambe.", "Fibila a sou bò deyò janm nan, nan repè 4 la."],
    ["Quels os forment le squelette des orteils ?", ["Phalanges", "Os du tarse", "Métatarsiens"], 0, "Les phalanges, au repère 7, sont les os des orteils.", "Falànj yo se zo zòtèy yo, nan repè 7 la."],
  ],

  "crane-profil": [
    ["Quel os du neurocrâne forme le front ?", ["Temporal", "Frontal", "Occipital"], 1, "Le frontal, au repère 1, forme le front et une partie du toit des orbites.", "Zo frontal la fòme fwon an ak yon pati anlè kavite je yo. Se repè 1 an."],
    ["Quel os porte les dents de la mâchoire supérieure ?", ["Mandibule", "Zygomatique", "Maxillaire"], 2, "Le maxillaire est au repère 7. La mandibule, au repère 8, forme la mâchoire inférieure.", "Maksilè a pote dan anlè yo. Se repè 7 la. Mandib la fòme machwè anba a."],
  ],

};

export function anatomyChecksFor(plateId: string): CaseQuestionData[] {
  return (checks[plateId] ?? []).map(([prompt, choices, correct, rationale, creole]) => (
    { prompt, choices, correct, rationale, creole }
  ));
}
