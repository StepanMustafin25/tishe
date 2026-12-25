import { load, save } from "./storage";

export type EmotionalState = "anxiety" | "boredom" | "stress" | "fatigue" | "focus" | "unsure";
export type ExerciseId = "beads" | "breathing" | "symbols" | "palms" | "squeeze" | "posture" | "competing";
export type PauseSession = {
  id: string; date: string; initialUrge: number | null; finalUrge: number | null;
  emotionalState: EmotionalState | null; selectedExercise: ExerciseId; duration: number; completed: boolean;
};
const KEY = "pause-sessions";
export function getSessions(): PauseSession[] {
  const v = load<unknown>(KEY, []);
  return Array.isArray(v) ? (v as PauseSession[]) : [];
}
export const getSessionsForDate = (day: Date) =>
  getSessions().filter((s) => new Date(s.date).toDateString() === day.toDateString());
export const saveSession = (s: PauseSession) => save(KEY, [...getSessions().filter((x) => x.id !== s.id), s]);
