'use client';

import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Target, 
  BarChart3, 
  Zap, 
  Users, 
  Settings 
} from 'lucide-react';

const sidebarItems = [
  { id: 'campaigns', icon: TrendingUp, isActive: true },
  { id: 'targeting', icon: Target, isActive: false },
  { id: 'analytics', icon: BarChart3, isActive: false },
  { id: 'ai-studio', icon: Zap, isActive: false },
  { id: 'audience', icon: Users, isActive: false },
];

interface SidebarProps {
  selectedItem: string;
  onItemSelect: (item: string) => void;
}

export function Sidebar({ selectedItem, onItemSelect }: SidebarProps) {
  return (
    <motion.div
      initial={{ x: -50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ delay: 0.1 }}
      className="absolute inset-y-0 left-0 flex flex-col gap-2 sm:gap-3 py-4 sm:py-6 px-2 sm:px-3 items-center glass-darker border-r border-gray-600/30"
    >
      {sidebarItems.map((item, index) => {
        const Icon = item.icon;
        const isSelected = selectedItem === item.id;
        
        return (
          <motion.button
            key={item.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 + index * 0.05 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onItemSelect(item.id)}
            className={`
              ${isSelected ? 'w-8 h-8 sm:w-10 sm:h-10' : 'w-7 h-7 sm:w-9 sm:h-9'}
              rounded-xl flex items-center justify-center transition-all duration-300
              ${isSelected 
                ? 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-600/50 hover:border-gray-500/70' 
                : 'bg-gray-800/50 border-gray-600/30 hover:bg-gray-700/60 hover:border-gray-500/50 text-gray-400 hover:text-gray-300 border'
              }
            `}
          >
            <Icon className={`${isSelected ? 'w-4 h-4' : 'w-3 h-3 sm:w-4 sm:h-4'} stroke-[1.5]`} />
          </motion.button>
        );
      })}
      
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.1 + sidebarItems.length * 0.05 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-7 h-7 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center transition-all duration-300 mt-auto bg-gray-800/50 border-gray-600/30 hover:bg-gray-700/60 hover:border-gray-500/50 text-gray-400 hover:text-gray-300 border"
      >
        <Settings className="w-3 h-3 sm:w-4 sm:h-4 stroke-[1.5]" />
      </motion.button>
    </motion.div>
  );
}
