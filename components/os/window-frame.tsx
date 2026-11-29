'use client';

import React, { useRef } from 'react';
import { motion, AnimatePresence, useDragControls } from 'framer-motion';
import { useWindowManager } from '@/lib/os/window-context';
import { WindowId } from '@/lib/os/types';

interface WindowFrameProps {
  id: WindowId;
  children: React.ReactNode;
  dragConstraintsRef?: React.RefObject<HTMLDivElement | null>;
  noPadding?: boolean;
}

export function WindowFrame({ id, children, dragConstraintsRef, noPadding }: WindowFrameProps) {
  const {
    windows,
    activeWindowId,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    focusWindow,
  } = useWindowManager();

  const win = windows[id];
  const windowRef = useRef<HTMLDivElement>(null);
  const dragControls = useDragControls();
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const isMounted = Boolean(win && win.isOpen && !win.isMinimized);
  const isActive = activeWindowId === id;
  const isMaximized = win?.isMaximized ?? false;
  const isExpanded = isMaximized || isMobile;

  return (
    <AnimatePresence mode="wait">
      {isMounted && win && (
        <motion.div
          key={id}
          ref={windowRef}
          initial={{ opacity: 0, scale: 0.94, y: 14 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
            transition: {
              type: 'spring',
              duration: 0.45,
              bounce: 0.15, // Apple's spring approach (Emil Kowalski)
            },
          }}
          exit={{
            opacity: 0,
            scale: 0.95,
            y: 10,
            transition: {
              duration: 0.16,
              ease: [0.32, 0.72, 0, 1], // Emil Kowalski iOS drawer curve
            },
          }}
          drag={!isExpanded}
          dragListener={false}
          dragControls={dragControls}
          dragMomentum={false}
          dragElastic={0.05}
          dragConstraints={dragConstraintsRef}
          onPointerDown={() => focusWindow(id)}
          style={{
            zIndex: win.zIndex,
            position: 'absolute',
            top: isExpanded ? 8 : win.position.y,
            left: isExpanded ? 8 : win.position.x,
            width: isExpanded ? 'calc(100% - 16px)' : win.size.width,
            height: isExpanded ? 'calc(100% - 16px)' : win.size.height,
            maxWidth: 'calc(100vw - 16px)',
            maxHeight: 'calc(100dvh - 3.5rem)',
          }}
          className={`pointer-events-auto flex flex-col rounded-xl overflow-hidden transition-shadow duration-fast ${
            isActive
              ? 'shadow-[0_24px_64px_-12px_rgba(0,0,0,0.35),0_0_0_1px_rgba(255,255,255,0.12)] dark:shadow-[0_24px_64px_-12px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.14)]'
              : 'shadow-[0_12px_36px_-8px_rgba(0,0,0,0.2),0_0_0_1px_rgba(255,255,255,0.06)] dark:shadow-[0_12px_36px_-8px_rgba(0,0,0,0.6)] opacity-95'
          } bg-surface-0/95 dark:bg-[#0a0a0a]/95 backdrop-blur-2xl border border-rule/80 dark:border-white/15`}
        >
          {/* Title Bar (Drag Handle) */}
          <TitleBar
            id={id}
            title={win.title}
            isActive={isActive}
            isMaximized={isMaximized}
            onDragStart={(e) => dragControls.start(e)}
            onClose={() => closeWindow(id)}
            onMinimize={() => minimizeWindow(id)}
            onMaximize={() => maximizeWindow(id)}
          />

          {/* Window Content Body */}
          <div
            className={`flex-1 min-h-0 text-ink dark:text-[#e5e5e5] selection:bg-accent/20 ${
              noPadding
                ? 'overflow-hidden flex flex-col'
                : 'overflow-y-auto overflow-x-hidden p-4 sm:p-6'
            }`}
          >
            {children}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface TitleBarProps {
  id: WindowId;
  title: string;
  isActive: boolean;
  isMaximized: boolean;
  onDragStart: (e: React.PointerEvent<HTMLDivElement>) => void;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
}

function TitleBar({
  id,
  title,
  isActive,
  isMaximized,
  onDragStart,
  onClose,
  onMinimize,
  onMaximize,
}: TitleBarProps) {
  return (
    <div
      onPointerDown={onDragStart}
      onDoubleClick={onMaximize}
      className={`h-10 px-3.5 flex items-center justify-between border-b select-none cursor-grab active:cursor-grabbing transition-colors duration-fast ${
        isActive
          ? 'bg-ink/5 dark:bg-white/5 border-rule/70 dark:border-white/15'
          : 'bg-transparent border-rule/40 dark:border-white/10'
      }`}
    >
      {/* Left: Traffic Lights & (if about) left-aligned title like ByChudy */}
      <div className="flex items-center gap-3.5 min-w-0">
        <div className="flex items-center gap-2 py-1 group/traffic shrink-0">
          {/* Close (Red) */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className={`w-3 h-3 rounded-full flex items-center justify-center transition-all duration-fast active:scale-90 ${
              isActive ? 'bg-[#ff5f57]' : 'bg-ink/20 dark:bg-white/20 group-hover/traffic:bg-[#ff5f57]'
            }`}
            aria-label="Close window"
          >
            <svg
              className="w-2 h-2 text-black/60 opacity-0 group-hover/traffic:opacity-100 transition-opacity"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            >
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="6" y1="18" x2="18" y2="6" />
            </svg>
          </button>

          {/* Minimize (Yellow) */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onMinimize();
            }}
            className={`w-3 h-3 rounded-full flex items-center justify-center transition-all duration-fast active:scale-90 ${
              isActive ? 'bg-[#febc2e]' : 'bg-ink/20 dark:bg-white/20 group-hover/traffic:bg-[#febc2e]'
            }`}
            aria-label="Minimize window"
          >
            <svg
              className="w-2 h-2 text-black/60 opacity-0 group-hover/traffic:opacity-100 transition-opacity"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>

          {/* Maximize (Green) */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onMaximize();
            }}
            className={`w-3 h-3 rounded-full flex items-center justify-center transition-all duration-fast active:scale-90 ${
              isActive ? 'bg-[#28c840]' : 'bg-ink/20 dark:bg-white/20 group-hover/traffic:bg-[#28c840]'
            }`}
            aria-label={isMaximized ? 'Restore window' : 'Maximize window'}
          >
            <svg
              className="w-1.5 h-1.5 text-black/60 opacity-0 group-hover/traffic:opacity-100 transition-opacity"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M4 4h7L4 11V4zm16 16h-7l7-7v7z" />
            </svg>
          </button>
        </div>

        {id === 'about' && (
          <span
            className={`text-[13px] font-sans font-medium tracking-tight truncate ${
              isActive ? 'text-ink-strong dark:text-zinc-100' : 'text-ink-mute dark:text-zinc-500'
            }`}
          >
            {title}
          </span>
        )}
      </div>

      {/* Center: Title (SF Pro Text Medium) for windows other than about */}
      {id !== 'about' && (
        <div className="flex items-center justify-center flex-1 mx-3 truncate">
          <span
            className={`text-[13px] font-sans font-medium tracking-tight truncate ${
              isActive ? 'text-ink-strong' : 'text-ink-mute'
            }`}
          >
            {title}
          </span>
        </div>
      )}

      {/* Right spacer for symmetrical centering */}
      <div className="w-12 flex justify-end shrink-0">
        {isMaximized && (
          <span className="text-[10px] font-mono text-ink-faint uppercase tracking-wider">
            Expanded
          </span>
        )}
      </div>
    </div>
  );
}
