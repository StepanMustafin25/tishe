"use client";
import { motion, MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

export function PageContainer({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div initial={{ y: 8 }} animate={{ y: 0 }} className="mx-auto max-w-4xl space-y-8 px-5 py-8 md:px-10 md:py-12">
        {children}
      </motion.div>
    </MotionConfig>
  );
}
