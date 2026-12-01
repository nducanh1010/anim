'use client';

import React from 'react';
import { motion } from 'framer-motion';

export function ContactCard() {
  const contacts = [
    {
      label: 'Email',
      value: 'ngn.ducanhwork@gmail.com',
      href: 'mailto:ngn.ducanhwork@gmail.com',
      sub: 'Replies within a few hours',
    },
    {
      label: 'Telegram',
      value: '@ducanhnh',
      href: 'https://t.me/ducanhnh',
      sub: 'Direct messaging',
    },
    {
      label: 'GitHub',
      value: 'github.com/nducanh1010',
      href: 'https://github.com/nducanh1010',
      sub: 'Open-source & repositories',
    },
    {
      label: 'Zalo / Tel',
      value: '+84 901 846 996',
      href: 'https://zalo.me/0901846996',
      sub: 'Phone and messaging',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-3 max-w-2xl">
      {contacts.map((item, idx) => (
        <motion.a
          key={item.label}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15, delay: idx * 0.04 }}
          className="group flex flex-col p-3.5 rounded-xl bg-surface-1/80 hover:bg-surface-1 dark:bg-white/[0.04] dark:hover:bg-white/[0.08] active:scale-[0.99] border border-rule/70 hover:border-accent/60 dark:border-white/10 dark:hover:border-white/20 transition-all text-left outline-none cursor-pointer shadow-xs"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono text-ink-mute dark:text-neutral-400 group-hover:text-accent transition-colors uppercase tracking-wider">
              {item.label}
            </span>
            <span className="text-xs text-ink-faint dark:text-neutral-500 font-mono group-hover:text-ink-strong dark:group-hover:text-white transition-colors">
              ↗
            </span>
          </div>
          <div className="text-xs font-medium text-ink-strong dark:text-white font-mono mt-1">
            {item.value}
          </div>
          <div className="text-[11px] text-ink-mute dark:text-neutral-400 font-sans mt-0.5">
            {item.sub}
          </div>
        </motion.a>
      ))}
    </div>
  );
}
