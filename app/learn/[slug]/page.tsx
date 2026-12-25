import { notFound } from "next/navigation";
import { PageContainer } from "@/components/PageContainer";
import { Lesson } from "@/components/learn/Lesson";
import { lessons } from "@/lib/lessons";
export const generateStaticParams = () => lessons.map(({ slug }) => ({ slug }));
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!lessons.some((l) => l.slug === slug)) notFound();
  return <PageContainer><Lesson key={slug} slug={slug} /></PageContainer>;
}
