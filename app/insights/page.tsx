import { PageContainer } from "@/components/PageContainer";
import { MoreLinks } from "@/components/MoreLinks";
import { Insights } from "@/components/insights/Insights";
export const metadata = { title: "Аналитика" };
export default function Page() { return <PageContainer><Insights /><MoreLinks /></PageContainer>; }
