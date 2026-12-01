'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import ReactBitsDock, { DockItemData } from '@/components/Dock';
import { useWindowManager } from '@/lib/os/window-context';
import { WindowId } from '@/lib/os/types';

function DockIconImage({ src, alt }: { src: string; alt: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={68}
      height={68}
      className="w-full h-full object-contain drop-shadow-md select-none pointer-events-none"
    />
  );
}

export function Dock() {
  const { toggleWindow, openWindow, closeWindow, focusWindow, windows } = useWindowManager();
  const [theme, setTheme] = useState<'dark' | 'light'>('light');
  const [isMobile, setIsMobile] = useState(false);

  // Sync Dock theme with root <html> `.dark` class
  useEffect(() => {
    const root = document.documentElement;
    const syncTheme = () => {
      setTheme(root.classList.contains('dark') ? 'dark' : 'light');
    };
    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  // Track mobile viewport to size dock neatly below mobile window bottom margin
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const isWindowOpen = (id: WindowId) =>
    Boolean(windows[id]?.isOpen && !windows[id]?.isMinimized);

  const windowMenu = (id: WindowId) => {
    const open = isWindowOpen(id);
    return open
      ? [
          { label: 'Bring to Front', onClick: () => focusWindow(id) },
          { separator: true },
          { label: 'Close Window', onClick: () => closeWindow(id) },
        ]
      : [{ label: 'Open', onClick: () => openWindow(id) }];
  };

  const items: DockItemData[] = [
    {
      label: 'Works',
      icon: <DockIconImage src="/images/Gallery.avif" alt="Works" />,
      active: isWindowOpen('works'),
      onClick: () => toggleWindow('works'),
      menu: windowMenu('works'),
    },
    {
      label: 'About me',
      icon: <DockIconImage src="/images/Note.avif" alt="About me" />,
      active: isWindowOpen('about'),
      onClick: () => toggleWindow('about'),
      menu: windowMenu('about'),
    },
    {
      label: 'Mail',
      icon: <DockIconImage src="/images/Mail.avif" alt="Mail" />,
      active: isWindowOpen('mail'),
      onClick: () => toggleWindow('mail'),
      menu: windowMenu('mail'),
    },
    {
      label: 'Telegram',
      icon: <DockIconImage src="/icons/dock/telegram.svg" alt="Telegram" />,
      onClick: () => window.open('https://t.me/ducanhnh', '_blank', 'noopener,noreferrer'),
      menu: [
        {
          label: 'Open Telegram',
          onClick: () => window.open('https://t.me/ducanhnh', '_blank', 'noopener,noreferrer'),
        },
        {
          label: 'Copy @ducanhnh',
          onClick: () => navigator.clipboard?.writeText('@ducanhnh'),
        },
      ],
    },
    {
      label: 'Terminal.app',
      icon: <DockIconImage src="/images/terminal.png" alt="Terminal.app" />,
      active: isWindowOpen('terminal'),
      onClick: () => toggleWindow('terminal'),
      menu: windowMenu('terminal'),
    },
    { separator: true },
    {
      label: 'Bin of ideas',
      icon: <DockIconImage src="/images/Bin.avif" alt="Bin of ideas" />,
      active: isWindowOpen('graveyard'),
      onClick: () => toggleWindow('graveyard'),
      menu: windowMenu('graveyard'),
    },
  ];

  return (
    <ReactBitsDock
      items={items}
      position="bottom"
      theme={theme}
      baseItemSize={isMobile ? 38 : 44}
      magnification={isMobile ? 48 : 66}
      distance={isMobile ? 110 : 170}
      panelHeight={isMobile ? 52 : 60}
      gap={isMobile ? 6 : 8}
      roundness={0.55}
      spring={{ mass: 0.1, stiffness: 170, damping: 14 }}
      bounce={true}
      tiles={false}
      showLabels={!isMobile}
      showIndicators={false}
      accentColor={theme === 'dark' ? '#2997ff' : '#0066cc'}
      style={{
        zIndex: 80,
        bottom: 'max(10px, env(safe-area-inset-bottom))',
      }}
    />
  );
}
