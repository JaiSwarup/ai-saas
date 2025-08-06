"use client";

import { motion } from "motion/react";
import {
  DashboardHeader,
  StatsCards,
  MarketingAssistant,
} from "@/components/dashboard";
import { Sparkle } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="sm:pl-20 md:pl-24 lg:pl-28 sm:pr-6 md:pr-10 lg:pr-14 sm:pt-6 md:pt-8 sm:pb-10 sm:space-y-8 lg:space-y-12 pt-4 pr-4 pb-6 pl-14 space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <DashboardHeader />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="space-y-4"
      >
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl leading-tight max-w-3xl tracking-tight font-light">
          Master Your <span className="font-mono">Brand Intelligence</span>
        </h1>
        <p className="flex items-center gap-2 text-muted-foreground text-lg mt-3 font-light">
          <Sparkle className="h-6 w-6" />
          AI-powered advertising optimization & campaign insights
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="relative"
      >
        {/* Floating Element */}
        <div className="hidden xl:block absolute -right-16 -top-20">
          <motion.div
            className="relative"
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.05, 0.1, 0.05],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="w-28 h-28 bg-gray-600 rounded-full" />
          </motion.div>
        </div>

        <StatsCards />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="max-w-4xl mx-auto"
      >
        <MarketingAssistant />
      </motion.div>
    </div>
  );
}
