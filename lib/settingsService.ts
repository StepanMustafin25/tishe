import { load, save } from "./storage";
import { phrases } from "./dashboard";

export const reminderNames = { pause: ["Сделать паузу", "/pause"], journal: ["Записать наблюдение", "/journal"], exercise: ["Попробовать упражнение", "/toolkit"] } as const;
export type ReminderId = keyof typeof reminderNames;
export type Settings = {
  name: string; greeting: boolean; theme: "light" | "dark"; animations: boolean; sounds: boolean; notify: boolean;
  exercises: string[]; phrases: string[]; reminders: Record<ReminderId, { on: boolean; time: string }>;
};
export const defaults: Settings = {
  name: "", greeting: true, theme: "light", animations: true, sounds: true, notify: false, exercises: [], phrases,
  reminders: { pause: { on: false, time: "12:00" }, journal: { on: false, time: "20:00" }, exercise: { on: false, time: "17:00" } },
};
let cache: Settings | null = null;
export const settingsService = {
  get(): Settings { return (cache ??= { ...defaults, ...load<Partial<Settings>>("settings", {}) }); },
  update(patch: Partial<Settings>) {
    cache = { ...this.get(), ...patch };
    const ok = save("settings", cache);
    window.dispatchEvent(new Event("tishe:settings"));
    return ok;
  },
  subscribe(fn: () => void) {
    const onStorage = () => { cache = null; fn(); };
    window.addEventListener("tishe:settings", fn); window.addEventListener("storage", onStorage);
    return () => { window.removeEventListener("tishe:settings", fn); window.removeEventListener("storage", onStorage); };
  },
  async deleteAll() {
    await new Promise<void>((res, rej) => {
      const r = indexedDB.deleteDatabase("tishe");
      r.onsuccess = () => res(); r.onerror = () => rej(r.error); r.onblocked = () => rej(new Error("blocked"));
    });
    Object.keys(localStorage).filter((k) => k.startsWith("tishe:")).forEach((k) => localStorage.removeItem(k));
    cache = null;
  },
};
