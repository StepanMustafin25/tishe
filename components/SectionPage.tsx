import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { PageContainer } from "./PageContainer";
import { Header } from "./Header";
import { MoreLinks } from "./MoreLinks";
import { EmptyState, SecondaryButton } from "./ui";

type Props = { title: string; subtitle: string; icon: LucideIcon; empty: string; text: string; children?: ReactNode };
export function SectionPage({ title, subtitle, icon, empty, text, children }: Props) {
  return (
    <PageContainer>
      <Header title={title} subtitle={subtitle} />
      <EmptyState icon={icon} title={empty} text={text}><SecondaryButton href="/">На главную</SecondaryButton></EmptyState>
      {children}
      <MoreLinks />
    </PageContainer>
  );
}
