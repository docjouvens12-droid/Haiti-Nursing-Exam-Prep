import { tableauxParChapitre } from "@/lib/cours/valeurs-reference";
import styles from "./CourseReferenceTables.module.css";

export default function CourseReferenceTables({ chapitre }: { chapitre: string }) {
  const tableaux = tableauxParChapitre[chapitre];
  if (!tableaux?.length) return null;

  return (
    <section className={styles.section} aria-labelledby="valeurs-reference">
      <h2 id="valeurs-reference">Valeurs de référence</h2>
      <a href={`/cours-revisions/fiches?chapitre=${encodeURIComponent(chapitre)}`} download>Télécharger la fiche pour réviser hors connexion</a>
      {tableaux.map(({ titre, contexte, colonnes, lignes, sources }, index) => (
        <div className={styles.group} key={titre}>
          <p id={`valeurs-reference-contexte-${index}`}>{contexte}</p>
          <table aria-describedby={`valeurs-reference-contexte-${index}`}>
            <caption>{titre}</caption>
            <thead>
              <tr>{colonnes.map((colonne) => <th key={colonne} scope="col">{colonne}</th>)}</tr>
            </thead>
            <tbody>
              {lignes.map(([parametre, ...valeurs]) => (
                <tr key={parametre}>
                  <th scope="row">{parametre}</th>
                  {valeurs.map((valeur, position) => <td key={colonnes[position + 1]}>{valeur}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
          <ul className={styles.sources} aria-label={`Sources — ${titre}`}>
            {sources.map(([nom, url]) => (
              <li key={url}><a href={url} target="_blank" rel="noreferrer">{nom}</a></li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
}
