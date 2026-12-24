import { BookOpen } from "lucide-react";
import { SectionPage } from "@/components/SectionPage";
export const metadata = { title: "Образование" };
export default function Page() {
  return <SectionPage title="Образование" subtitle="Бережно о BFRB и самопомощи." icon={BookOpen} empty="Материалы готовятся" text="Здесь будут статьи с указанием научных источников." />;
}
