"use client";
import { useRef } from "react";
import { animate, motion, useMotionValue } from "framer-motion";

function Bead({ n, color }: { n: number; color: string }) {
  const track = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const move = (d: number) => animate(x, Math.min(Math.max(x.get() + d, 0), (track.current?.clientWidth ?? 56) - 56));
  return (
    <div ref={track} className="relative h-16 border-line before:absolute before:inset-x-0 before:top-8 before:h-px before:bg-primary">
      <motion.button type="button" aria-label={`Бусина ${n}: перетащи или используй стрелки`} drag="x" dragConstraints={track} dragElastic={0.1}
        style={{ x, background: color }} whileTap={{ scale: 1.25, boxShadow: "0 0 0 10px #A8B49A55" }} onDragStart={() => navigator.vibrate?.(10)}
        onKeyDown={(e) => { if (e.key === "ArrowRight") move(40); if (e.key === "ArrowLeft") move(-40); }}
        className="absolute left-0 top-1 size-14 cursor-grab touch-none rounded-full" />
    </div>
  );
}
export function Beads() {
  return (
    <div className="space-y-2">
      <p className="text-center text-muted">Передвигай бусины в любом ритме.</p>
      {["#829B88", "#A8B49A", "#647D6B", "#C5BFA8", "#9AADA5"].map((c, i) => <Bead key={c} n={i + 1} color={c} />)}
    </div>
  );
}
