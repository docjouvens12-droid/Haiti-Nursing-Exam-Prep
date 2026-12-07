"use client";

import { useEffect, useState } from "react";

export default function ExamElapsed({ storageKey }: { storageKey: string }) {
  const [seconds, setSeconds] = useState<number | null>(null);
  useEffect(() => {
    try {
      const stored = localStorage.getItem(storageKey);
      const value = Number(stored);
      if (stored !== null && Number.isInteger(value) && value >= 0) setSeconds(value);
    } catch { /* Duration is optional on this device. */ }
  }, [storageKey]);
  if (seconds === null) return null;
  return <span>Temps utilisé · {Math.floor(seconds / 60)} min {seconds % 60} s</span>;
}
