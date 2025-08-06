'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Bot, 
  ShieldCheck, 
  MessageCircle, 
  Paperclip, 
  Send,
  TrendingUp,
  Target,
  Zap,
  Users,
  MoreHorizontal
} from 'lucide-react';

const quickActions = [
  { id: 'optimize', icon: TrendingUp, label: 'optimize.campaign()', shortLabel: 'optimize', primary: true },
  { id: 'target', icon: Target, label: 'audience.ai', shortLabel: 'target' },
  { id: 'creative', icon: Zap, label: 'creative.gen', shortLabel: 'creative' },
  { id: 'insights', icon: Users, label: 'insights.pro', shortLabel: 'insights' },
  { id: 'more', icon: MoreHorizontal, label: '', shortLabel: '' },
];

export function FinancialAssistant() {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle query submission
    console.log('Query:', query);
  };

  return (
    <div className="card-container glass-darker border-gray-600/40">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex items-center justify-between text-xs text-emphasis font-light text-gray-400"
      >
        <div className="flex items-center gap-1">
          <Bot className="w-3 h-3 stroke-[1.5]" />
          <span className="hidden sm:inline">Marketing.AI()</span>
          <span className="sm:hidden">AI</span>
        </div>
        <div className="flex items-center gap-1">
          <ShieldCheck className="w-3 h-3 stroke-[1.5]" />
          <span className="hidden sm:inline">privacy.secure</span>
          <span className="sm:hidden">secure</span>
        </div>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        onSubmit={handleSubmit}
        className="flex items-center gap-2 sm:gap-3"
      >
        <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-slate-500 shrink-0 stroke-[1.5]" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder='Ask about your campaigns... "optimize my ad performance"'
          className="flex-1 border-none outline-none placeholder-gray-500 text-sm sm:text-base bg-transparent text-gray-200 font-light"
        />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="button"
          className="hidden sm:flex items-center justify-center w-8 h-8 rounded-xl border transition-all duration-300 border-gray-600/50 text-gray-400 hover:bg-gray-800/50 hover:border-gray-500/70 hover:text-gray-300"
        >
          <Paperclip className="w-4 h-4 stroke-[1.5]" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          type="submit"
          className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center transition-all duration-300 bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-gray-200 border border-gray-600/50 hover:border-gray-500/70"
        >
          <Send className="w-4 h-4 stroke-[1.5]" />
        </motion.button>
      </motion.form>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex flex-wrap gap-2"
      >
        {quickActions.map((action, index) => {
          const Icon = action.icon;
          const isPrimary = action.primary;
          
          return (
            <motion.button
              key={action.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 + index * 0.05 }}
              whileHover={{ scale: isPrimary ? 1.05 : 1.02 }}
              whileTap={{ scale: 0.95 }}
              className={`
                flex items-center gap-1 text-xs sm:text-sm text-emphasis font-light px-2 sm:px-3 py-1 sm:py-1.5 rounded-xl transition-all duration-300
                ${isPrimary 
                  ? 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-gray-200 border border-gray-600/50 hover:border-gray-500/70 shadow-md hover:scale-105' 
                  : 'bg-gray-800/60 border-gray-600/40 hover:bg-gray-700/70 hover:border-gray-500/60 text-gray-400 hover:text-gray-300 border'
                }
              `}
            >
              <Icon className="w-3 h-3 stroke-[1.5]" />
              {action.label && (
                <>
                  <span className="hidden sm:inline">{action.label}</span>
                  <span className="sm:hidden">{action.shortLabel}</span>
                </>
              )}
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  );
}
