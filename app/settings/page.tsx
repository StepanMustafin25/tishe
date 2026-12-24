import { Settings } from "lucide-react";
import { SectionPage } from "@/components/SectionPage";
export const metadata = { title: "Профиль" };
export default function Page() {
  return <SectionPage title="Профиль" subtitle="Твоё пространство и настройки." icon={Settings} empty="Настройки появятся позже" text="Регистрация не нужна. Наблюдения хранятся только в этом браузере." />;
}
