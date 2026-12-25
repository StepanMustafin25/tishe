import { Heart } from "lucide-react";
import { categories } from "@/lib/toolkit";
import { Card, PrimaryButton } from "../ui";
import type { Tool } from "./tools";

export function ToolCard({ tool, favorite, onFavorite, onRun }: { tool: Tool; favorite: boolean; onFavorite: () => void; onRun: () => void }) {
  const Icon = tool.icon;
  return (
    <Card className="group flex h-full flex-col gap-3 !p-5">
      <div className="grid h-24 place-items-center rounded-2xl bg-gradient-to-br from-line to-secondary text-ink"><Icon aria-hidden size={40} strokeWidth={1} className="transition duration-700 motion-safe:group-hover:scale-125" /></div>
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-display text-xl">{tool.name}</h3>
        <button type="button" aria-pressed={favorite} aria-label={`Избранное: ${tool.name}`} onClick={onFavorite} className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-bg"><Heart aria-hidden size={20} className={favorite ? "fill-primary text-dark" : "text-muted"} /></button>
      </div>
      <p className="text-muted">{tool.desc}</p>
      <p className="mt-auto text-sm text-muted">{categories[tool.cat]} · {tool.time}</p>
      <PrimaryButton onClick={onRun}>Запустить</PrimaryButton>
    </Card>
  );
}
