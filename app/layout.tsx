import "./globals.css";
import { RegisterSW } from "@/components/RegisterSW";
import { SettingsEffects } from "@/components/settings/SettingsProvider";
import type { ReactNode } from "react";
import { Sidebar, MobileNavigation } from "@/components/Navigation";

export const metadata = { title: { default: "тише.", template: "%s — тише." }, description: "Пространство поддержки без осуждения", appleWebApp: { capable: true, title: "тише." }, icons: { icon: "/icons/192.png", apple: "/icons/apple.png" } };
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: `try{var s=JSON.parse(localStorage.getItem("tishe:settings"))||{};var d=document.documentElement.dataset;d.theme=s.theme==="dark"?"dark":"light";d.motion=s.animations===false?"off":"on"}catch(e){}` }} /></head><body>
      <SettingsEffects />
      <RegisterSW />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-30 focus:rounded-2xl focus:bg-surface focus:p-3">К содержимому</a>
      <Sidebar />
      <main id="main" className="pb-24 pt-[env(safe-area-inset-top)] md:pb-0 max-md:pb-[calc(6rem+env(safe-area-inset-bottom))] md:pl-60">{children}</main>
      <MobileNavigation />
    </body></html>
  );
}
