"use client";

import { motion } from "motion/react";
import { Zap, ChevronDown, Sparkles } from "lucide-react";

export function DashboardHeader() {
  return (
    <div className="flex items-center justify-between">
      <motion.div
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="flex items-center gap-2 text-xs sm:text-sm font-medium"
      >
        <Zap className="w-3 h-3 sm:w-4 sm:h-4 stroke-[1.5]" />
        <span className="hidden sm:inline">ADmyBRAND</span>
        <span className="sm:hidden">AMB</span>
        <span className="text-muted-foreground font-medium">AI Suite</span>
        <ChevronDown className="w-3 h-3 sm:w-4 sm:h-4 text-accent-foreground stroke-[1.5]" />
      </motion.div>

      <motion.button
        initial={{ x: 20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex gap-1 sm:text-sm sm:py-2 sm:px-4 transition-all duration-300 text-xs font-medium rounded-xl py-1.5 px-3 items-center bg-background text-muted-foreground "
      >
        <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 stroke-[1.5]" />
        <span className="hidden sm:inline">Upgrade</span>
        <span className="sm:hidden">Pro</span>
      </motion.button>
    </div>
  );
}
