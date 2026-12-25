"use client";
import { useEffect, useState } from "react";
import { Sprout } from "lucide-react";
import { journalService, type JournalEntry } from "@/lib/journalService";
import { analyze, MIN_ENTRIES } from "@/lib/insights";
import { dayKey as day } from "@/lib/date";
import { Header } from "../Header";
import { Card, EmptyState, PrimaryButton, SectionHeading } from "../ui";
import { ChartCard } from "./Charts";

const ago = (n: number) => { const d = new Date(); d.setDate(d.getDate() - n); return day(d); };
const one: [string, string, string][] = [["value", "Записей", "#829B88"]];

export function Insights() {
  const [list, setList] = useState<JournalEntry[] | null>(null);
  const [error, setError] = useState(false);
  const [period, setPeriod] = useState(30); // 0 — произвольный
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  useEffect(() => { journalService.getEntries().then(setList).catch(() => setError(true)); }, []);

  const a = period ? ago(period - 1) : from || "0000";
  const b = period ? day(new Date()) : to || "9999";
  const shown = (list ?? []).filter((e) => { const k = day(new Date(e.date)); return k >= a && k <= b; });
  const s = analyze(shown);

  return (
    <>
      <Header title="Аналитика" subtitle="Давай посмотрим, что ты уже успел о себе узнать." />
      <div role="group" aria-label="Период" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {([[7, "7 дней"], [30, "30 дней"], [90, "90 дней"], [0, "Свой период"]] as const).map(([v, l]) =>
          <button type="button" key={v} aria-pressed={period === v} onClick={() => setPeriod(v)} className="min-h-11 rounded-2xl border border-line aria-pressed:bg-line">{l}</button>)}
      </div>
      {period === 0 && <div className="grid grid-cols-2 gap-3">
        {([["С даты", from, setFrom], ["По дату", to, setTo]] as const).map(([l, v, set]) => <label key={l} className="min-w-0 text-sm">{l}<input type="date" value={v} onChange={(e) => set(e.target.value)} className="min-h-12 w-full rounded-2xl border border-line bg-surface px-2" /></label>)}
      </div>}
      {error ? <p role="alert">Не получилось открыть хранилище браузера.</p> : !list ? <p className="text-muted">Загружаем записи…</p> :
        shown.length < MIN_ENTRIES ? <EmptyState icon={Sprout} title="Твоя история впереди" text="Здесь постепенно появится твоя история. Не нужно ничего специально фиксировать — записывай только то, что считаешь полезным."><PrimaryButton href="/journal">Открыть дневник</PrimaryButton></EmptyState> : <>
          <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">{s.totals.map(([l, v]) => <Card key={l} className="!p-4"><dt className="text-sm text-muted">{l}</dt><dd className="font-display text-3xl">{v}</dd></Card>)}</dl>
          <p className="text-sm text-muted">Это число записей, а не то, как часто что-то происходило на самом деле. Импульс здесь — запись «Заметил желание» или пауза с желанием выше 0.</p>
          <Card className="!bg-line"><SectionHeading title="Что мы замечаем" />
            {s.patterns.length ? <ul className="space-y-3">{s.patterns.map((p) => <li key={p}>{p}</li>)}</ul> : <p>Пока в твоих записях нет достаточно заметных повторов. Это нормально.</p>}
          </Card>
          <ChartCard title="Дни недели" data={s.weekdays} series={one} />
          <ChartCard title="Время суток" text="Ночь 0–6, утро 6–12, день 12–18, вечер 18–24." data={s.hours} series={one} />
          <ChartCard title="Эмоции" text="В одной записи может быть несколько." data={s.mood} series={one} horizontal />
          <ChartCard title="Места и занятия" data={s.contexts} series={one} horizontal />
          <ChartCard title="Желание до и после паузы" text="Последние 20 пауз с обеими оценками, от 0 до 10." data={s.urges} series={[["before", "До", "#A8B49A"], ["after", "После", "#647D6B"]]} />
        </>}
    </>
  );
}
