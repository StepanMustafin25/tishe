import { activities, emotions, places, type JournalEntry } from "./journalService";

export type Row = { name: string; value: number };
export const MIN_ENTRIES = 3; // для показа аналитики
const MIN_PATTERN = 5; // для выводов о долях

export const isImpulse = (e: JournalEntry) => e.event === "noticed" || (e.pause?.initialUrge ?? 0) > 0;
const count = (labels: string[], keys: (string | null)[]): Row[] => labels.map((name) => ({ name, value: keys.filter((k) => k === name).length }));
const tally = <K extends string>(dict: Record<K, string>, keys: (K | null)[]) => count(Object.values<string>(dict), keys.map((k) => (k ? dict[k] : null))).filter((r) => r.value);

export function analyze(list: JournalEntry[]) {
  const pauses = list.filter((e) => e.pause);
  const week = ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"];
  const parts = ["Ночь", "Утро", "День", "Вечер"];
  const hours = count(parts, list.map((e) => parts[Math.floor(new Date(e.date).getHours() / 6)]));
  const mood = tally(emotions, list.flatMap((e) => e.emotions));
  const place = tally(places, list.map((e) => e.place));
  const activity = tally(activities, list.map((e) => e.activity));
  const urges = pauses.filter((e) => e.pause!.initialUrge !== null && e.pause!.finalUrge !== null)
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((e) => ({ name: new Date(e.date).toLocaleDateString("ru-RU", { day: "numeric", month: "numeric" }), before: e.pause!.initialUrge!, after: e.pause!.finalUrge! }));

  const patterns: string[] = [];
  const top = (rows: Row[]) => [...rows].sort((a, b) => b.value - a.value)[0];
  // Вывод о преобладании: не меньше 3 раз, не меньше 40% заполненных ответов и без равенства лидеров.
  const leader = (rows: Row[], filled: number) => {
    const t = top(rows);
    return t && t.value >= 3 && t.value / filled >= 0.4 && rows.filter((r) => r.value === t.value).length === 1 ? t : null;
  };
  if (list.length >= MIN_PATTERN) {
    const m = leader(mood, list.filter((e) => e.emotions.length).length);
    if (m) patterns.push(`В твоих записях часто встречается состояние «${m.name.toLowerCase()}».`);
    const h = top(hours);
    if (h.value > list.length / 2) patterns.push(`Большая часть наблюдений в твоих записях приходится на это время суток: ${h.name.toLowerCase()}.`);
    const p = leader(place, list.filter((e) => e.place).length);
    if (p) patterns.push(`В твоих записях часто отмечено место «${p.name.toLowerCase()}».`);
    const impulses = list.filter(isImpulse);
    for (const r of tally(activities, impulses.map((e) => e.activity)))
      if (r.value >= 3 && r.name !== activities.other) patterns.push(`В твоих записях желание несколько раз отмечено рядом с занятием «${r.name.toLowerCase()}». Возможно, это стоит понаблюдать.`);
  }
  const lower = urges.filter((u) => u.after < u.before).length;
  if (urges.length >= 3 && lower >= 2) patterns.push(`В ${lower} из ${urges.length} сессий с двумя оценками желание после паузы было слабее. Это наблюдение, а не доказательство причины.`);

  return {
    totals: [["Наблюдений", list.length], ["Замеченных импульсов", list.filter(isImpulse).length], ["Осознанных пауз", pauses.length], ["Завершённых упражнений", pauses.filter((e) => e.pause!.completed).length]] as const,
    weekdays: count(week, list.map((e) => week[(new Date(e.date).getDay() + 6) % 7])),
    hours, mood, contexts: [...place, ...activity], urges: urges.slice(-20), patterns,
  };
}
