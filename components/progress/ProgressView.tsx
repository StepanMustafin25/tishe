"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { progressService, stages, type Progress } from "@/lib/progressService";
import { Card, ProgressIndicator, SectionHeading, SecondaryButton } from "../ui";
import { useSettings } from "../settings/SettingsProvider";
import { Plant } from "./Plant";

const fmt = (d: string) => (!d ? "Ранее" : new Date(d).toDateString() === new Date().toDateString() ? "Сегодня" : new Date(d).toLocaleDateString("ru-RU", { day: "numeric", month: "long" }));

export function ProgressView() {
  const { phrases: messages } = useSettings();
  const [p, setP] = useState<Progress | null>(null);
  const [error, setError] = useState(false);
  const [shown, setShown] = useState(0);
  const [taps, setTaps] = useState(0);
  const [all, setAll] = useState(false);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    progressService.getProgress().then((r) => {
      setP(r);
      // сначала прошлая стадия, затем плавный переход к текущей
      setShown(Math.min(progressService.getSeenStage(), r.stage));
      timer = setTimeout(() => { setShown(r.stage); progressService.saveStage(r.stage); }, 600);
    }).catch(() => setError(true));
    return () => clearTimeout(timer);
  }, []);
  if (error) return <p role="alert">Не получилось открыть хранилище браузера.</p>;
  if (!p) return <p className="text-muted">Загружаем…</p>;
  const next = stages[p.stage + 1];
  return (
    <>
      <Card className="space-y-4 text-center">
        <motion.button type="button" aria-label="Коснуться растения" onClick={() => setTaps(taps + 1)} animate={{ rotate: taps ? [0, -3, 3, 0] : 0 }} key={taps} className="w-full rounded-3xl"><Plant stage={shown} /></motion.button>
        <h2 className="font-display text-2xl">{stages[shown][0]}</h2>
        <p aria-live="polite">{messages[(new Date().getDate() + taps) % messages.length]}</p>
        <ProgressIndicator value={next ? p.points - stages[p.stage][1] : 1} max={next ? next[1] - stages[p.stage][1] : 1} label={next ? `До стадии «${next[0]}»: ${next[1] - p.points}` : "Все стадии открыты. Путь продолжается."} />
        <div role="group" aria-label="Посмотреть стадии" className="flex justify-center gap-2">{stages.map(([n], i) => <button type="button" key={n} aria-label={`${i + 1}: ${n}`} aria-pressed={shown === i} onClick={() => setShown(i)} className="size-11 rounded-full border border-line aria-pressed:bg-line">{i + 1}</button>)}</div>
        <p className="text-sm text-muted">Растение растёт от записей, пауз, уроков, новых упражнений и замеченных обстоятельств. Пропуски и эпизоды его не уменьшают.</p>
      </Card>
      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-3">{p.stats.map(([l, v]) => <Card key={l} className="!p-4"><dt className="text-sm text-muted [overflow-wrap:anywhere]">{l}</dt><dd className="font-display text-3xl">{v}</dd></Card>)}</dl>
      <p className="text-sm text-muted">Закономерность здесь — эмоция, место или занятие, отмеченные не менее 3 раз.</p>
      <section>
        <SectionHeading title="Маленькие достижения" />
        {!p.milestones.length ? <Card><p>Ты не начинаешь заново. Ты продолжаешь свой путь. Первые шаги появятся здесь.</p></Card>
          : <Card><ul className="space-y-3">{(all ? p.milestones : p.milestones.slice(0, 6)).map((m, i) => <li key={m.text + i}><p>{m.text}</p><p className="text-sm text-muted">{fmt(m.date)}</p></li>)}</ul>
            {p.milestones.length > 6 && <button type="button" onClick={() => setAll(!all)} className="mt-4 min-h-11 underline">{all ? "Свернуть" : "Показать все"}</button>}</Card>}
      </section>
      {p.history.length > 0 && <section>
        <SectionHeading title="Личная история" text="Только дни, когда что-то происходило." />
        <ol className="space-y-4 border-l border-secondary pl-5">{p.history.slice(0, 30).map(([d, c]) => <li key={d}><p className="font-semibold">{fmt(d + "T12:00")}</p>
          <p className="text-muted">{[c.observations && `наблюдения: ${c.observations}`, c.pauses && `паузы: ${c.pauses}`, c.lessons && `уроки: ${c.lessons}`].filter(Boolean).join(" · ")}</p></li>)}</ol>
      </section>}
      <SecondaryButton href="/journal">Открыть дневник</SecondaryButton>
    </>
  );
}
