"use client";

import { motion } from "framer-motion";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

export function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div className="fixed inset-x-0 top-0 z-[70] h-1 bg-transparent">
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-sky-400 via-indigo-500 to-violet-500"
        style={{ scaleX: progress / 100 }}
      />
    </div>
  );
}