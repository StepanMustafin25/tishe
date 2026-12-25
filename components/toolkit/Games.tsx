"use client";
import { useState } from "react";
import { SecondaryButton } from "../ui";

const shuffle = <T,>(a: T[]) => [...a].sort(() => Math.random() - 0.5);
const cell = "h-14 rounded-2xl border border-line bg-surface text-2xl active:scale-95 disabled:opacity-25";
const shapes: [string, string][] = [["★", "звезда"], ["●", "круг"], ["▲", "треугольник"], ["■", "квадрат"], ["◆", "ромб"]];

export function FindObject() {
  const make = () => { const [target, ...rest] = shuffle(shapes); return { target, cells: shuffle([target, ...Array.from({ length: 19 }, (_, i) => rest[i % rest.length])]) }; };
  const [r, setR] = useState(make);
  const [found, setFound] = useState(0);
  return (
    <div className="space-y-4 text-center">
      <p aria-live="polite">Найди: {r.target[1]} {r.target[0]}. Найдено: {found}</p>
      <div className="grid grid-cols-5 gap-2">{r.cells.map(([s, name], i) => <button type="button" key={i} aria-label={name} className={cell}
        onClick={() => { if (s === r.target[0]) { setFound(found + 1); setR(make()); } }}>{s}</button>)}</div>
      <SecondaryButton onClick={() => setR(make())}>Новый раунд</SecondaryButton>
    </div>
  );
}
export function Order() {
  const make = () => shuffle(Array.from({ length: 16 }, (_, i) => i + 1));
  const [nums, setNums] = useState(make);
  const [next, setNext] = useState(1);
  return (
    <div className="space-y-4 text-center">
      <p aria-live="polite">{next > 16 ? "Все числа отмечены." : `Нажми число ${next}`}</p>
      <div className="grid grid-cols-4 gap-2">{nums.map((n) => <button type="button" key={n} disabled={n < next} className={cell} onClick={() => n === next && setNext(next + 1)}>{n}</button>)}</div>
      <SecondaryButton onClick={() => { setNums(make()); setNext(1); }}>Новый раунд</SecondaryButton>
    </div>
  );
}
