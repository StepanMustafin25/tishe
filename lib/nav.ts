import { House, Wind, NotebookPen, ChartLine, BookOpen, Shapes, Sprout, Settings, UserRound } from "lucide-react";
export const nav = [
  { href: "/", label: "Главная", icon: House },
  { href: "/pause", label: "Пауза", icon: Wind },
  { href: "/journal", label: "Дневник", icon: NotebookPen },
  { href: "/insights", label: "Аналитика", icon: ChartLine },
  { href: "/learn", label: "Образование", icon: BookOpen },
  { href: "/toolkit", label: "Инструменты", icon: Shapes },
  { href: "/progress", label: "Прогресс", icon: Sprout },
];
export const settings = { href: "/settings", label: "Настройки", icon: Settings };
export const mobileNav = [nav[0], nav[1], nav[2], nav[6], { ...settings, label: "Профиль", icon: UserRound }];
export const extraNav = [nav[3], nav[4], nav[5]];
