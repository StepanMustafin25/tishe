import { load } from "./storage";

export const events = { touched: "Прикоснулся к волосам", twisted: "Накручивал волосы", pulled: "Выдёргивал волосы", noticed: "Заметил желание, но не стал действовать", switched: "Удалось переключиться" };
export const emotions = { anxiety: "Тревога", boredom: "Скука", stress: "Стресс", fatigue: "Усталость", tension: "Напряжение", focus: "Сосредоточенность", unsure: "Не могу определить" };
export const places = { home: "Дома", work: "На учёбе или работе", transit: "В транспорте", outside: "На улице", elsewhere: "В другом месте" };
export const activities = { computer: "Работал за компьютером", video: "Смотрел видео", reading: "Читал", lying: "Лежал", talking: "Общался", other: "Другое" };

export type PauseData = { initialUrge: number | null; finalUrge: number | null; selectedExercise: string; duration: number; completed: boolean };
export type JournalEntry = {
  id: string; date: string; event: keyof typeof events | null; emotions: (keyof typeof emotions)[];
  place: keyof typeof places | null; activity: keyof typeof activities | null; note: string; pause?: PauseData;
};

const STORE = "entries";
const open = () => new Promise<IDBDatabase>((res, rej) => {
  const r = indexedDB.open("tishe", 1);
  r.onupgradeneeded = () => r.result.createObjectStore(STORE, { keyPath: "id" });
  r.onsuccess = () => { r.result.onversionchange = () => r.result.close(); res(r.result); };
  r.onblocked = () => rej(new Error("IndexedDB занята другой вкладкой"));
  r.onerror = () => rej(r.error);
});
async function run<T>(mode: IDBTransactionMode, op: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open();
  return new Promise<T>((res, rej) => {
    try {
      const tx = db.transaction(STORE, mode);
      const req = op(tx.objectStore(STORE));
      tx.oncomplete = () => { db.close(); res(req.result); };
      tx.onabort = () => { db.close(); rej(tx.error); };
    } catch (e) { db.close(); rej(e); }
  });
}
// Однократный перенос пауз из прежнего хранилища LocalStorage.
type Old = PauseData & { id: string; date: string; emotionalState: keyof typeof emotions | null };
async function migrate() {
  const old = load<Old[]>("pause-sessions", []);
  if (!Array.isArray(old) || !old.length) return;
  for (const { id, date, emotionalState, ...pause } of old)
    await run("readwrite", (s) => s.put({ id, date, event: null, emotions: emotionalState ? [emotionalState] : [], place: null, activity: null, note: "", pause }));
  localStorage.removeItem("tishe:pause-sessions");
}

export const journalService = {
  async createEntry(data: Omit<JournalEntry, "id">) {
    const entry = { ...data, id: `${Date.now()}-${Math.random().toString(36).slice(2)}` };
    await run("readwrite", (s) => s.add(entry));
    return entry;
  },
  async getEntries(): Promise<JournalEntry[]> {
    await migrate();
    const all = await run<JournalEntry[]>("readonly", (s) => s.getAll());
    return all.sort((a, b) => b.date.localeCompare(a.date));
  },
  async updateEntry(entry: JournalEntry) { await run("readwrite", (s) => s.put(entry)); },
  async deleteEntry(id: string) { await run("readwrite", (s) => s.delete(id)); },
  async getEntriesByDate(from: Date, to: Date = from) {
    const a = new Date(from).setHours(0, 0, 0, 0), b = new Date(to).setHours(23, 59, 59, 999);
    return (await this.getEntries()).filter((e) => { const t = Date.parse(e.date); return t >= a && t <= b; });
  },
};
