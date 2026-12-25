import { load, save } from "./storage";
export type Learning = { done: string[]; doneAt?: Record<string, string>; last: string | null; answers: Record<string, string> };
export const getLearning = () => ({ done: [], last: null, answers: {}, ...load<Partial<Learning>>("learning", {}) } as Learning);
export const updateLearning = (patch: (l: Learning) => Partial<Learning>) => {
  const l = getLearning(), next = { ...l, ...patch(l) };
  return { next, ok: save("learning", next) };
};
