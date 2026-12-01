'use client';

import React from 'react';
import { useWindowManager } from '@/lib/os/window-context';

interface TerminalHeaderProps {
  onReset: () => void;
}

export function TerminalHeader({ onReset }: TerminalHeaderProps) {
  const { closeWindow } = useWindowManager();

  return (
    <div className="flex items-center justify-between pb-3 mb-2 border-b border-rule/60 dark:border-white/10 select-none">
      <div className="flex items-center gap-2.5">
        <div className="w-6 h-6 rounded-lg bg-surface-1 dark:bg-white/10 border border-rule/80 dark:border-white/10 flex items-center justify-center font-mono text-[11px] font-semibold text-ink-strong dark:text-white shadow-xs">
          A
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-ink-strong dark:text-white tracking-tight font-sans">
            Anh&apos;s Assistant
          </span>
          <span className="flex items-center gap-1 text-[11px] text-ink-mute dark:text-neutral-400 font-sans">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
            Online
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        <button
          onClick={onReset}
          className="text-xs font-sans text-ink-mute dark:text-neutral-400 hover:text-ink-strong dark:hover:text-white transition-colors cursor-pointer px-2 py-1 rounded-md hover:bg-surface-1 dark:hover:bg-white/5"
          title="Reset conversation"
        >
          New chat
        </button>
        <button
          onClick={() => closeWindow('terminal')}
          className="text-xs font-sans px-2.5 py-1 rounded-lg bg-surface-1 dark:bg-white/10 hover:bg-surface-2 dark:hover:bg-white/15 text-ink dark:text-neutral-200 border border-rule/60 dark:border-white/10 transition-colors cursor-pointer"
          title="Return to Desktop OS"
        >
          Esc to Desktop
        </button>
      </div>
    </div>
  );
}
