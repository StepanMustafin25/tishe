"use client";
import { useState } from "react";
import { SecondaryButton } from "../ui";

const names: Record<string, string> = { "●": "круг", "▲": "треугольник", "■": "квадрат", "◆": "ромб", "★": "звезда", "✚": "крест" };
const deal = () => Object.keys(names).flatMap((s) => [s, s]).sort(() => Math.random() - 0.5);

export function Symbols() {
  const [cards, setCards] = useState(deal);
  const [picked, setPicked] = useState<number | null>(null);
  const [found, setFound] = useState<string[]>([]);
  const pick = (i: number) => {
    if (picked === null || picked === i) return setPicked(picked === i ? null : i);
    if (cards[picked] === cards[i]) { setFound([...found, cards[i]]); setPicked(null); } else setPicked(i);
  };
  return (
    <div className="space-y-4 text-center">
      <p aria-live="polite">Найди одинаковые символы. Найдено пар: {found.length} из 6</p>
      <div className="mx-auto grid max-w-sm grid-cols-3 gap-3">
        {cards.map((s, i) => <button type="button" key={i} aria-label={names[s]} aria-pressed={picked === i} disabled={found.includes(s)} onClick={() => pick(i)}
          className="h-20 rounded-2xl border border-line bg-surface text-3xl text-dark transition active:scale-95 aria-pressed:border-dark aria-pressed:bg-line disabled:opacity-20">{s}</button>)}
      </div>
      <SecondaryButton onClick={() => { setCards(deal()); setFound([]); setPicked(null); }}>Начать заново</SecondaryButton>
    </div>
  );
}
