import "./globals.css";
import type { ReactNode } from "react";
import { Sidebar, MobileNavigation } from "@/components/Navigation";

export const metadata = { title: { default: "тише.", template: "%s — тише." }, description: "Пространство поддержки без осуждения" };
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru"><body>
      <Sidebar />
      <main className="pb-24 pt-[env(safe-area-inset-top)] md:pb-0 md:pl-60">{children}</main>
      <MobileNavigation />
    </body></html>
  );
}
