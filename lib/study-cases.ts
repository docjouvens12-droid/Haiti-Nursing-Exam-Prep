export const studyCases = [
  {
    title: "Diarrhée chez un jeune nourrisson",
    context: "Dans un centre de santé, un parent amène son nourrisson de six semaines pour une diarrhée. Ses yeux sont enfoncés, il ne bouge qu’à la stimulation et le pli cutané revient très lentement.",
    course: "/cours-revisions/pediatrie/urgences-pediatriques",
    source: "https://platform.who.int/docs/default-source/mca-documents/policy-documents/operational-guidance/ZMB-CH-59-01-OPERATIONAL-GUIDANCE-2016-eng-Management-of-every-young-infant-age-up-to-2-months.pdf#page=27",
    questions: [
      { prompt: "Quels signes orientent vers une déshydratation sévère ?", choices: ["Les yeux enfoncés et le pli cutané très lent", "L’âge seul", "La présence du parent"], correct: 0, rationale: "Les yeux enfoncés et le retour très lent du pli cutané sont deux signes de déshydratation sévère dans ce contexte.", creole: "Je ki fon ak po ki pran anpil tan pou l retounen an plas se de siy dezidratasyon grav." },
      { prompt: "Quelle conduite est prioritaire ?", choices: ["Fixer un rendez-vous la semaine prochaine", "Alerter l’équipe et organiser une prise en charge urgente selon le protocole", "Attendre le prochain changement de garde"], correct: 1, rationale: "Le nourrisson présente des signes graves. L’évaluation et la prise en charge urgentes permettent de décider du traitement ou du transfert selon les ressources disponibles.", creole: "Fòk ekip la evalye tibebe a tousuit epi òganize swen oswa transfè selon pwotokòl la." },
      { prompt: "Quelle information transmettre à l’équipe qui prend le relais ?", choices: ["Seulement l’heure d’arrivée", "La date du prochain rendez-vous", "Les signes observés, leur évolution et les soins effectués"], correct: 2, rationale: "La transmission des observations et actions guide la surveillance et évite de perdre des informations pendant le transfert.", creole: "Di ekip k ap pran swen tibebe a ki siy ou te wè, kijan yo chanje, ak ki swen li deja resevwa." },
    ],
  },
  {
    title: "Surveillance d’un bilan électrolytique",
    context: "Dans un service de médecine, une patiente est surveillée après plusieurs épisodes de diarrhée. Le laboratoire signale un sodium à 140 mmol/L et un potassium à 3,1 mmol/L.",
    course: "/cours-revisions/equilibre-hydroelectrolytique",
    source: "https://medlineplus.gov/ency/article/003468.htm",
    questions: [
      { prompt: "Quel résultat est inférieur à l’intervalle de référence donné dans le cours ?", choices: ["Le sodium", "Le potassium", "Les deux résultats"], correct: 1, rationale: "Le potassium à 3,1 mmol/L est inférieur à la borne basse du tableau. Le sodium à 140 mmol/L se situe dans l’intervalle indicatif.", creole: "Potasyòm 3,1 mmol/L la pi ba pase valè referans lan. Sodyòm 140 mmol/L la nan entèval tablo a." },
      { prompt: "Quelles observations complètent le mieux le bilan ?", choices: ["Le rythme cardiaque, les pertes digestives et leur évolution", "La taille seule", "L’heure du dernier repas seule"], correct: 0, rationale: "Les pertes digestives et le rythme cardiaque aident à interpréter le résultat et à orienter la surveillance. Il faut aussi consulter les valeurs de référence du laboratoire.", creole: "Siveye ritm kè a ak kantite likid pasyan an ap pèdi. Konpare rezilta a ak valè referans laboratwa a." },
      { prompt: "Que faut-il inclure dans la transmission ?", choices: ["Seulement « bilan anormal »", "Seulement le résultat du sodium", "La valeur, son unité, les symptômes et les pertes observées"], correct: 2, rationale: "Une transmission précise permet de juger l’évolution et de décider de la surveillance et des soins à prescrire.", creole: "Bay valè a ak inite li, sentòm yo, epi di konbyen likid pasyan an sanble ap pèdi." },
    ],
  },
];
