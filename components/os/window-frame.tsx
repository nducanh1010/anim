"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useWindowManager } from "@/lib/os/window-context";
import { WindowId } from "@/lib/os/types";

interface WindowFrameProps {
  id: WindowId;
  children: React.ReactNode;
  dragConstraintsRef?: React.RefObject<HTMLDivElement | null>;
  noPadding?: boolean;
}

export function WindowFrame({
  id,
  children,
  noPadding,
}: WindowFrameProps) {
  const {
    windows,
    activeWindowId,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    focusWindow,
    updateWindowPosition,
    updateWindowSize,
  } = useWindowManager();

  const win = windows[id];
  const windowRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const isMounted = Boolean(win && win.isOpen && !win.isMinimized);
  const isActive = activeWindowId === id;
  const isMaximized = win?.isMaximized ?? false;
  const isExpanded = isMaximized || isMobile;

  // Title bar drag handler — directly sets DOM position during drag for 60fps locked response,
  // then persists final coordinates to window context on pointer up.
  const handleTitleBarPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || isExpanded) return;
    const target = e.target as HTMLElement;
    if (target.closest("button") || target.closest("a")) return;

    e.preventDefault();
    focusWindow(id);
    setIsDragging(true);

    const startPointerX = e.clientX;
    const startPointerY = e.clientY;
    const startPosX = win.position.x;
    const startPosY = win.position.y;
    let finalPosX = startPosX;
    let finalPosY = startPosY;

    const onPointerMove = (moveEvent: PointerEvent) => {
      const dx = moveEvent.clientX - startPointerX;
      const dy = moveEvent.clientY - startPointerY;

      // Keep window within reasonable viewport boundaries
      const nextX = Math.max(8, Math.min(window.innerWidth - 120, startPosX + dx));
      const nextY = Math.max(8, Math.min(window.innerHeight - 80, startPosY + dy));

      finalPosX = nextX;
      finalPosY = nextY;

      if (windowRef.current) {
        windowRef.current.style.left = `${nextX}px`;
        windowRef.current.style.top = `${nextY}px`;
      }
    };

    const onPointerUp = () => {
      setIsDragging(false);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      updateWindowPosition(id, { x: finalPosX, y: finalPosY });
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
  };

  // Edge and corner resize handler — implements Apple HIG resizable windows
  const handleResizePointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    direction: "e" | "s" | "se" | "w" | "sw"
  ) => {
    if (e.button !== 0 || isExpanded) return;
    e.preventDefault();
    e.stopPropagation();
    focusWindow(id);
    setIsResizing(true);

    const startPointerX = e.clientX;
    const startPointerY = e.clientY;
    const startPosX = win.position.x;
    const startPosY = win.position.y;
    const startWidth = win.size.width;
    const startHeight = win.size.height;

    const minW = win.minSize?.width ?? 380;
    const minH = win.minSize?.height ?? 340;
    const maxW = window.innerWidth - 16;
    const maxH = window.innerHeight - 48;

    let finalW = startWidth;
    let finalH = startHeight;
    let finalX = startPosX;

    const onPointerMove = (moveEvent: PointerEvent) => {
      const dx = moveEvent.clientX - startPointerX;
      const dy = moveEvent.clientY - startPointerY;

      if (direction === "e" || direction === "se") {
        finalW = Math.min(maxW, Math.max(minW, startWidth + dx));
      }
      if (direction === "s" || direction === "se" || direction === "sw") {
        finalH = Math.min(maxH, Math.max(minH, startHeight + dy));
      }
      if (direction === "w" || direction === "sw") {
        const potentialW = startWidth - dx;
        finalW = Math.min(maxW, Math.max(minW, potentialW));
        finalX = startPosX + (startWidth - finalW);
      }

      if (windowRef.current) {
        windowRef.current.style.width = `${finalW}px`;
        windowRef.current.style.height = `${finalH}px`;
        if (direction === "w" || direction === "sw") {
          windowRef.current.style.left = `${finalX}px`;
        }
      }
    };

    const onPointerUp = () => {
      setIsResizing(false);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);

      updateWindowSize(id, { width: finalW, height: finalH });
      if (direction === "w" || direction === "sw") {
        updateWindowPosition(id, { x: finalX, y: startPosY });
      }
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
  };

  // Fluid Apple HIG spring curve for zoom / maximize transitions.
  // Disabled during drag and resize for instant 60fps tracking.
  const transitionStyle =
    isDragging || isResizing
      ? "none"
      : "top 0.28s cubic-bezier(0.32, 0.72, 0, 1), left 0.28s cubic-bezier(0.32, 0.72, 0, 1), width 0.28s cubic-bezier(0.32, 0.72, 0, 1), height 0.28s cubic-bezier(0.32, 0.72, 0, 1), box-shadow 0.2s ease-out";

  return (
    <AnimatePresence mode="wait">
      {isMounted && win && (
        <motion.div
          key={id}
          ref={windowRef}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{
            opacity: 1,
            scale: 1,
            transition: {
              duration: 0.22,
              ease: [0.32, 0.72, 0, 1], // Emil Kowalski iOS drawer curve
            },
          }}
          exit={{
            opacity: 0,
            scale: 0.95,
            transition: {
              duration: 0.16,
              ease: [0.32, 0.72, 0, 1],
            },
          }}
          onPointerDown={() => focusWindow(id)}
          style={{
            zIndex: win.zIndex,
            position: "absolute",
            top: isExpanded ? 8 : win.position.y,
            left: isExpanded ? 8 : win.position.x,
            width: isExpanded ? "calc(100% - 16px)" : win.size.width,
            height: isExpanded
              ? isMobile
                ? "calc(100% - 76px)"
                : "calc(100% - 16px)"
              : win.size.height,
            maxWidth: "calc(100vw - 16px)",
            maxHeight: isMobile ? "calc(100dvh - 6.75rem)" : "calc(100dvh - 3.5rem)",
            transition: transitionStyle,
          }}
          className={`pointer-events-auto flex flex-col rounded-xl overflow-hidden ${
            isActive
              ? "shadow-[0_24px_64px_-12px_rgba(0,0,0,0.28),0_0_0_1px_rgba(29,29,31,0.08)] dark:shadow-[0_24px_64px_-12px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.14)]"
              : "shadow-[0_12px_36px_-8px_rgba(0,0,0,0.14),0_0_0_1px_rgba(29,29,31,0.06)] dark:shadow-[0_12px_36px_-8px_rgba(0,0,0,0.6)]"
          } bg-surface-0/95 dark:bg-[#1d1d1f]/95 backdrop-blur-2xl border border-rule/80 dark:border-white/15`}
        >
          {/* Title Bar (Drag Handle & Traffic Lights) */}
          <TitleBar
            id={id}
            title={win.title}
            isActive={isActive}
            isMaximized={isMaximized}
            onPointerDown={handleTitleBarPointerDown}
            onClose={() => closeWindow(id)}
            onMinimize={() => minimizeWindow(id)}
            onMaximize={() => maximizeWindow(id)}
          />

          {/* Window Content Body */}
          <div
            className={`flex-1 min-h-0 text-ink dark:text-[#f5f5f7] selection:bg-[var(--accent-soft)] selection:text-ink-strong ${
              noPadding
                ? "overflow-hidden flex flex-col"
                : "overflow-y-auto overflow-x-hidden p-4 sm:p-6"
            }`}
          >
            {children}
          </div>

          {/* Resizable Handles (Apple macOS standard resize edges & corners) */}
          {!isExpanded && (
            <>
              {/* East / Right edge */}
              <div
                onPointerDown={(e) => handleResizePointerDown(e, "e")}
                className="absolute top-2 bottom-2 -right-1 w-3 cursor-ew-resize select-none z-20"
                aria-hidden="true"
              />
              {/* South / Bottom edge */}
              <div
                onPointerDown={(e) => handleResizePointerDown(e, "s")}
                className="absolute left-2 right-2 -bottom-1 h-3 cursor-ns-resize select-none z-20"
                aria-hidden="true"
              />
              {/* South-East / Bottom-Right corner */}
              <div
                onPointerDown={(e) => handleResizePointerDown(e, "se")}
                className="absolute -bottom-1 -right-1 w-5 h-5 cursor-nwse-resize select-none z-30"
                aria-hidden="true"
              />
              {/* West / Left edge */}
              <div
                onPointerDown={(e) => handleResizePointerDown(e, "w")}
                className="absolute top-2 bottom-2 -left-1 w-3 cursor-ew-resize select-none z-20"
                aria-hidden="true"
              />
              {/* South-West / Bottom-Left corner */}
              <div
                onPointerDown={(e) => handleResizePointerDown(e, "sw")}
                className="absolute -bottom-1 -left-1 w-5 h-5 cursor-nesw-resize select-none z-30"
                aria-hidden="true"
              />
            </>
          )}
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
  onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => void;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
}

function TitleBar({
  id,
  title,
  isActive,
  isMaximized,
  onPointerDown,
  onClose,
  onMinimize,
  onMaximize,
}: TitleBarProps) {
  return (
    <div
      onPointerDown={onPointerDown}
      onDoubleClick={onMaximize}
      className={`h-10 px-3.5 flex items-center justify-between border-b select-none cursor-grab active:cursor-grabbing transition-colors duration-fast ${
        isActive
          ? "bg-ink/[0.04] dark:bg-white/[0.04] border-rule/70 dark:border-white/15"
          : "bg-transparent border-rule/40 dark:border-white/10"
      }`}
    >
      {/* Left: Traffic Lights & (if about) left-aligned title like ByChudy */}
      <div className="flex items-center gap-3.5 min-w-0">
        <div className="flex items-center gap-2 py-1 shrink-0">
          {/* Close (Red) — constant Apple hardware color without hover switching */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="w-3 h-3 rounded-full flex items-center justify-center bg-[#ff5f57] border border-[#e0443e]/50 shadow-xs active:scale-90 transition-transform cursor-pointer outline-none"
            aria-label="Close window"
          />

          {/* Minimize (Yellow) — constant Apple hardware color without hover switching */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onMinimize();
            }}
            className="w-3 h-3 rounded-full flex items-center justify-center bg-[#febc2e] border border-[#d89e24]/50 shadow-xs active:scale-90 transition-transform cursor-pointer outline-none"
            aria-label="Minimize window"
          />

          {/* Maximize / Zoom (Green) — constant Apple hardware color without hover switching */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onMaximize();
            }}
            className="w-3 h-3 rounded-full flex items-center justify-center bg-[#28c840] border border-[#1aab29]/50 shadow-xs active:scale-90 transition-transform cursor-pointer outline-none"
            aria-label={isMaximized ? "Restore window" : "Maximize window"}
          />
        </div>

        {id === "about" && (
          <span
            className={`text-[13px] font-sans font-medium tracking-tight truncate ${
              isActive
                ? "text-ink-strong dark:text-zinc-100"
                : "text-ink-mute dark:text-zinc-500"
            }`}
          >
            {title}
          </span>
        )}
      </div>

      {/* Center: Title (SF Pro Text Medium) for windows other than about */}
      {id !== "about" && (
        <div className="flex items-center justify-center flex-1 mx-3 truncate pointer-events-none">
          <span
            className={`text-[13px] font-sans font-medium tracking-tight truncate ${
              isActive ? "text-ink-strong dark:text-zinc-100" : "text-ink-mute dark:text-zinc-500"
            }`}
          >
            {title}
          </span>
        </div>
      )}

      {/* Right spacer for symmetrical centering */}
      <div className="w-12 flex justify-end shrink-0 pointer-events-none">
        {isMaximized && (
          <span className="text-[10px] font-mono text-ink-faint uppercase tracking-wider">
            Expanded
          </span>
        )}
      </div>
    </div>
  );
}
