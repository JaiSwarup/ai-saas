"use client";

import { motion } from "motion/react";
import {
  Eye,
  Target,
  TrendingUp,
  TrendingDown,
  MousePointer,
} from "lucide-react";

const statsData = [
  {
    id: "impressions",
    icon: Eye,
    value: "2.4M",
    label: "Total Impressions",
    trend: "+18.2% ↗",
    trendColor: "text-purple-400",
    trendIcon: TrendingUp,
    bgImage:
      "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/6776fba5-2ede-4e94-b98f-8d32fde75a36_800w.jpg",
    borderColor: "border-gray-600/40",
  },
  {
    id: "ctr",
    icon: MousePointer,
    value: "3.8%",
    label: "Click-Through Rate",
    trend: "-0.3% ↘",
    trendColor: "text-pink-400",
    trendIcon: TrendingDown,
    bgImage:
      "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/ec79d014-d7ca-4526-b496-b6bb9ba0a50c_800w.jpg",
    borderColor: "border-gray-500/50",
  },
  {
    id: "conversions",
    icon: Target,
    value: "847",
    label: "AI-Optimized Conversions",
    trend: "+32.1% ↗↗",
    trendColor: "text-purple-400",
    trendIcon: TrendingUp,
    bgImage:
      "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/381bd046-b81e-4b30-87a3-412386e6824f_800w.jpg",
    borderColor: "border-gray-600/40",
  },
];

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-5">
      {statsData.map((stat, index) => {
        const Icon = stat.icon;
        const TrendIcon = stat.trendIcon;

        return (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{
              y: -4,
              transition: { duration: 0.2 },
            }}
            className={`
              card-container space-y-2 hover:shadow-2xl transition-all duration-300 
              ${stat.id === "growth" ? "sm:col-span-2 lg:col-span-1" : ""}
              glass-darker  
              bg-cover ${stat.borderColor} shadow-xl
            `}
            style={{ backgroundImage: `url(${stat.bgImage})` }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring" }}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-muted flex items-center justify-center border text-foreground"
            >
              <Icon className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.5]" />
            </motion.div>

            <div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="text-2xl sm:text-3xl text-gray-100 font-light"
              >
                {stat.value}
              </motion.p>
              <p className="text-xs sm:text-sm text-gray-400 mt-1">
                {stat.label}
              </p>
            </div>

            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.1 }}
              className={`flex items-center gap-1 text-xs text-emphasis font-light ${stat.trendColor}`}
            >
              <TrendIcon className="w-3 h-3 stroke-[1.5]" />
              <span>{stat.trend}</span>
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}
