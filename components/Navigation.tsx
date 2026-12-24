"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, mobileNav, settings } from "@/lib/nav";

function Item({ href, label, icon: Icon, mobile }: (typeof nav)[number] & { mobile?: boolean }) {
  const active = usePathname() === href;
  return (
    <Link href={href} aria-current={active ? "page" : undefined}
      className={`flex items-center rounded-2xl transition hover:bg-bg active:scale-95 ${mobile ? "min-h-14 flex-1 flex-col justify-center gap-1 text-[11px]" : "gap-3 px-4 py-3"} ${active ? "bg-line font-semibold text-ink" : "text-muted"}`}>
      <Icon aria-hidden size={20} strokeWidth={1.7} />{label}
    </Link>
  );
}
export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 hidden w-60 flex-col overflow-y-auto border-r border-line bg-surface p-4 md:flex">
      <Link href="/" className="px-4 py-3 font-display text-3xl">тише.</Link>
      <nav aria-label="Основная" className="mt-4 space-y-1">{nav.map((i) => <Item key={i.href} {...i} />)}</nav>
      <div className="mt-auto pt-6">
        <p className="mb-3 rounded-2xl bg-bg p-4 text-sm text-muted">Заметить — уже маленький шаг.</p>
        <Item {...settings} />
      </div>
    </aside>
  );
}
export function MobileNavigation() {
  return (
    <nav aria-label="Мобильная" className="fixed inset-x-0 bottom-0 z-10 flex border-t border-line bg-surface px-2 pt-1 pb-[max(.25rem,env(safe-area-inset-bottom))] md:hidden">
      {mobileNav.map((i) => <Item key={i.href} {...i} mobile />)}
    </nav>
  );
}
