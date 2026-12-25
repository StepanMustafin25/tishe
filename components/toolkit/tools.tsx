import { Activity, AudioLines, Circle, CircleDot, Eye, Grid3x3, Hand, HandHeart, ListChecks, Loader, Search, Shapes, Sparkles, Waves as WavesIcon, Wind, PersonStanding, type LucideIcon } from "lucide-react";
import type { ComponentType } from "react";
import type { categories } from "@/lib/toolkit";
import { Beads } from "../pause/Beads";
import { Symbols } from "../pause/Symbols";
import { Breathing } from "../pause/Breathing";
import { Bubbles, Spinner } from "./Hands";
import { FindObject, Order } from "./Games";
import { Sounds, Waves } from "./Calm";
import { Actions, BodyScan, Competing, Grounding, HandPositions, Relax, Urge } from "./Steps";

export type Tool = { id: string; name: string; desc: string; time: string; cat: keyof typeof categories; icon: LucideIcon; Component: ComponentType };
const t = (id: string, cat: Tool["cat"], name: string, desc: string, time: string, icon: LucideIcon, Component: ComponentType): Tool => ({ id, cat, name, desc, time, icon, Component });
export const tools = [
  t("beads", "hands", "Бусины", "Передвигай без цели", "любая", CircleDot, Beads),
  t("bubbles", "hands", "Пузырьки", "Лопай и надувай", "1–3 мин", Circle, Bubbles),
  t("spinner", "hands", "Вертушка", "Крути в своём темпе", "любая", Loader, Spinner),
  t("symbols", "focus", "Пары символов", "Найди одинаковые", "1–2 мин", Shapes, Symbols),
  t("find", "focus", "Найди объект", "Один среди многих", "1–3 мин", Search, FindObject),
  t("order", "focus", "По порядку", "Числа от 1 до 16", "1–2 мин", Grid3x3, Order),
  t("breathing", "relax", "Дыхание", "Круг задаёт ритм", "1–3 мин", Wind, Breathing),
  t("sounds", "relax", "Звуки", "Дождь, ветер, прибой", "любая", AudioLines, Sounds),
  t("waves", "relax", "Волны", "Спокойное движение", "любая", WavesIcon, Waves),
  t("relax", "relax", "Расслабление", "Напрячь и отпустить", "2 мин", Sparkles, Relax),
  t("grounding", "mind", "5–4–3–2–1", "Заметить окружающее", "2–3 мин", Eye, Grounding),
  t("body", "mind", "Сканирование тела", "Внимание от стоп к голове", "3 мин", PersonStanding, BodyScan),
  t("urge", "hard", "Наблюдать импульс", "Заметить, не борясь", "2 мин", Activity, Urge),
  t("actions", "hard", "Другие действия", "Карточки с идеями", "1 мин", ListChecks, Actions),
  t("hands", "hard", "Положение рук", "Практические подсказки", "1 мин", Hand, HandPositions),
  t("hrt", "hard", "Конкурирующая реакция", "Напоминание из HRT", "1–2 мин", HandHeart, Competing),
];
