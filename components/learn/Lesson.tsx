"use client";
import { useEffect, useState } from "react";
import { BookOpen } from "lucide-react";
import { lessons, sources } from "@/lib/lessons";
import { getLearning, updateLearning } from "@/lib/learning";
import { Card, PrimaryButton, SecondaryButton, SectionHeading } from "../ui";

export function Lesson({ slug }: { slug: string }) {
  const i = lessons.findIndex((l) => l.slug === slug), l = lessons[i], next = lessons[i + 1];
  const [node, setNode] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const [answer, setAnswer] = useState("");
  const [done, setDone] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const { next: s, ok } = updateLearning(() => ({ last: slug }));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- чтение браузерного хранилища после гидратации
    setDone(s.done.includes(slug)); setAnswer(getLearning().answers[slug] ?? ""); setFailed(!ok);
  }, [slug]);
  const [q, right, wrong, why] = l.quiz;
  return (
    <article className="space-y-6">
      <div className="rounded-3xl bg-gradient-to-br from-line to-secondary p-8">
        <BookOpen aria-hidden size={48} strokeWidth={1} />
        <h1 className="mt-6 font-display text-3xl [overflow-wrap:anywhere] md:text-4xl">{l.title}</h1>
        <p className="mt-2">{l.min} мин чтения</p>
      </div>
      {l.text.map(([h, t]) => <section key={h}><SectionHeading title={h} /><p>{t}</p></section>)}
      <Card>
        <SectionHeading title="Схема" text="Нажми на элемент, чтобы узнать больше." />
        <div className="grid gap-2 sm:grid-cols-3">{l.flow.map(([n], k) => <button type="button" key={n} aria-pressed={node === k} onClick={() => setNode(k)} className="min-h-14 rounded-2xl border border-line px-3 aria-pressed:border-dark aria-pressed:bg-line">{k + 1}. {n}</button>)}</div>
        <p aria-live="polite" className="mt-4">{l.flow[node][1]}</p>
      </Card>
      <details className="rounded-3xl border border-line bg-surface p-5"><summary className="cursor-pointer font-semibold">{l.more[0]}</summary><p className="mt-3">{l.more[1]}</p></details>
      <Card><SectionHeading title="Практический пример" text={l.example} /></Card>
      <Card className="!bg-line"><SectionHeading title="Попробуй применить" text={l.apply} /></Card>
      <label className="block">{l.reflect} <span className="text-muted">(необязательно, хранится в этом браузере)</span>
        <textarea rows={3} value={answer} onChange={(e) => { const v = e.target.value; setAnswer(v); setFailed(!updateLearning((s) => ({ answers: { ...s.answers, [slug]: v } })).ok); }} className="mt-2 w-full rounded-2xl border border-line bg-surface p-3" />
      </label>
      <Card>
        <SectionHeading title="Проверь понимание" text={q} />
        <div className="grid gap-2">{(i % 2 ? [wrong, right] : [right, wrong]).map((o) => <button type="button" key={o} aria-pressed={pick === o} onClick={() => setPick(o)} className="min-h-12 rounded-2xl border border-line px-4 aria-pressed:bg-line">{o}</button>)}</div>
        <p aria-live="polite" className="mt-3">{pick && `${pick === right ? "Верно." : `Правильный ответ: «${right}».`} ${why}`}</p>
      </Card>
      {failed && <p role="alert">Не получилось сохранить: возможно, браузер блокирует хранилище.</p>}
      <div className="flex flex-wrap gap-3">
        <PrimaryButton onClick={() => { const r = updateLearning((s) => ({ done: [...new Set([...s.done, slug])], doneAt: { ...s.doneAt, [slug]: s.doneAt?.[slug] ?? (s.done.includes(slug) ? "" : new Date().toISOString()) } })); setDone(r.ok); setFailed(!r.ok); }}>{done ? "Пройден ✓" : "Урок завершён"}</PrimaryButton>
        <SecondaryButton href={next ? `/learn/${next.slug}` : "/progress"}>{next ? "Следующий урок" : "К прогрессу"}</SecondaryButton>
        <SecondaryButton href="/learn">Все уроки</SecondaryButton>
      </div>
      <section className="text-sm">
        <h2 className="font-display text-xl">Источники</h2>
        <ul className="mt-2 space-y-2">{l.src.map((k) => <li key={k}><a href={sources[k][1]} target="_blank" rel="noreferrer" className="underline">{sources[k][0]}</a></li>)}</ul>
        <p className="mt-3 text-muted">Краткий пересказ; не проверен клиническим специалистом и не заменяет консультацию.</p>
      </section>
    </article>
  );
}
