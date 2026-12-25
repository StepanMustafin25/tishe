"use client";
import { useEffect, useState } from "react";
import { emotions, journalService, type JournalEntry } from "@/lib/journalService";
import { addHistory, categories, getFavorites, getHistory, setFavorites, suggest, type Emotion, type Usage } from "@/lib/toolkit";
import { useSettings } from "../settings/SettingsProvider";
import { Header } from "../Header";
import { Card, SectionHeading, SecondaryButton } from "../ui";
import { ToolCard } from "./ToolCard";
import { ToolRunner } from "./ToolRunner";
import { tools, type Tool } from "./tools";

export function Toolkit() {
  const { exercises } = useSettings();
  const [active, setActive] = useState<Tool | null>(null);
  const [filter, setFilter] = useState("all");
  const [fav, setFav] = useState<string[]>([]);
  const [history, setHistory] = useState<Usage[]>([]);
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [emotion, setEmotion] = useState<Emotion | "">("");
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- чтение браузерного хранилища после гидратации
    setFav(getFavorites()); setHistory(getHistory());
    journalService.getEntries().then((e) => { setEntries(e); setEmotion(e.find((x) => x.emotions.length)?.emotions[0] ?? ""); }).catch(() => {});
  }, []);
  const run = (t: Tool) => { setHistory(addHistory({ tool: t.id, date: new Date().toISOString(), emotion: emotion || null })); setActive(t); };
  const toggle = (id: string) => { const next = fav.includes(id) ? fav.filter((x) => x !== id) : [...fav, id]; setFav(next); setFavorites(next); };
  if (active) return <ToolRunner tool={active} onClose={() => setActive(null)} />;
  const byId = (id: string) => tools.find((t) => t.id === id);
  const tips = emotion ? suggest(emotion, entries, history).map(byId).filter((t) => t !== undefined) : [];
  const shown = tools.filter((t) => filter === "all" || (filter === "fav" ? fav.includes(t.id) : t.cat === filter)).sort((a, b) => Number(exercises.includes(b.id)) - Number(exercises.includes(a.id)));
  return (
    <>
      <Header title="Найди то, что помогает тебе" subtitle="Пробуй в своём темпе. Разным людям и моментам подходит разное." />
      <Card className="space-y-3 !bg-line">
        <SectionHeading title="Тебе может подойти" />
        <label className="block text-sm">Что ты сейчас чувствуешь?
          <select value={emotion} onChange={(e) => setEmotion(e.target.value as Emotion)} className="mt-1 min-h-12 w-full rounded-2xl border border-line bg-surface px-3">
            <option value="">Не выбрано</option>{Object.entries(emotions).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </label>
        {tips.length ? <><p>Раньше при этом состоянии выбирались эти инструменты. Можно попробовать:</p><div className="flex flex-wrap gap-2">{tips.map((t) => <SecondaryButton key={t.id} onClick={() => run(t)}>{t.name}</SecondaryButton>)}</div></>
          : <p className="text-muted">Пока недостаточно истории для подсказки. Выбери любой инструмент.</p>}
      </Card>
      <div role="group" aria-label="Категории" className="flex flex-wrap gap-2">{[["all", "Все"], ["fav", "Избранное"], ...Object.entries(categories)].map(([k, v]) =>
        <button type="button" key={k} aria-pressed={filter === k} onClick={() => setFilter(k)} className="min-h-11 rounded-2xl border border-line px-4 aria-pressed:bg-line">{v}</button>)}</div>
      {!shown.length && <p className="text-muted">Нажми на сердечко у инструмента, чтобы он появился здесь.</p>}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{shown.map((t) => <ToolCard key={t.id} tool={t} favorite={fav.includes(t.id)} onFavorite={() => toggle(t.id)} onRun={() => run(t)} />)}</div>
      <details className="rounded-3xl border border-line bg-surface p-5">
        <summary className="cursor-pointer font-semibold">История использования</summary>
        {!history.length ? <p className="mt-3 text-muted">Здесь пока пусто.</p> : <ul className="mt-3 space-y-2">{history.slice(0, 15).map((h, i) =>
          <li key={h.date + i} className="flex justify-between gap-3"><span>{byId(h.tool)?.name}</span><time className="text-sm text-muted">{new Date(h.date).toLocaleString("ru-RU", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</time></li>)}</ul>}
      </details>
    </>
  );
}
