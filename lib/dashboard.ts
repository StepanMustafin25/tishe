export type DashboardStats = { observationsToday: number; mindfulPauses: number; lastExercise: string | null };

// Демо-значения. Позже заменить чтением дневника через load() из lib/storage.
export const isDemo = true;
export function getDashboardStats(): DashboardStats {
  return { observationsToday: 2, mindfulPauses: 5, lastExercise: "Спокойное дыхание" };
}

export const phrases = [
  "Тебе не нужно быть идеальным.",
  "Осознанность — уже маленький шаг.",
  "Ты заслуживаешь заботы даже в сложные дни.",
  "Не нужно торопиться.",
];
