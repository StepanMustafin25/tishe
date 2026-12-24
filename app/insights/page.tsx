import { ChartLine } from "lucide-react";
import { SectionPage } from "@/components/SectionPage";
export const metadata = { title: "Аналитика" };
export default function Page() {
  return <SectionPage title="Аналитика" subtitle="Связи, которые помогают понять себя." icon={ChartLine} empty="Пока нечего анализировать" text="Обзор появится после запуска дневника." />;
}
