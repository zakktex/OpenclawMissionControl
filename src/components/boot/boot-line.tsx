"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BootLineProps {
  label: string;
  pendingText: string;
  completeText: string;
  isComplete: boolean;
  delay: number;
}

export function BootLine({
  label,
  pendingText,
  completeText,
  isComplete,
  delay,
}: BootLineProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.3 }}
      className="flex items-center gap-3 font-mono text-sm"
    >
      <span className="w-24 text-right text-xs uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full transition-all duration-500",
          isComplete
            ? "bg-[var(--accent-green)] shadow-[0_0_8px_var(--accent-green-dim)]"
            : "bg-[var(--accent-cyan)] shadow-[0_0_8px_var(--accent-cyan-dim)] pulse-slow",
        )}
      />
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: delay + 0.1, duration: 0.2 }}
        className={cn(
          "transition-colors duration-500",
          isComplete ? "text-[var(--accent-green)]" : "text-muted-foreground",
        )}
      >
        {isComplete ? completeText : pendingText}
      </motion.span>
    </motion.div>
  );
}
