import { journalService } from "./journalService";
import { getHistory, fromPause } from "./toolkit";
import { dayKey } from "./date";

export async function getDashboardStats() {
  const list = await journalService.getEntries();
  const today = dayKey(new Date());
  const pauses = list.filter((e) => e.pause);
  const last = [...getHistory(), ...pauses.map((e) => ({ tool: fromPause[e.pause!.selectedExercise] ?? e.pause!.selectedExercise, date: e.date }))].sort((a, b) => b.date.localeCompare(a.date))[0];
  return { observationsToday: list.filter((e) => !e.pause && dayKey(new Date(e.date)) === today).length, mindfulPauses: pauses.length, lastExercise: last?.tool ?? null };
}

export const phrases = [
  "Тебе не нужно быть идеальным.",
  "Осознанность — уже маленький шаг.",
  "Ты заслуживаешь заботы даже в сложные дни.",
  "Не нужно торопиться.",
  "Каждое наблюдение имеет значение.",
  "Не нужно сравнивать себя с другими.",
  "Ты можешь двигаться в своём темпе.",
  "Прогресс не обязан быть линейным.",
];
