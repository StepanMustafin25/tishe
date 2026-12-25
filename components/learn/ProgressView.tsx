"use client";
import { useEffect, useState } from "react";
import { journalService } from "@/lib/journalService";
import { lessons } from "@/lib/lessons";
import { getLearning } from "@/lib/learning";
import { Card, PrimaryButton, ProgressIndicator, SectionHeading, SecondaryButton } from "../ui";

export function ProgressView() {
  const [done, setDone] = useState(0);
  const [last, setLast] = useState<(typeof lessons)[number]>();
  const [count, setCount] = useState<number | null>(null);
  useEffect(() => {
    const s = getLearning();
    setDone(lessons.filter((l) => s.done.includes(l.slug)).length);
    setLast(lessons.find((l) => l.slug === s.last));
    journalService.getEntries().then((e) => setCount(e.length)).catch(() => {});
  }, []);
  return (
    <>
      <Card className="space-y-4">
        <SectionHeading title="Обучение" text={last ? `Последний урок: ${last.title}` : "Можно начать с любого урока."} />
        <ProgressIndicator value={done} max={lessons.length} label={`Пройдено ${done} из ${lessons.length}`} />
        <PrimaryButton href={last ? `/learn/${last.slug}` : "/learn"}>{last ? "Продолжить" : "К урокам"}</PrimaryButton>
      </Card>
      <Card><SectionHeading title="Наблюдения" text={count === null ? "Загрузка…" : `Записей в дневнике: ${count}. Без серий и штрафов.`} /><SecondaryButton href="/journal">Открыть дневник</SecondaryButton></Card>
    </>
  );
}
