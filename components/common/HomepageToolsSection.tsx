'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { ArrowRight, Wrench } from 'lucide-react';
import { STANDALONE_TOOLS } from '@/registry/tools';

interface HomepageToolsSectionProps {
  onSelectArHub?: () => void;
}

export const HomepageToolsSection: React.FC<HomepageToolsSectionProps> = ({ onSelectArHub }) => {
  const router = useRouter();

  if (STANDALONE_TOOLS.length === 0) return null;

  return (
    <motion.section
      id="nastroje"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.35 }}
      className="mt-8 w-full max-w-5xl mx-auto"
    >
      {/* Centrovaný oddělovač sekce */}
      <div className="flex items-center gap-4 mb-4">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-300/80 to-slate-300/80" />
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 border border-slate-200/80 shadow-2xs text-[11px] font-black uppercase tracking-[0.2em] text-slate-500">
          <Wrench className="w-3.5 h-3.5 text-indigo-500" />
          <span>Nástroje &amp; Laboratoře</span>
        </span>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent via-slate-300/80 to-slate-300/80" />
      </div>

      {/* Skleněný Tool Dock */}
      <div className="bg-white/75 backdrop-blur-md rounded-[2rem] border-2 border-white shadow-xl shadow-slate-200/50 p-3 sm:p-4">
        <div
          className={`grid gap-3 ${
            STANDALONE_TOOLS.length === 1
              ? 'grid-cols-1 max-w-md mx-auto'
              : STANDALONE_TOOLS.length === 2
                ? 'grid-cols-1 sm:grid-cols-2'
                : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {STANDALONE_TOOLS.map((tool) => {
            const ToolIcon = tool.icon;
            const handleToolClick = () => {
              if (tool.id === 'ar-lab' && onSelectArHub) {
                onSelectArHub();
              } else {
                router.push(tool.route);
              }
            };

            return (
              <button
                key={tool.id}
                id={`tool-${tool.id}`}
                type="button"
                onClick={handleToolClick}
                className="group w-full flex items-center justify-between gap-4 p-3.5 sm:p-4 rounded-2xl bg-slate-50/80 hover:bg-white border border-slate-200/70 hover:border-slate-300 hover:shadow-md transition-all text-left cursor-pointer"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${tool.gradient} text-white flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 group-hover:-rotate-3 transition-transform`}
                  >
                    <ToolIcon className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm sm:text-base font-black text-slate-900 tracking-tight leading-snug truncate">
                      {tool.title}
                    </div>
                    <div className="text-xs font-medium text-slate-500 truncate mt-0.5">
                      {tool.shortSubtitle}
                    </div>
                  </div>
                </div>

                <div className="w-9 h-9 rounded-xl bg-white border border-slate-200/80 group-hover:bg-slate-900 group-hover:border-slate-900 text-slate-400 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
};
