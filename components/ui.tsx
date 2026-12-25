import Link from "next/link";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-3xl border border-line bg-surface p-6 ${className}`}>{children}</div>;
}
export function SectionHeading({ title, text }: { title: string; text?: string }) {
  return <div className="mb-4"><h2 className="font-display text-2xl">{title}</h2>{text && <p className="mt-1 text-muted">{text}</p>}</div>;
}
type Btn = { href?: string; onClick?: () => void; children: ReactNode };
const base = "inline-flex min-h-12 items-center justify-center rounded-2xl px-5 font-medium transition active:scale-95 ";
function Action({ href, onClick, children, className }: Btn & { className: string }) {
  return href ? <Link href={href} className={className}>{children}</Link> : <button type="button" onClick={onClick} className={className}>{children}</button>;
}
export function PrimaryButton(p: Btn) { return <Action {...p} className={base + "bg-dark text-surface hover:bg-ink"} />; }
export function SecondaryButton(p: Btn) { return <Action {...p} className={base + "border border-line bg-surface hover:border-primary"} />; }
export function EmptyState({ icon: Icon, title, text, children }: { icon: LucideIcon; title: string; text: string; children?: ReactNode }) {
  return (
    <Card className="flex flex-col items-center py-14 text-center">
      <span className="rounded-full bg-bg p-5 text-dark"><Icon aria-hidden size={32} strokeWidth={1.5} /></span>
      <h2 className="mt-5 font-display text-2xl">{title}</h2>
      <p className="mt-2 max-w-md text-muted">{text}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">{children}</div>
    </Card>
  );
}
export function ProgressIndicator({ value, max, label }: { value: number; max: number; label: string }) {
  return (
    <div>
      <p className="mb-2 text-sm text-muted">{label}</p>
      <progress aria-label={label} value={value} max={max} className="h-2 w-full overflow-hidden rounded-full [&::-webkit-progress-bar]:bg-line [&::-webkit-progress-value]:bg-primary [&::-moz-progress-bar]:bg-primary" />
    </div>
  );
}
