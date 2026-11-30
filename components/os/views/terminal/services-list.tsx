'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SERVICES } from '@/lib/terminal/assistant-engine';

interface ServicesListProps {
  onStartBrief: () => void;
}

export function ServicesList({ onStartBrief }: ServicesListProps) {
  return (
    <div className="space-y-3 my-3 max-w-2xl">
      {SERVICES.map((svc, idx) => (
        <motion.div
          key={svc.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15, delay: idx * 0.05 }}
          className="p-4 rounded-xl bg-surface-1/90 dark:bg-white/[0.04] border border-rule/80 dark:border-white/10 hover:border-rule dark:hover:border-white/20 transition-colors shadow-xs"
        >
          <div className="flex items-center justify-between mb-1.5">
            <h4 className="text-xs font-semibold text-ink-strong dark:text-white font-sans">
              {svc.name}
            </h4>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-surface-0 dark:bg-white/10 text-ink-mute dark:text-neutral-300 border border-rule/60 dark:border-white/10">
              {svc.badge}
            </span>
          </div>
          <p className="text-xs text-ink/90 dark:text-neutral-300 leading-relaxed mb-3 font-sans">
            {svc.desc}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {svc.skills.map((skill) => (
              <span
                key={skill}
                className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-surface-0 dark:bg-white/5 text-ink-mute dark:text-neutral-300 border border-rule/50 dark:border-white/10"
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>
      ))}

      <div className="pt-2 flex items-center justify-between">
        <span className="text-[11px] text-ink-mute dark:text-neutral-400 font-sans">
          Which capability matches your project goals?
        </span>
        <button
          onClick={onStartBrief}
          className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-ink-strong text-surface-0 dark:bg-white dark:text-black hover:opacity-90 active:scale-95 transition-all cursor-pointer font-sans shadow-xs"
        >
          Start Project Brief →
        </button>
      </div>
    </div>
  );
}
