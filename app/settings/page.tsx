import { PageContainer } from "@/components/PageContainer";
import { Header } from "@/components/Header";
import { MoreLinks } from "@/components/MoreLinks";
import { SettingsView } from "@/components/settings/SettingsView";
export const metadata = { title: "Настройки" };
export default function Page() {
  return <PageContainer><Header title="Настройки" subtitle="Твоё пространство, на твоих условиях." /><SettingsView /><MoreLinks /></PageContainer>;
}
