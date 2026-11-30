
'use client';

import React, { useRef } from 'react';
import { TopMenuBar } from './top-menu-bar';
import RainGlassBackground from '@/components/kokonutui/rain-glass-background';
import { DesktopIcon } from './desktop-icon';
import { INITIAL_WINDOWS, WindowId } from '@/lib/os/types';
import { useWindowManager } from '@/lib/os/window-context';

interface DesktopCanvasProps {
  children?: React.ReactNode;
}

export function DesktopCanvas({ children }: DesktopCanvasProps) {
  const { isRainWallpaper } = useWindowManager();
  const iconList = Object.values(INITIAL_WINDOWS).filter((w) =>
    ['journal', 'terminal'].includes(w.id)
  );
  const canvasRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative w-screen h-dvh overflow-hidden select-none bg-surface-0 dark:bg-black flex flex-col">
      {/* Top Menu Bar */}
      <TopMenuBar />

      {/* Studio Wallpaper Ground */}
      <div
        ref={canvasRef}
        className="relative flex-1 w-full h-[calc(100dvh-2.25rem)] mt-9 overflow-hidden bg-[radial-gradient(circle_at_50%_30%,oklch(99%_0.008_80)_0%,oklch(95%_0.012_80)_100%)] dark:bg-[radial-gradient(circle_at_50%_25%,#111111_0%,#000000_100%)] dark:bg-black transition-colors duration-300"
      >
        {/* Dynamic Rain Glass Wallpaper (Interactive Fog Wipe Enabled) */}
        {isRainWallpaper && (
          <div className="absolute inset-0 z-0 overflow-hidden">
            <RainGlassBackground
              rain={0.16}
              interactive={true}
              className="w-full h-full min-h-0 bg-transparent cursor-crosshair sm:cursor-default"
            />
          </div>
        )}



        {/* System Desktop Icons (Left side) */}
        <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-10 hover:z-[9999] flex flex-row sm:flex-col gap-4 sm:gap-5 flex-wrap transition-[z-index]">
          {iconList.map((item) => (
            <DesktopIcon
              key={item.id}
              id={item.id as WindowId}
              label={item.label}
              iconName={item.iconName}
            />
          ))}
        </div>

        {/* Windows Layer (rendered as children) */}
        <div className="absolute inset-0 pointer-events-none">
          {children}
        </div>
      </div>
    </div>
  );
}

