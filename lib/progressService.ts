import { activities, emotions, journalService, places, type JournalEntry } from "./journalService";
import { getLearning } from "./learning";
import { lessons } from "./lessons";
import { fromPause, getHistory } from "./toolkit";
import { load, save } from "./storage";
import { tools } from "@/components/toolkit/tools";

export type Milestone = { date: string; text: string }; // date "" — дата неизвестна
export const stages = [["Семечко", 0], ["Росток", 1], ["Маленькое растение", 6], ["Растение с листьями", 15], ["Развитое растение", 30]] as const;

// Обстоятельство, отмеченное не менее 3 раз. Счётчик не уменьшается от новых записей.
function findTriggers(list: JournalEntry[]): Milestone[] {
  const seen = new Map<string, number>(), out: Milestone[] = [];
  for (const e of list) {
    const keys = [...e.emotions.filter((x) => x !== "unsure").map((x) => emotions[x]), e.place && e.place !== "elsewhere" && places[e.place], e.activity && e.activity !== "other" && activities[e.activity]];
    for (const k of keys) if (k) {
      seen.set(k, (seen.get(k) ?? 0) + 1);
      if (seen.get(k) === 3) out.push({ date: e.date, text: `Замечено повторяющееся обстоятельство: «${k}»` });
    }
  }
  return out;
}

export const progressService = {
  async getProgress() {
    const list = (await journalService.getEntries()).reverse(); // от старых к новым
    const learning = getLearning();
    const done = lessons.filter((l) => learning.done.includes(l.slug));
    const pauses = list.filter((e) => e.pause), observations = list.filter((e) => !e.pause);
    const uses = [...getHistory(), ...pauses.map((e) => ({ tool: fromPause[e.pause!.selectedExercise] ?? e.pause!.selectedExercise, date: e.date }))].sort((a, b) => a.date.localeCompare(b.date));
    const firstUse = new Map<string, string>();
    uses.forEach((u) => { if (!firstUse.has(u.tool)) firstUse.set(u.tool, u.date); });
    const triggers = findTriggers(list);

    const milestones: Milestone[] = [
      ...(observations[0] ? [{ date: observations[0].date, text: "Первое наблюдение в дневнике" }] : []),
      ...(pauses[0] ? [{ date: pauses[0].date, text: "Первая осознанная пауза" }] : []),
      ...[...firstUse].map(([id, date]) => ({ date, text: `Новое упражнение: ${tools.find((t) => t.id === id)?.name ?? "из паузы"}` })),
      ...done.map((l) => ({ date: learning.doneAt?.[l.slug] ?? "", text: l.slug === "hrt" ? "Знакомство с методом HRT" : `Изучен урок «${l.title}»` })),
      ...triggers,
    ].sort((a, b) => b.date.localeCompare(a.date));

    const days = new Map<string, { observations: number; pauses: number; lessons: number }>();
    const add = (date: string, k: "observations" | "pauses" | "lessons") => {
      if (!date) return;
      const d = new Date(date).toLocaleDateString("sv");
      const v = days.get(d) ?? { observations: 0, pauses: 0, lessons: 0 };
      v[k]++; days.set(d, v);
    };
    list.forEach((e) => add(e.date, e.pause ? "pauses" : "observations"));
    done.forEach((l) => add(learning.doneAt?.[l.slug] ?? "", "lessons"));

    const points = observations.length + pauses.length * 2 + done.length * 2 + firstUse.size + triggers.length * 3;
    const stage = stages.reduce((s, [, min], i) => (points >= min ? i : s), 0);
    return {
      stats: [["Всего наблюдений", list.length], ["Осознанных пауз", pauses.length], ["Выполненных упражнений", pauses.filter((e) => e.pause!.completed).length], ["Изученных уроков", done.length], ["Обнаруженных закономерностей", triggers.length]] as const,
      milestones, history: [...days].sort((a, b) => b[0].localeCompare(a[0])), points, stage,
    };
  },
  getSeenStage: () => load<number>("plant-stage", 0),
  saveStage: (stage: number) => save("plant-stage", stage),
};
export type Progress = Awaited<ReturnType<typeof progressService.getProgress>>;
