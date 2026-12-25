"use client";
import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { useSettings } from "./settings/SettingsProvider";
import { Card } from "./ui";

export function DailyReminder() {
  const { phrases } = useSettings();
  const [i, setI] = useState(0);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- чтение браузерного хранилища после гидратации
  useEffect(() => setI(new Date().getDate()), []);
  return (
    <Card className="flex h-full flex-col justify-between gap-5 !bg-line">
      <div>
        <h2 className="text-sm text-muted">Напоминание на сегодня</h2>
        <p aria-live="polite" className="mt-3 font-display text-2xl">{phrases[i % phrases.length]}</p>
      </div>
      <button type="button" onClick={() => setI((n) => n + 1)} className="flex min-h-11 items-center gap-2 self-start rounded-2xl bg-surface px-4 text-sm transition hover:text-dark active:scale-95">
        <RefreshCw aria-hidden size={16} />Другая фраза
      </button>
    </Card>
  );
}
