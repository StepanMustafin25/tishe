"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { lessons } from "@/lib/lessons";
import { getLearning, type Learning } from "@/lib/learning";
import { Card, ProgressIndicator } from "../ui";

export function LessonList() {
  const [s, setS] = useState<Learning>({ done: [], last: null, answers: {} });
  // eslint-disable-next-line react-hooks/set-state-in-effect -- чтение браузерного хранилища после гидратации
  useEffect(() => setS(getLearning()), []);
  return (
    <div className="grid gap-3 sm:grid-cols-2">{lessons.map((l) => {
      const done = s.done.includes(l.slug);
      return <Link key={l.slug} href={`/learn/${l.slug}`} className="rounded-3xl transition hover:-translate-y-1">
        <Card className="flex h-full flex-col justify-between gap-4 hover:border-primary">
          <div><h2 className="font-display text-xl">{l.title}</h2><p className="text-muted">{l.desc} · {l.min} мин</p></div>
          <ProgressIndicator value={done ? 1 : 0} max={1} label={done ? "Пройден" : s.last === l.slug ? "Открыт последним" : "Не пройден"} />
        </Card></Link>;
    })}</div>
  );
}
