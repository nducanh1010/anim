'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ProjectBlueprint } from '@/lib/terminal/assistant-engine';

interface BlueprintCardProps {
  blueprint: ProjectBlueprint;
}

export function BlueprintCard({ blueprint }: BlueprintCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="my-3 max-w-2xl rounded-2xl bg-surface-1/90 dark:bg-white/[0.04] border border-rule/80 dark:border-white/10 p-5 space-y-4.5 font-sans shadow-xs text-ink dark:text-neutral-200"
    >
      {/* Header / Document Print Tag */}
      <div className="flex items-center justify-between border-b border-rule/60 dark:border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[10px] font-mono tracking-widest uppercase text-ink-mute dark:text-neutral-400">
            Executive Project Blueprint
          </span>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-surface-0 dark:bg-white/10 border border-rule/60 dark:border-white/10 text-ink-strong dark:text-white">
          {blueprint.badge}
        </span>
      </div>

      {/* Main Title & Category */}
      <div>
        <h3 className="text-sm sm:text-base font-semibold text-ink-strong dark:text-white tracking-tight">
          {blueprint.title}
        </h3>
        <p className="text-[11px] font-mono text-accent dark:text-accent mt-0.5">
          {blueprint.category}
        </p>
        <p className="text-xs text-ink/90 dark:text-neutral-300 leading-relaxed mt-2 italic bg-surface-0/60 dark:bg-white/[0.02] p-2.5 rounded-lg border border-rule/40 dark:border-white/5">
          &ldquo;{blueprint.summary}&rdquo;
        </p>
      </div>

      {/* 3 Configured Studio Skills Matrix */}
      <div className="space-y-2">
        <div className="text-[11px] font-mono uppercase tracking-wider text-ink-faint dark:text-neutral-500">
          Applied Studio Disciplines
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {/* Frontend */}
          <div className="p-3 rounded-xl bg-surface-0/80 dark:bg-white/[0.03] border border-rule/50 dark:border-white/5 space-y-1.5">
            <div className="text-[11px] font-semibold text-ink-strong dark:text-white font-sans flex items-center gap-1.5">
              <span>🎨</span> {blueprint.skills.frontend.title}
            </div>
            <p className="text-[10.5px] text-ink-mute dark:text-neutral-400 leading-snug">
              {blueprint.skills.frontend.details}
            </p>
            <div className="flex flex-wrap gap-1 pt-1">
              {blueprint.skills.frontend.stack.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-surface-1 dark:bg-white/10 text-ink-strong dark:text-white"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* QA Automation */}
          <div className="p-3 rounded-xl bg-surface-0/80 dark:bg-white/[0.03] border border-rule/50 dark:border-white/5 space-y-1.5">
            <div className="text-[11px] font-semibold text-ink-strong dark:text-white font-sans flex items-center gap-1.5">
              <span>🧪</span> {blueprint.skills.qa.title}
            </div>
            <p className="text-[10.5px] text-ink-mute dark:text-neutral-400 leading-snug">
              {blueprint.skills.qa.details}
            </p>
            <div className="flex flex-wrap gap-1 pt-1">
              {blueprint.skills.qa.stack.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-surface-1 dark:bg-white/10 text-ink-strong dark:text-white"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Integration */}
          <div className="p-3 rounded-xl bg-surface-0/80 dark:bg-white/[0.03] border border-rule/50 dark:border-white/5 space-y-1.5">
            <div className="text-[11px] font-semibold text-ink-strong dark:text-white font-sans flex items-center gap-1.5">
              <span>🔌</span> {blueprint.skills.integration.title}
            </div>
            <p className="text-[10.5px] text-ink-mute dark:text-neutral-400 leading-snug">
              {blueprint.skills.integration.details}
            </p>
            <div className="flex flex-wrap gap-1 pt-1">
              {blueprint.skills.integration.stack.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-surface-1 dark:bg-white/10 text-ink-strong dark:text-white"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Milestone Phases */}
      <div className="space-y-1.5 pt-1">
        <div className="text-[11px] font-mono uppercase tracking-wider text-ink-faint dark:text-neutral-500">
          Delivery Roadmap
        </div>
        <div className="space-y-1.5">
          {blueprint.milestones.map((m, idx) => (
            <div
              key={idx}
              className="flex items-start justify-between p-2 rounded-lg bg-surface-0/50 dark:bg-white/[0.02] border border-rule/40 dark:border-white/5 text-xs"
            >
              <div className="min-w-0 pr-2">
                <span className="font-semibold text-ink-strong dark:text-white block font-sans">
                  {m.phase}
                </span>
                <span className="text-[11px] text-ink-mute dark:text-neutral-400 block font-sans">
                  {m.deliverable}
                </span>
              </div>
              <span className="text-[10px] font-mono text-ink-mute dark:text-neutral-400 whitespace-nowrap shrink-0 mt-0.5">
                {m.duration}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Estimates Footer */}
      <div className="pt-2 border-t border-rule/60 dark:border-white/10 grid grid-cols-3 gap-2 text-center">
        <div className="p-2 rounded-lg bg-surface-0 dark:bg-white/[0.03]">
          <span className="text-[10px] font-mono text-ink-faint dark:text-neutral-500 uppercase block">Timeline</span>
          <span className="text-xs font-semibold text-ink-strong dark:text-white font-mono mt-0.5 block">
            {blueprint.estimate.timeline}
          </span>
        </div>
        <div className="p-2 rounded-lg bg-surface-0 dark:bg-white/[0.03]">
          <span className="text-[10px] font-mono text-ink-faint dark:text-neutral-500 uppercase block">Est. Effort</span>
          <span className="text-xs font-semibold text-ink-strong dark:text-white font-mono mt-0.5 block">
            {blueprint.estimate.effort}
          </span>
        </div>
        <div className="p-2 rounded-lg bg-surface-0 dark:bg-white/[0.03]">
          <span className="text-[10px] font-mono text-ink-faint dark:text-neutral-500 uppercase block">Target Budget</span>
          <span className="text-xs font-semibold text-accent dark:text-accent font-mono mt-0.5 block">
            {blueprint.estimate.budgetBracket}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
