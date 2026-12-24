"use client";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, NotebookPen } from "lucide-react";
import { activities, emotions, events, journalService, places, type JournalEntry } from "@/lib/journalService";
import { Header } from "../Header";
import { Card, EmptyState, PrimaryButton, SecondaryButton } from "../ui";
import { EntryForm, type Draft } from "./EntryForm";

type View = "day" | "week" | "month";
const day = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
function range(view: View, d: Date): [string, string] {
  const y = d.getFullYear(), m = d.getMonth(), n = d.getDate(), w = (d.getDay() + 6) % 7;
  if (view === "day") return [day(d), day(d)];
  if (view === "week") return [day(new Date(y, m, n - w)), day(new Date(y, m, n - w + 6))];
  return [day(new Date(y, m, 1)), day(new Date(y, m + 1, 0))];
}
const field = "min-h-12 w-full rounded-2xl border border-line bg-surface px-3";

export function Journal() {
  const [list, setList] = useState<JournalEntry[] | null>(null);
  const [error, setError] = useState("");
  const [draft, setDraft] = useState<Draft | null>(null);
  const [removing, setRemoving] = useState("");
  const [view, setView] = useState<View>("month");
  const [cur, setCur] = useState(() => new Date());
  const [f, setF] = useState({ from: "", to: "", event: "", emotion: "", place: "", activity: "" });

  const refresh = useCallback(() => journalService.getEntries().then(setList).catch(() => setError("Не получилось открыть хранилище браузера.")), []);
  useEffect(() => { refresh(); }, [refresh]);
  const act = async (op: () => Promise<unknown>) => {
    try { await op(); setError(""); setDraft(null); setRemoving(""); await refresh(); }
    catch { setError("Не получилось сохранить изменения. Попробуй ещё раз."); }
  };
  const save = (d: Draft) => act(() => d.id ? journalService.updateEntry(d as JournalEntry) : journalService.createEntry(d));

  const custom = f.from || f.to;
  const [a, b] = custom ? [f.from || "0000", f.to || "9999"] : range(view, cur);
  const shown = (list ?? []).filter((e) => {
    const k = day(new Date(e.date));
    return k >= a && k <= b && (!f.event || e.event === f.event) && (!f.emotion || e.emotions.includes(f.emotion as never)) && (!f.place || e.place === f.place) && (!f.activity || e.activity === f.activity);
  });
  const marked = new Set((list ?? []).map((e) => day(new Date(e.date))));
  const y = cur.getFullYear(), m = cur.getMonth();
  const blanks = (new Date(y, m, 1).getDay() + 6) % 7;

  return (
    <>
      <Header title="Мой дневник" subtitle="Замечать — уже значит лучше понимать себя. Записывай столько, сколько хочется." />
      {error && <p role="alert" className="rounded-2xl bg-line p-4">{error}</p>}
      {draft ? <EntryForm initial={draft} onSave={save} onCancel={() => setDraft(null)} /> : <>
        <PrimaryButton onClick={() => setDraft({ date: new Date().toISOString(), event: null, emotions: [], place: null, activity: null, note: "" })}>Добавить наблюдение</PrimaryButton>
        <div role="group" aria-label="Период" className="grid grid-cols-3 gap-2">{([["day", "День"], ["week", "Неделя"], ["month", "Месяц"]] as const).map(([v, l]) =>
          <button type="button" key={v} aria-pressed={view === v} onClick={() => { setView(v); setF({ ...f, from: "", to: "" }); }} className="min-h-11 rounded-2xl border border-line aria-pressed:bg-line">{l}</button>)}</div>
        <Card className="!p-4">
          <div className="mb-3 flex items-center justify-between">
            <button type="button" aria-label="Предыдущий месяц" className="p-3" onClick={() => setCur(new Date(y, m - 1, 1))}><ChevronLeft /></button>
            <h2 className="font-display text-xl">{cur.toLocaleDateString("ru-RU", { month: "long", year: "numeric" })}</h2>
            <button type="button" aria-label="Следующий месяц" className="p-3" onClick={() => setCur(new Date(y, m + 1, 1))}><ChevronRight /></button>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center">
            {["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map((w) => <span key={w} className="text-xs text-muted">{w}</span>)}
            {Array.from({ length: blanks }, (_, i) => <span key={"b" + i} />)}
            {Array.from({ length: new Date(y, m + 1, 0).getDate() }, (_, i) => {
              const d = new Date(y, m, i + 1), k = day(d), has = marked.has(k);
              return <button type="button" key={k} aria-label={`${d.toLocaleDateString("ru-RU")}${has ? ", есть записи" : ""}`} aria-pressed={day(cur) === k}
                onClick={() => { setCur(d); setView("day"); setF({ ...f, from: "", to: "" }); }} className="flex h-11 flex-col items-center justify-center rounded-xl aria-pressed:bg-line">
                {i + 1}<span className={`size-1.5 rounded-full ${has ? "bg-dark" : ""}`} /></button>;
            })}
          </div>
        </Card>
        <details className="rounded-3xl border border-line bg-surface p-5">
          <summary className="cursor-pointer">Фильтры</summary>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {(["from", "to"] as const).map((k) => <label key={k} className="text-sm">{k === "from" ? "С даты" : "По дату"}<input type="date" className={field} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} /></label>)}
            {([["event", "Событие", events], ["emotion", "Эмоция", emotions], ["place", "Место", places], ["activity", "Занятие", activities]] as const).map(([k, l, o]) =>
              <label key={k} className="text-sm">{l}<select className={field} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })}><option value="">Все</option>{Object.entries(o).map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select></label>)}
            <SecondaryButton onClick={() => setF({ from: "", to: "", event: "", emotion: "", place: "", activity: "" })}>Сбросить</SecondaryButton>
          </div>
        </details>
        <h2 className="font-display text-2xl">Последние наблюдения</h2>
        {list && !shown.length && <EmptyState icon={NotebookPen} title="Здесь пока тихо" text="Для этого периода и фильтров записей нет." />}
        {shown.map((e) => <article key={e.id}><Card className="space-y-2">
          <p className="text-sm text-muted">{new Date(e.date).toLocaleString("ru-RU", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })}</p>
          <h3 className="font-semibold">{e.event ? events[e.event] : e.pause ? "Пауза" : "Наблюдение"}</h3>
          {e.emotions.length > 0 && <p>{e.emotions.map((x) => emotions[x]).join(", ")}</p>}
          {(e.place || e.activity) && <p className="text-muted">{[e.place && places[e.place], e.activity && activities[e.activity]].filter(Boolean).join(", ")}</p>}
          {e.pause && <p className="text-muted">Пауза: желание до — {e.pause.initialUrge ?? "не отмечено"}, после — {e.pause.finalUrge ?? "не отмечено"}</p>}
          {e.note && <p className="whitespace-pre-wrap break-words">{e.note}</p>}
          <div className="flex flex-wrap gap-2 pt-2">
            {removing === e.id ? <><SecondaryButton onClick={() => act(() => journalService.deleteEntry(e.id))}>Да, удалить</SecondaryButton><SecondaryButton onClick={() => setRemoving("")}>Оставить</SecondaryButton></>
              : <><SecondaryButton onClick={() => { setDraft(e); window.scrollTo(0, 0); }}>Изменить</SecondaryButton><SecondaryButton onClick={() => setRemoving(e.id)}>Удалить</SecondaryButton></>}
          </div>
        </Card></article>)}
      </>}
    </>
  );
}
