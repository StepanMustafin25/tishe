import { extraNav } from "@/lib/nav";
import { SecondaryButton } from "./ui";

export function MoreLinks() {
  return <nav aria-label="Другие разделы" className="flex flex-wrap gap-3 md:hidden">{extraNav.map((i) => <SecondaryButton key={i.href} href={i.href}>{i.label}</SecondaryButton>)}</nav>;
}
