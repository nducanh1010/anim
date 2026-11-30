'use client';

import React, { useRef } from 'react';
import { WindowProvider } from '@/lib/os/window-context';
import { DesktopCanvas } from './desktop-canvas';
import { WindowFrame } from './window-frame';
import { WorksView } from './views/works-view';
import { AboutView } from './views/about-view';
import { JournalView } from './views/journal-view';
import { TerminalView } from './views/terminal-view';
import { ProjectPreviewView } from './views/project-preview-view';
import { GraveyardView } from './views/graveyard-view';
import { MailView } from './views/mail-view';
import { Dock } from './dock';
import { Post } from '@/lib/posts';

interface DesktopContainerProps {
  posts: Post[];
}

export function DesktopContainer({ posts }: DesktopContainerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <WindowProvider>
      <div
        ref={containerRef}
        className="fixed inset-0 z-40 w-screen h-dvh overflow-hidden bg-surface-0 dark:bg-black"
      >
        <DesktopCanvas>
          {/* Main Application Windows */}
          <WindowFrame id="works" dragConstraintsRef={containerRef}>
            <WorksView />
          </WindowFrame>

          <WindowFrame id="about" dragConstraintsRef={containerRef} noPadding>
            <AboutView />
          </WindowFrame>

          <WindowFrame id="journal" dragConstraintsRef={containerRef}>
            <JournalView posts={posts} />
          </WindowFrame>

          <WindowFrame id="terminal" dragConstraintsRef={containerRef} noPadding>
            <TerminalView />
          </WindowFrame>

          <WindowFrame id="graveyard" dragConstraintsRef={containerRef}>
            <GraveyardView />
          </WindowFrame>

          {/* Mail Client Window with Kokonut UI AI-Send */}
          <WindowFrame id="mail" dragConstraintsRef={containerRef} noPadding>
            <MailView />
          </WindowFrame>

          {/* Individual Project Detail Windows — real Vivas / CV projects */}
          <WindowFrame id="miniapp-gds" dragConstraintsRef={containerRef}>
            <ProjectPreviewView
              id="miniapp-gds"
              title="MyTV SuperApp Mini-App & Portal"
              filename="MyTV_MiniApp.tsx"
              image="/images/1.jpg"
              year="2024"
              category="Mobile & Web"
              description="ByteDance Lynx mini-app suite and unified Next.js webview checkout. Sub-second bundle loads with Rspeedy and atomic Zustand state."
              tags={['Lynx', 'React', 'Next.js', 'Zustand', 'Rspeedy']}
            />
          </WindowFrame>

          <WindowFrame id="nfm-telecom" dragConstraintsRef={containerRef}>
            <ProjectPreviewView
              id="nfm-telecom"
              title="nFM — Network Fault Management"
              filename="nFM_Core.ts"
              image=""
              year="2023"
              category="Enterprise Infra"
              description="Mission-critical telecom alarm interface tracking high-volume RAN and Core network alarms across 63 VNPT provinces with real-time NgRx state sync."
              tags={['Angular 15', 'NgRx', 'RxJS', 'PrimeNG', 'Chart.js']}
            />
          </WindowFrame>

          <WindowFrame id="bi-dashboard" dragConstraintsRef={containerRef}>
            <ProjectPreviewView
              id="bi-dashboard"
              title="Omni-channel & BI Dashboard"
              filename="Omni_BI.vue"
              image="/images/2.jpg"
              year="2023 - 2024"
              category="Data & IoT"
              description="Multi-channel enterprise dashboard aggregating customer care metrics, ticket SLAs, and call center performance data."
              tags={['Vue 3', 'Nuxt', 'TypeScript', 'Pinia', 'Tailwind']}
            />
          </WindowFrame>

          <WindowFrame id="ai-camera-web" dragConstraintsRef={containerRef}>
            <ProjectPreviewView
              id="ai-camera-web"
              title="VNPT AI Camera Portal"
              filename="AICamera_Portal.vue"
              image=""
              year="2022 - 2023"
              category="Data & IoT"
              description="Smart edge camera device management console. Integrates RTSP video streams, network configurations, and real-time operational telemetry."
              tags={['Vue 3', 'Element Plus', 'Vite', 'RTSP', 'VueUse']}
            />
          </WindowFrame>
        </DesktopCanvas>

        {/* Apple macOS Dock with Emil Magnification Physics */}
        <Dock />
      </div>
    </WindowProvider>
  );
}
