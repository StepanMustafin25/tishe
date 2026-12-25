import { load, save } from "./storage";
import { emotions, type JournalEntry } from "./journalService";

export const categories = { hands: "Для рук", focus: "Для внимания", relax: "Для расслабления", mind: "Для осознанности", hard: "Для сложных моментов" };
export type Emotion = keyof typeof emotions;
export type Usage = { tool: string; date: string; emotion: Emotion | null };
export const getHistory = () => load<Usage[]>("tool-history", []);
export const addHistory = (u: Usage) => { const all = [u, ...getHistory()]; const next = all.filter((x, i) => i < 50 || all.findLastIndex((y) => y.tool === x.tool) === i); save("tool-history", next); return next; };
export const getFavorites = () => load<string[]>("favorites", []);
export const setFavorites = (f: string[]) => save("favorites", f);

export const fromPause: Record<string, string> = { palms: "hands", squeeze: "actions", posture: "hands", competing: "hrt" };
/** До трёх инструментов, которые чаще выбирались при этом состоянии. */
export function suggest(emotion: Emotion, entries: JournalEntry[], history: Usage[]) {
  const used = [
    ...entries.filter((e) => e.pause && e.emotions.includes(emotion)).map((e) => fromPause[e.pause!.selectedExercise] ?? e.pause!.selectedExercise),
    ...history.filter((h) => h.emotion === emotion).map((h) => h.tool),
  ];
  const n = new Map<string, number>();
  used.forEach((t) => n.set(t, (n.get(t) ?? 0) + 1));
  return [...n].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([t]) => t);
}
