"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { PrimaryButton, SecondaryButton } from "../ui";

export function Breathing() {
  const [min, setMin] = useState(1);
  const [run, setRun] = useState(false);
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => setT((v) => v + 1), 1000);
    return () => clearInterval(id);
  }, [run]);
  useEffect(() => { if (t >= min * 60) setRun(false); }, [t, min]);
  const inhale = t % 10 < 4;
  const done = t >= min * 60;
  return (
    <div className="flex flex-col items-center gap-6 text-center">
      <div className="grid size-64 place-items-center">
        <motion.div aria-hidden className="col-start-1 row-start-1 size-60 rounded-full bg-secondary/50"
          animate={{ scale: run && inhale ? 1 : 0.6 }} transition={{ duration: run ? (inhale ? 4 : 6) : 0.6, ease: "easeInOut" }} />
        <p aria-live="polite" className="col-start-1 row-start-1 font-display text-2xl">{done ? "Готово" : run ? (inhale ? "Вдох" : "Выдох") : "Когда будешь готов(а)"}</p>
      </div>
      <p className="text-sm text-muted">Дыши так, как комфортно. Можно остановиться в любой момент. Осталось {Math.max(min * 60 - t, 0)} с</p>
      <div role="group" aria-label="Длительность" className="flex gap-2">
        {[1, 2, 3].map((m) => <button type="button" key={m} aria-pressed={min === m} onClick={() => { setMin(m); setT(0); setRun(false); }} className="min-h-11 rounded-2xl border border-line px-4 aria-pressed:bg-line">{m} мин</button>)}
      </div>
      {run ? <SecondaryButton onClick={() => { setRun(false); setT(0); }}>Остановить</SecondaryButton>
        : <PrimaryButton onClick={() => { setT(0); setRun(true); }}>{done ? "Ещё раз" : "Начать дыхание"}</PrimaryButton>}
    </div>
  );
}
