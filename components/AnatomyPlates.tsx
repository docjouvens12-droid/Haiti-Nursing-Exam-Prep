import { anatomyChecksFor } from "@/lib/anatomy-checks";
import AnatomyCheck from "./AnatomyCheck";
import { anatomyPlatesFor } from "@/lib/anatomy-plates";
import AnatomyZoom from "./AnatomyZoom";
import styles from "./AnatomyFigures.module.css";

export default function AnatomyPlates({ chapter }: { chapter: string }) {
  const plates = anatomyPlatesFor(chapter);
  if (!plates.length) return null;

  return <section className={styles.gallery} aria-label="Planches anatomiques">
    <h2>Planches anatomiques</h2>
    {plates.map(plate => {
      const drawing = (
        <div className={styles.annotatedPlate}>
          <img src={plate.src} alt={plate.description} loading="lazy" decoding="async" />
          {plate.terms.map(([english, , x, y], index) => (
            <span className={styles.plateMarker} key={english} aria-hidden="true"
              style={{left:`${x}%`,top:`${y}%`}}>{index + 1}</span>
          ))}
        </div>
      );
      const legend = (
        <ol className={styles.plateLegend} aria-label="Repères en français">
          {plate.terms.map(([, french], index) => (
            <li key={french}><span className={styles.legendMarker} aria-hidden="true">{index + 1}</span>{french}</li>
          ))}
        </ol>
      );

      return <figure className={styles.figure} key={plate.id}>
        <figcaption>{plate.title}</figcaption>
        <div className={styles.plateImage}>{drawing}</div>
        <AnatomyZoom title={plate.title}>{drawing}{legend}</AnatomyZoom>
        <p className={styles.note}>{plate.description}</p>
        {legend}
        <AnatomyCheck questions={anatomyChecksFor(plate.id)} />
        <p className={styles.credit}>
          <a href={plate.source} target="_blank" rel="noreferrer">{plate.author} · Illustration annotée</a>
          {" · "}<a href={plate.licenceUrl} target="_blank" rel="noreferrer">{plate.licenceLabel}</a>
        </p>
      </figure>;
    })}
  </section>;
}
