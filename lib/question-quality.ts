type QuestionInput = {
  question?: unknown;
  option_a?: unknown;
  option_b?: unknown;
  option_c?: unknown;
  option_d?: unknown;
  bonne_reponse?: unknown;
  explication?: unknown;
};

export function normalizedQuestion(value: unknown) {
  return typeof value === "string" ? value.trim().toLocaleLowerCase("fr").replace(/\s+/g, " ") : "";
}

export function questionStructureIssues(q: QuestionInput) {
  const choices = [q.option_a, q.option_b, q.option_c, q.option_d].map(normalizedQuestion);
  const issues: string[] = [];
  if (!normalizedQuestion(q.question)) issues.push("Énoncé manquant");
  if (choices.some((choice) => !choice)) issues.push("Proposition manquante");
  if (new Set(choices.filter(Boolean)).size < choices.filter(Boolean).length) issues.push("Propositions identiques");
  if (!["A", "B", "C", "D"].includes(String(q.bonne_reponse))) issues.push("Clé de correction invalide");
  return issues;
}
