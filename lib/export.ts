import { activities, emotions, events, places, type JournalEntry } from "./journalService";
export function toCsv(list: JournalEntry[]) {
  // апостроф не даёт табличным редакторам выполнить текст как формулу
  const q = (v: unknown) => `"${String(v ?? "").replace(/^([=+\-@\t\r])/, "'$1").replace(/"/g, '""')}"`;
  const head = ["Дата", "Событие", "Эмоции", "Место", "Занятие", "Заметка", "Желание до", "Желание после", "Упражнение", "Секунд", "Завершено"];
  const rows = list.map((e) => [e.date, e.event && events[e.event], e.emotions.map((x) => emotions[x]).join("; "), e.place && places[e.place], e.activity && activities[e.activity], e.note, e.pause?.initialUrge, e.pause?.finalUrge, e.pause?.selectedExercise, e.pause?.duration, e.pause ? (e.pause.completed ? "да" : "нет") : ""]);
  return "\uFEFF" + [head, ...rows].map((r) => r.map(q).join(",")).join("\r\n");
}
export function download(name: string, type: string, data: string) {
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(new Blob([data], { type })), download: name });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
