import { Shapes } from "lucide-react";
import { SectionPage } from "@/components/SectionPage";
export const metadata = { title: "Инструменты" };
export default function Page() {
  return <SectionPage title="Инструменты" subtitle="То, что может поддержать в моменте." icon={Shapes} empty="Библиотека пока пуста" text="Здесь соберутся способы занять руки и переключить внимание." />;
}
