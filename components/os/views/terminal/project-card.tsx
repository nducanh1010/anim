'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FEATURED_PROJECTS } from '@/lib/terminal/assistant-engine';

interface ProjectCardsProps {
  onStartBrief: () => void;
}

export function ProjectCards({ onStartBrief }: ProjectCardsProps) {
  return (
    <div className="space-y-3.5 my-3 max-w-2xl">
      {FEATURED_PROJECTS.map((proj, idx) => (
        <motion.div
          key={proj.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15, delay: idx * 0.06 }}
          className="p-4 rounded-xl bg-surface-1/90 dark:bg-white/[0.04] border border-rule/80 dark:border-white/10 hover:border-rule dark:hover:border-white/20 transition-colors space-y-3 shadow-xs"
        >
          <div className="flex items-start justify-between">
            <div>
              <h4 className="text-xs font-semibold text-ink-strong dark:text-white font-sans">
                {proj.title}
              </h4>
              <p className="text-[11px] text-ink-mute dark:text-neutral-400 font-mono mt-0.5">{proj.category}</p>
            </div>
            {proj.link && (
              <a
                href={proj.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] text-accent hover:underline font-mono transition-colors"
              >
                Live Demo ↗
              </a>
            )}
          </div>

          <div className="text-[12px] leading-relaxed space-y-2 font-sans">
            <div>
              <span className="font-mono text-[10px] uppercase text-ink-faint dark:text-neutral-500 tracking-wider block mb-0.5">Problem</span>
              <p className="text-ink/90 dark:text-neutral-300">{proj.problem}</p>
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase text-ink-faint dark:text-neutral-500 tracking-wider block mb-0.5">Solution</span>
              <p className="text-ink/90 dark:text-neutral-300">{proj.solution}</p>
            </div>
            <div>
              <span className="font-mono text-[10px] uppercase text-accent font-semibold tracking-wider block mb-0.5">Outcome</span>
              <p className="text-ink-strong dark:text-white font-medium">{proj.result}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {proj.tech.map((t) => (
              <span
                key={t}
                className="text-[10px] font-mono px-2 py-0.5 rounded bg-surface-0 dark:bg-white/5 text-ink-mute dark:text-neutral-300 border border-rule/50 dark:border-white/5"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      ))}

      <div className="pt-2 flex items-center justify-between">
        <span className="text-[11px] text-ink-mute dark:text-neutral-400 font-sans">
          Have a similar technical challenge?
        </span>
        <button
          onClick={onStartBrief}
          className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-ink-strong text-surface-0 dark:bg-white dark:text-black hover:opacity-90 active:scale-95 transition-all cursor-pointer font-sans shadow-xs"
        >
          Request Project Estimate →
        </button>
      </div>
    </div>
  );
}
