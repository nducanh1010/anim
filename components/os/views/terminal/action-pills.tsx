'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { PRESET_PROMPTS } from '@/lib/terminal/assistant-engine';

interface ActionPillsProps {
  onSelect: (intent: string) => void;
  onRunPrompt?: (promptText: string) => void;
  disabled?: boolean;
}

export function ActionPills({ onSelect, onRunPrompt, disabled }: ActionPillsProps) {
  const pills = [
    {
      id: 'spec',
      label: 'Instant Project Blueprint',
      sub: 'One prompt: AI analysis, tech stack & quote',
    },
    {
      id: 'services',
      label: 'Explore Services',
      sub: 'Frontend, QA Automation & API',
    },
    {
      id: 'works',
      label: 'Selected Works',
      sub: 'Verified client case studies & metrics',
    },
    {
      id: 'contact',
      label: 'Direct Contact',
      sub: 'Email, Telegram & GitHub',
    },
  ];

  return (
    <div className="space-y-3.5 my-3 max-w-2xl">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {pills.map((pill, idx) => (
          <motion.button
            key={pill.id}
            type="button"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.15, delay: idx * 0.04 }}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              if (!disabled) onSelect(pill.id);
            }}
            disabled={disabled}
            className="group flex flex-col items-start p-3.5 rounded-xl bg-surface-1/80 hover:bg-surface-1 dark:bg-white/[0.04] dark:hover:bg-white/[0.08] active:scale-[0.99] border border-rule/70 hover:border-accent/60 dark:border-white/10 dark:hover:border-white/20 transition-all text-left outline-none cursor-pointer shadow-xs"
          >
            <div className="flex items-center justify-between w-full">
              <span className="text-xs font-semibold text-ink-strong dark:text-white group-hover:text-accent dark:group-hover:text-accent transition-colors font-sans">
                {pill.label}
              </span>
              <span className="text-xs text-ink-faint dark:text-neutral-500 font-mono group-hover:text-accent dark:group-hover:text-white group-hover:translate-x-0.5 transition-all">
                →
              </span>
            </div>
            <span className="text-[11px] text-ink-mute dark:text-neutral-400 font-sans mt-1">
              {pill.sub}
            </span>
          </motion.button>
        ))}
      </div>

      {/* Preset 1-Click Prompt Chips */}
      {onRunPrompt && (
        <div className="pt-1 space-y-1.5">
          <div className="text-[10px] font-mono uppercase tracking-wider text-ink-faint dark:text-neutral-500 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" />
            Quick 1-Click AI Spec Prompts:
          </div>
          <div className="flex flex-wrap gap-2">
            {PRESET_PROMPTS.map((item, idx) => (
              <motion.button
                key={idx}
                type="button"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.12, delay: 0.15 + idx * 0.04 }}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  if (!disabled) onRunPrompt(item.prompt);
                }}
                disabled={disabled}
                className="text-left px-3 py-1.5 rounded-lg bg-surface-0 hover:bg-surface-1 dark:bg-white/5 dark:hover:bg-white/10 border border-rule/60 hover:border-accent/50 dark:border-white/10 dark:hover:border-white/20 text-ink/90 dark:text-neutral-200 text-xs font-sans transition-all cursor-pointer flex items-center gap-1.5 shadow-xs group"
              >
                <span className="text-[10px] font-mono text-ink-mute dark:text-neutral-400 group-hover:text-accent">
                  ⚡
                </span>
                <span className="font-medium">{item.label}</span>
              </motion.button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
