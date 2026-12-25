"use client";
import { AnimatePresence, motion } from "framer-motion";

export function Plant({ stage }: { stage: number }) {
  const top = [178, 145, 118, 85, 55][stage];
  const leaves = [[165, -1], [140, 1], [115, -1], [95, 1], [75, -1]].slice(0, [0, 1, 2, 4, 5][stage]);
  return (
    <svg viewBox="0 0 200 240" aria-hidden className="mx-auto h-64">
      <circle cx="100" cy="112" r="96" fill="#F7F6F1" />
      <AnimatePresence>
        {stage > 0 && <motion.path key={"s" + stage} d={`M100 185Q92 ${(185 + top) / 2} 100 ${top}`} fill="none" stroke="#647D6B" strokeWidth="5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }} />}
        {leaves.map(([y, side]) => <motion.path key={y} d={`M${99} ${y}q${side * 12} -32 ${side * 46} -24q${side * -8} 32 ${side * -46} 24`} fill={side > 0 ? "#829B88" : "#A8B49A"} style={{ originX: side > 0 ? 0 : 1, originY: 1 }} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} transition={{ duration: 0.8 }} />)}
        {stage === 4 && <motion.g key="flower" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx="100" cy="40" rx="8" ry="15" fill="#fff" stroke="#A8B49A" transform={`rotate(${r} 100 53)`} />)}<circle cx="100" cy="53" r="8" fill="#D9C98F" /></motion.g>}
      </AnimatePresence>
      {stage === 0 && <ellipse cx="100" cy="180" rx="11" ry="8" fill="#8C7A62" />}
      <path d="M52 185H148L136 232H64Z" fill="#C5BFA8" /><rect x="46" y="180" width="108" height="12" rx="6" fill="#B3AB91" />
    </svg>
  );
}
