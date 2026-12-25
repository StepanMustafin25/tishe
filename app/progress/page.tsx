import { PageContainer } from "@/components/PageContainer";
import { Header } from "@/components/Header";
import { MoreLinks } from "@/components/MoreLinks";
import { ProgressView } from "@/components/progress/ProgressView";
export const metadata = { title: "Прогресс" };
export default function Page() {
  return <PageContainer><Header title="Твой путь" subtitle="Ты не начинаешь заново. Ты продолжаешь свой путь." /><ProgressView /><MoreLinks /></PageContainer>;
}
