"use client";
import { useEffect, useState } from "react";

export function Greeting() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  const h = now?.getHours() ?? 12;
  const part = h < 5 ? "Доброй ночи" : h < 12 ? "Доброе утро" : h < 18 ? "Добрый день" : "Добрый вечер";
  return (
    <p className="mb-3 min-h-6 text-sm text-muted">
      {now && <>{part} · <time>{now.toLocaleDateString("ru-RU", { weekday: "long", day: "numeric", month: "long" })}</time></>}
    </p>
  );
}
