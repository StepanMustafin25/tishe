"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { MotionGlobalConfig } from "framer-motion";
import { defaults, reminderNames, settingsService, type ReminderId } from "@/lib/settingsService";
import { load, save } from "@/lib/storage";

export const useSettings = () => useSyncExternalStore(settingsService.subscribe, () => settingsService.get(), () => defaults);

/** Применяет тему и анимации, показывает напоминания, пока приложение открыто. */
export function SettingsEffects() {
  const s = useSettings();
  const [due, setDue] = useState<ReminderId[]>([]);
  useEffect(() => {
    const cur = settingsService.get();
    document.documentElement.dataset.theme = cur.theme;
    document.documentElement.dataset.motion = cur.animations ? "on" : "off";
    MotionGlobalConfig.skipAnimations = !cur.animations;
  }, [s]);
  useEffect(() => {
    const check = () => {
      const cur = settingsService.get(), now = new Date(), day = now.toDateString();
      const time = now.toTimeString().slice(0, 5);
      const fired = load<Record<string, string>>("reminders-fired", {});
      for (const id of Object.keys(reminderNames) as ReminderId[]) {
        const r = cur.reminders[id], key = `${day} ${r.time}`;
        // не позже чем через час после выбранного времени
        const late = (Date.parse(`${day} ${time}`) - Date.parse(`${day} ${r.time}`)) / 60000;
        if (!r.on || late < 0 || late > 60 || fired[id] === key) continue;
        fired[id] = key; save("reminders-fired", fired);
        setDue((d) => [...new Set([...d, id])]);
        if (cur.notify && "Notification" in window && Notification.permission === "granted") {
          navigator.serviceWorker?.getRegistration().then((w) => w?.showNotification("тише.", { body: "Мягкое напоминание" })).catch(() => {});
        }
      }
    };
    check();
    const t = setInterval(check, 20_000);
    return () => clearInterval(t);
  }, [s]);
  const active = due.filter((id) => s.reminders[id].on);
  if (!active.length) return null;
  return (
    <div role="status" className="fixed inset-x-4 bottom-24 z-20 mx-auto max-w-md space-y-2 rounded-3xl border border-primary bg-surface p-4 md:bottom-6">
      {active.map((id) => <Link key={id} href={reminderNames[id][1]} onClick={() => setDue(due.filter((x) => x !== id))} className="block py-2 underline">Если хочется: {reminderNames[id][0].toLowerCase()}</Link>)}
      <button type="button" onClick={() => setDue([])} className="min-h-11 text-sm text-muted">Закрыть</button>
    </div>
  );
}
