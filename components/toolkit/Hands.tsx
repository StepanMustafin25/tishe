"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { SecondaryButton } from "../ui";

export function Bubbles() {
  const [popped, setPopped] = useState<number[]>([]);
  return (
    <div className="space-y-4 text-center">
      <div className="grid grid-cols-5 gap-2">{Array.from({ length: 25 }, (_, i) => {
        const p = popped.includes(i);
        return <motion.button type="button" key={i} aria-label={`Пузырёк ${i + 1}`} aria-pressed={p} whileTap={{ scale: 0.8 }}
          onClick={() => { navigator.vibrate?.(10); setPopped(p ? popped.filter((x) => x !== i) : [...popped, i]); }}
          className={`mx-auto size-12 rounded-full border border-primary ${p ? "bg-line shadow-inner" : "bg-gradient-to-br from-surface to-secondary"}`} />;
      })}</div>
      <SecondaryButton onClick={() => setPopped([])}>Надуть заново</SecondaryButton>
    </div>
  );
}
export function Spinner() {
  const [turn, setTurn] = useState(0);
  return (
    <div className="flex flex-col items-center gap-4">
      <motion.button type="button" aria-label="Крутить" animate={{ rotate: turn }} transition={{ duration: 3, ease: "easeOut" }}
        onClick={() => setTurn((t) => t + 540)} onPan={(_, i) => setTurn((t) => t + i.delta.x + i.delta.y)}
        className="size-56 touch-none rounded-full border-[24px] border-dashed border-primary bg-line" />
      <p className="text-muted">Нажми или проведи по кругу.</p>
    </div>
  );
}
