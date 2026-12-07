import { tableauxParChapitre } from "@/lib/cours/valeurs-reference";

const escapeHtml = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function GET(request: Request) {
  const chapter = new URL(request.url).searchParams.get("chapitre") ?? "";
  const tables = /^[a-z-]+(?:\/[a-z-]+)?$/.test(chapter) && Object.hasOwn(tableauxParChapitre, chapter) ? tableauxParChapitre[chapter] : undefined;
  if (!tables) return new Response("Fiche indisponible", { status:404 });

  const body = tables.map((table) => `<section><h2>${escapeHtml(table.titre)}</h2><p>${escapeHtml(table.contexte)}</p><table><thead><tr>${table.colonnes.map(value => `<th scope="col">${escapeHtml(value)}</th>`).join("")}</tr></thead><tbody>${table.lignes.map(([label,...values]) => `<tr><th scope="row">${escapeHtml(label)}</th>${values.map(value => `<td>${escapeHtml(value)}</td>`).join("")}</tr>`).join("")}</tbody></table><ul>${table.sources.map(([name,url]) => `<li><a href="${escapeHtml(url)}">${escapeHtml(name)}</a></li>`).join("")}</ul></section>`).join("");
  return new Response(`<!doctype html><html lang="fr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Valeurs de référence · Haiti Nursing Exam Prep</title><style>body{font:16px system-ui;margin:24px auto;padding:0 16px;max-width:720px;color:#13254a}table{border-collapse:collapse;width:100%}td,th{padding:8px;border:1px solid #ccd6e7;text-align:left;overflow-wrap:anywhere}thead{background:#eef6ff}section{margin-bottom:24px}</style><h1>Valeurs de référence</h1>${body}</html>`, {headers:{
    "Content-Type":"text/html; charset=utf-8",
    "Content-Disposition":`attachment; filename="fiche-${chapter.replace("/", "-")}.html"`,
    "X-Content-Type-Options":"nosniff",
  }});
}
