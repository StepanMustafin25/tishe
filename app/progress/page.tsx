import { Sprout } from "lucide-react";
import { SectionPage } from "@/components/SectionPage";
import { Card, ProgressIndicator } from "@/components/ui";
export const metadata = { title: "Прогресс" };
export default function Page() {
  return (
    <SectionPage title="Прогресс" subtitle="Без серий, штрафов и чувства вины." icon={Sprout} empty="Всё начинается с малого" text="Когда заработает дневник, здесь будут видны твои маленькие шаги.">
      <Card><ProgressIndicator value={0} max={7} label="Наблюдений пока нет" /></Card>
    </SectionPage>
  );
}
