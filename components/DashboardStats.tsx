"use client";
import { useEffect, useState } from "react";
import { getDashboardStats } from "@/lib/dashboard";
import { tools } from "./toolkit/tools";
import { Card, SectionHeading } from "./ui";

export function DashboardStats() {
  const [s, setS] = useState<Awaited<ReturnType<typeof getDashboardStats>> | null>(null);
  const [error, setError] = useState(false);
  useEffect(() => { getDashboardStats().then(setS).catch(() => setError(true)); }, []);
  const rows = [
    ["Наблюдений сегодня", s?.observationsToday ?? "…"],
    ["Осознанных пауз", s?.mindfulPauses ?? "…"],
    ["Последнее упражнение", s ? (tools.find((t) => t.id === s.lastExercise)?.name ?? "Пока нет") : "…"],
  ];
  return (
    <Card className="h-full">
      <SectionHeading title="Твои наблюдения" text={error ? "Не получилось открыть хранилище браузера." : "Записывать не обязательно."} />
      {!error && <dl className="divide-y divide-line">{rows.map(([l, v]) => <div key={l} className="flex items-baseline justify-between gap-4 py-3"><dt className="text-muted">{l}</dt><dd className="text-right font-display text-xl">{v}</dd></div>)}</dl>}
    </Card>
  );
}
