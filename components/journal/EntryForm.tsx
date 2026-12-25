"use client";
import { useEffect, useRef, useState } from "react";
import { activities, emotions, events, places, type JournalEntry } from "@/lib/journalService";
import { Card, PrimaryButton, SecondaryButton } from "../ui";

export type Draft = Omit<JournalEntry, "id"> & { id?: string };
const questions = ["Что произошло?", "Что я чувствовал?", "Где это произошло?", "Чем я занимался?", "Дополнительная информация"];
const local = (iso: string) => new Date(Date.parse(iso) - new Date(iso).getTimezoneOffset() * 60000).toISOString().slice(0, 16);

export function EntryForm({ initial, onSave, onCancel }: { initial: Draft; onSave: (d: Draft) => void; onCancel: () => void }) {
  const [d, setD] = useState(initial);
  const [step, setStep] = useState(0);
  const busy = useRef(false);
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => title.current?.focus(), [step]);
  const chips = (options: Record<string, string>, on: (k: string) => boolean, toggle: (k: string) => void) => (
    <div className="grid gap-2 sm:grid-cols-2">{Object.entries(options).map(([k, label]) =>
      <button type="button" key={k} aria-pressed={on(k)} onClick={() => toggle(k)} className="min-h-12 rounded-2xl border border-line px-4 text-left aria-pressed:border-dark aria-pressed:bg-line">{label}</button>)}</div>
  );
  const one = (field: "event" | "place" | "activity", options: Record<string, string>) =>
    chips(options, (k) => d[field] === k, (k) => setD({ ...d, [field]: d[field] === k ? null : k }));
  return (
    <Card className="space-y-5">
      <p className="text-sm text-muted">Шаг {step + 1} из 5. Любой вопрос можно пропустить.</p>
      <h2 ref={title} tabIndex={-1} className="font-display text-2xl outline-none">{questions[step]}</h2>
      {step === 0 && one("event", events)}
      {step === 1 && chips(emotions, (k) => d.emotions.includes(k as never), (k) => setD({ ...d, emotions: d.emotions.includes(k as never) ? d.emotions.filter((x) => x !== k) : [...d.emotions, k as keyof typeof emotions] }))}
      {step === 2 && one("place", places)}
      {step === 3 && one("activity", activities)}
      {step === 4 && <div className="space-y-4">
        <label className="block">Заметка<textarea rows={4} value={d.note} onChange={(e) => setD({ ...d, note: e.target.value })} className="mt-2 block w-full rounded-2xl border border-line p-3" /></label>
        <label className="block">Когда<input type="datetime-local" value={local(d.date)} onChange={(e) => e.target.value && setD({ ...d, date: new Date(e.target.value).toISOString() })} className="mt-2 block min-h-12 w-full rounded-2xl border border-line px-3" /></label>
      </div>}
      <div className="flex flex-wrap gap-2">
        {step < 4 && <PrimaryButton onClick={() => setStep(step + 1)}>Дальше</PrimaryButton>}
        {step > 0 && <SecondaryButton onClick={() => setStep(step - 1)}>Назад</SecondaryButton>}
        <SecondaryButton onClick={() => { if (busy.current) return; busy.current = true; onSave(d); setTimeout(() => { busy.current = false; }, 1000); }}>Сохранить</SecondaryButton>
        <SecondaryButton onClick={onCancel}>Отмена</SecondaryButton>
      </div>
    </Card>
  );
}
