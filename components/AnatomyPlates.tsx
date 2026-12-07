import { anatomyPlatesFor } from "@/lib/anatomy-plates";
import AnatomyZoom from "./AnatomyZoom";
import styles from "./AnatomyFigures.module.css";

export default function AnatomyPlates({ chapter }: { chapter: string }) {
  const plates = anatomyPlatesFor(chapter);
  if (!plates.length) return null;

  return <section className={styles.gallery} aria-label="Planches anatomiques">
    <h2>Planches anatomiques</h2>
    {plates.map(plate => (
      <figure className={styles.figure} key={plate.id}>
        <figcaption>{plate.title}</figcaption>
        <div className={styles.plateImage}>
          <img src={plate.src} alt={plate.description} loading="lazy" decoding="async" />
        </div>
        <AnatomyZoom title={plate.title}>
          <img src={plate.src} alt={plate.description} />
        </AnatomyZoom>
        <p className={styles.note}>{plate.description}</p>
        <dl className={styles.terms} aria-label="Légende en français">
          {plate.terms.map(([english, french]) => (
            <div key={english}><dt lang="en">{english}</dt><dd>{french}</dd></div>
          ))}
        </dl>
        <p className={styles.credit}>
          <a href={plate.source} target="_blank" rel="noreferrer">{plate.author} · {plate.filename.endsWith(".svg") ? "Illustration originale" : "Planche redimensionnée"}</a>
          {" · "}<a href={plate.licenceUrl} target="_blank" rel="noreferrer">{plate.licenceLabel}</a>
        </p>
      </figure>
    ))}
  </section>;
}
