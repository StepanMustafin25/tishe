import { PageContainer } from "@/components/PageContainer";
import { MoreLinks } from "@/components/MoreLinks";
import { Toolkit } from "@/components/toolkit/Toolkit";
export const metadata = { title: "Инструменты" };
export default function Page() { return <PageContainer><Toolkit /><MoreLinks /></PageContainer>; }
