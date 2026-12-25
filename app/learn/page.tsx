import { PageContainer } from "@/components/PageContainer";
import { Header } from "@/components/Header";
import { MoreLinks } from "@/components/MoreLinks";
import { LessonList } from "@/components/learn/LessonList";
export const metadata = { title: "Образование" };
export default function Page() {
  return <PageContainer><Header title="Давай разберёмся" subtitle="Знание помогает лучше понимать себя." /><LessonList /><MoreLinks /></PageContainer>;
}
