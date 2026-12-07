"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import styles from "./AnatomyFigures.module.css";

export default function AnatomyZoom({ title, children }: { title: string; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const labelId = useId();
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(false);

  function show() {
    dialog.current?.showModal();
    setOpen(true);
  }

  return <>
    <button type="button" className={styles.zoomButton} onClick={show} aria-haspopup="dialog">Agrandir</button>
    <dialog ref={dialog} aria-labelledby={labelId} className={styles.viewer} onClose={() => { setOpen(false); setZoom(false); }}>
      {open && <>
        <div className={styles.toolbar}>
          <h2 id={labelId}>{title}</h2>
          <div className={styles.viewerActions}>
            <button type="button" className={styles.zoomButton} aria-pressed={zoom} onClick={() => setZoom(value => !value)}>{zoom ? "Réduire" : "Zoom +"} </button>
            <button type="button" className={styles.zoomButton} onClick={() => dialog.current?.close()}>Fermer</button>
          </div>
        </div>
        <div className={styles.canvas} tabIndex={0} aria-label="Illustration agrandie">
          <div className={zoom ? styles.magnified : undefined}>{children}</div>
        </div>
      </>}
    </dialog>
  </>;
}
