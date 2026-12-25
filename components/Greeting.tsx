"use client";
import { useEffect, useState } from "react";
import { useSettings } from "./settings/SettingsProvider";
import { Header } from "./Header";

export function Greeting() {
  const s = useSettings();
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  const h = now?.getHours() ?? 12;
  const part = h < 5 ? "Доброй ночи" : h < 12 ? "Доброе утро" : h < 18 ? "Добрый день" : "Добрый вечер";
  const name = s.name.trim();
  return (
    <>
      <p className="mb-3 min-h-6 text-sm text-muted">
        {now && <>{s.greeting && `${part}${name ? `, ${name}` : ""} · `}<time>{now.toLocaleDateString("ru-RU", { weekday: "long", day: "numeric", month: "long" })}</time></>}
      </p>
      <Header title={s.greeting ? "Привет. Как ты сегодня?" : "Твоё пространство"} subtitle="Ты можешь двигаться в своём темпе." />
    </>
  );
}
