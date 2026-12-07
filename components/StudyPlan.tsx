"use client";

import { useEffect, useState } from "react";

type Plan = { date: string; minutes: number };
const defaultPlan: Plan = { date: "", minutes: 30 };

export default function StudyPlan({ storageKey, practiceHref }: { storageKey: string; practiceHref: string }) {
  const [plan, setPlan] = useState(defaultPlan);
  const [notice, setNotice] = useState("");
  const [today, setToday] = useState("");

  useEffect(() => {
    const current = new Date();
    setToday(`${current.getFullYear()}-${String(current.getMonth() + 1).padStart(2, "0")}-${String(current.getDate()).padStart(2, "0")}`);
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "null") as Plan | null;
      if (saved && /^\d{4}-\d{2}-\d{2}$/.test(saved.date) && [15, 30, 45, 60].includes(saved.minutes)) setPlan(saved);
    } catch { /* Device storage is optional. */ }
  }, [storageKey]);

  const days = Math.round((Date.parse(plan.date) - Date.parse(today)) / 86_400_000);
  const lesson = Math.floor(plan.minutes / 3);
  const examDay = days >= 7;
  return <section className="performance-panel">
    <h2>Mon plan de révision</h2>
    <form onSubmit={(event) => {
      event.preventDefault();
      try {
        localStorage.setItem(storageKey, JSON.stringify(plan));
        setNotice("Plan enregistré sur cet appareil.");
      } catch { setNotice("Impossible d’enregistrer le plan sur cet appareil."); }
    }} style={{display:"flex",flexWrap:"wrap",alignItems:"end",gap:12}}>
      <label>Date d’examen <input type="date" required min={today || undefined} value={plan.date} onChange={(e) => setPlan({ ...plan, date:e.target.value })} /></label>
      <label>Temps par jour <select value={plan.minutes} onChange={(e) => setPlan({ ...plan, minutes:Number(e.target.value) })}>{[15,30,45,60].map(n => <option key={n} value={n}>{n} min</option>)}</select></label>
      <button type="submit">Enregistrer</button>
    </form>
    <p role="status">{notice}</p>
    {days >= 0 && <>
      <p>{days === 0 ? "Examen aujourd’hui" : `J–${days} avant l’examen`}</p>
      <ul>
        <li>{lesson} min de <a href="/cours-revisions">cours</a></li>
        <li>{lesson} min de <a href={practiceHref}>QCM ciblés</a></li>
        <li>{plan.minutes - 2 * lesson} min de <a href="/questions-incorrectes">révision des erreurs</a></li>
      </ul>
      {examDay && <p><a href="/examens">Simulation chronométrée</a> une fois par semaine lorsque vous disposez du temps nécessaire.</p>}
    </>}
  </section>;
}
