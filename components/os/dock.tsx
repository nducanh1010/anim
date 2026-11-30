'use client';

import React from 'react';
import Image from 'next/image';
import { useWindowManager } from '@/lib/os/window-context';
import { WindowId } from '@/lib/os/types';

interface DockItemProps {
  id?: WindowId;
  label: string;
  iconPath: string;
  isOpen?: boolean;
  hasIndicator?: boolean;
  onClick?: () => void;
  href?: string;
}

function DockItem({
  label,
  iconPath,
  isOpen = false,
  hasIndicator = true,
  onClick,
  href,
}: DockItemProps) {
  const iconElement = (
    <Image
      src={iconPath}
      alt={label}
      width={40}
      height={40}
      className="w-full h-full object-contain drop-shadow-md select-none pointer-events-none"
    />
  );

  return (
    <div className="relative flex flex-col items-center group">
      {/* 
        Impeccable Tooltip — Origin-aware, frosted material, WCAG AAA contrast in both Light & Dark themes.
        Visible on desktop hover; hidden on mobile touch devices.
      */}
      <div className="hidden sm:block absolute -top-10 px-2 py-0.5 rounded-md text-[11px] font-sans font-medium tracking-tight bg-surface-0/95 dark:bg-surface-1/95 text-ink-strong dark:text-white border border-rule/60 dark:border-white/15 backdrop-blur-md shadow-[0_4px_16px_rgba(0,0,0,0.2)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.5)] pointer-events-none opacity-0 translate-y-1 scale-95 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 transition-all duration-150 ease-out whitespace-nowrap z-50">
        {label}
        {/* Tooltip bottom pointer arrow */}
        <div className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-1.5 h-1.5 rotate-45 bg-surface-0/95 dark:bg-surface-1/95 border-r border-b border-rule/60 dark:border-white/15" />
      </div>

      {/* Dock Icon Button or External Link */}
      {href ? (
        <a
          href={href}
          {...(href.startsWith('mailto:')
            ? {}
            : { target: '_blank', rel: 'noopener noreferrer' })}
          className="relative w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center p-0.5 rounded-xl transition-transform duration-100 ease-out hover:scale-105 active:scale-90 outline-none"
          aria-label={label}
        >
          {iconElement}
        </a>
      ) : (
        <button
          onClick={onClick}
          className="relative w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center p-0.5 rounded-xl transition-transform duration-100 ease-out hover:scale-105 active:scale-90 outline-none cursor-pointer"
          aria-label={`Open ${label}`}
        >
          {iconElement}
        </button>
      )}

      {/* Apple Running indicator dot */}
      {hasIndicator ? (
        <span
          className={`w-1 h-1 rounded-full transition-opacity duration-150 mt-0.5 ${
            isOpen ? 'bg-ink-strong dark:bg-white opacity-90' : 'opacity-0'
          }`}
        />
      ) : (
        <span className="w-1 h-1 mt-0.5 opacity-0" />
      )}
    </div>
  );
}

export function Dock() {
  const { toggleWindow, windows } = useWindowManager();

  const isWorksOpen = windows.works?.isOpen && !windows.works?.isMinimized;
  const isAboutOpen = windows.about?.isOpen && !windows.about?.isMinimized;
  const isJournalOpen = windows.journal?.isOpen && !windows.journal?.isMinimized;
  const isMailOpen = windows.mail?.isOpen && !windows.mail?.isMinimized;
  const isTerminalOpen = windows.terminal?.isOpen && !windows.terminal?.isMinimized;
  const isGraveyardOpen = windows.graveyard?.isOpen && !windows.graveyard?.isMinimized;

  return (
    <footer
      className="fixed right-2.5 sm:right-auto sm:left-1/2 top-1/2 -translate-y-1/2 sm:top-auto sm:bottom-3 sm:-translate-x-1/2 sm:translate-y-0 z-50 flex flex-col sm:flex-row items-center sm:items-end gap-1.5 p-1.5 sm:px-3 sm:py-1.5 rounded-2xl bg-surface-0/80 dark:bg-surface-0/80 backdrop-blur-2xl border border-rule/50 dark:border-white/10 shadow-[0_20px_48px_-8px_rgba(0,0,0,0.35)] dark:shadow-[0_24px_56px_-8px_rgba(0,0,0,0.65)] select-none"
    >
      {/* Works — Projects */}
      <DockItem
        id="works"
        label="Works"
        iconPath="/images/Gallery.avif"
        isOpen={isWorksOpen}
        hasIndicator={true}
        onClick={() => toggleWindow('works')}
      />

      {/* About — Profile */}
      <DockItem
        id="about"
        label="About me"
        iconPath="/images/Note.avif"
        isOpen={isAboutOpen}
        hasIndicator={true}
        onClick={() => toggleWindow('about')}
      />

      {/* Journal — Notes & Writing */}
      <DockItem
        id="journal"
        label="Journal"
        iconPath="/icons/dock/pages.svg"
        isOpen={isJournalOpen}
        hasIndicator={true}
        onClick={() => toggleWindow('journal')}
      />

      {/* Mail — AI Send Window */}
      <DockItem
        id="mail"
        label="Mail"
        iconPath="/images/Mail.avif"
        isOpen={isMailOpen}
        hasIndicator={true}
        onClick={() => toggleWindow('mail')}
      />

      {/* Telegram — Chat contact */}
      <DockItem
        label="Telegram"
        iconPath="/icons/dock/telegram.svg"
        isOpen={false}
        hasIndicator={false}
        href="https://t.me/ducanh"
      />

      {/* Terminal — zsh */}
      <DockItem
        id="terminal"
        label="Terminal.app"
        iconPath="/images/terminal.png"
        isOpen={isTerminalOpen}
        hasIndicator={true}
        onClick={() => toggleWindow('terminal')}
      />

      <div className="w-5 h-px sm:w-px sm:h-5 bg-rule/50 dark:bg-white/10 my-0.5 sm:my-0 sm:mx-0.5 self-center" />

      {/* Bin of ideas (The Graveyard) */}
      <DockItem
        id="graveyard"
        label="Bin of ideas"
        iconPath="/images/Bin.avif"
        isOpen={isGraveyardOpen}
        hasIndicator={true}
        onClick={() => toggleWindow('graveyard')}
      />
    </footer>
  );
}
