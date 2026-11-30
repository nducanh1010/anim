'use client';

import React, { useState } from 'react';

type TabId = 'about' | 'cv'; // | 'interests';

interface TabItem {
  id: TabId;
  label: string;
  count: string;
}

const TABS: TabItem[] = [
  { id: 'about', label: 'About me', count: '18' },
  { id: 'cv', label: 'CV', count: '48' },
  // { id: 'interests', label: 'Interests', count: '∞' },
];

const CAPABILITIES = [
  'Anything frontend',
  'ByteDance Lynx Mini-Apps (Native rendering instead of DOM)',
  'Mobile Viewport & Keyboard Physics (Safe-area handling)',
  'Telecom Fault Management (nFM Infrastructure)',
  'Realtime Telemetry & Alert Tables (Angular, NgRx, RxJS)',
  'SMS Dispatch & Escalation Rules (Automated network alerts)',
  'Provincial & Regional KPI Drill-downs (Chart.js)',
  'SuperApp WebView Architecture (MyTV OTT checkout)',
  'Next.js 15 & SSR Applications (App Router, Zustand)',
  'Enterprise Vue 3 & Nuxt Dashboards (Composition API, Vite)',
  'Multi-Tenant Admin CMS Systems (Omni-channel portals)',
  'High-Throughput Data Export (Excel & CSV reconciliation)',
  'Internationalization (next-intl, @ngx-translate, i18next)',
  'Design Systems & Tailwind CSS (OLED dark mode contrast)',
  'Modern Build Tooling (Rspack, Vite, Webpack bundling)',
  'AI-Assisted Repo Workflows (Claude Code agent rules)',
  'RESTful Architecture & Data Reconciliation (JSON streams)',
  'CI/CD & Production Pipelines (GitLab CI, Docker, Jenkins)',
];

function CheckmarkBadge() {
  return (
    <div className="w-[18px] h-[18px] rounded-full bg-[#f59e0b] flex items-center justify-center shrink-0 shadow-[0_1px_2px_rgba(245,158,11,0.25)]">
      <svg
        className="w-2.5 h-2.5 text-white"
        viewBox="0 0 12 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2.5 6.2L4.8 8.5L9.5 3.8" />
      </svg>
    </div>
  );
}

export function AboutView() {
  const [activeTab, setActiveTab] = useState<TabId>('about');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('ngn.ducanhwork@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyPhone = () => {
    navigator.clipboard.writeText('0357643988');
    setCopiedPhone(true);
    setTimeout(() => setCopiedPhone(false), 2000);
  };

  return (
    <div className="flex flex-col sm:flex-row h-full w-full select-text bg-surface-0 dark:bg-[#0a0a0a] text-ink dark:text-zinc-100 font-sans">
      {/* =========================================================================
          LEFT SIDEBAR (TABS) — Authentic ByChudy Layout
          ========================================================================= */}
      <aside className="w-full sm:w-48 sm:min-w-[190px] shrink-0 border-b sm:border-b-0 sm:border-r border-rule/60 dark:border-white/10 flex flex-row sm:flex-col bg-surface-1/40 dark:bg-white/[0.015] select-none">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 sm:flex-initial py-3 px-4 flex items-center justify-between text-[13px] border-b border-rule/50 dark:border-white/10 transition-colors duration-fast text-left ${
                isActive
                  ? 'bg-ink/[0.04] dark:bg-white/[0.08] font-semibold text-ink-strong dark:text-white'
                  : 'text-ink-mute dark:text-zinc-400 hover:text-ink-strong dark:hover:text-zinc-200 hover:bg-ink/[0.02] dark:hover:bg-white/[0.03] font-normal'
              }`}
            >
              <span className="truncate">{tab.label}</span>
              <span
                className={`text-[12px] tabular-nums shrink-0 ml-2 ${
                  isActive
                    ? 'text-ink-mute dark:text-zinc-300'
                    : 'text-ink-faint dark:text-zinc-600'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}

        {/* Empty space below tabs on desktop to preserve sidebar structure */}
        <div className="hidden sm:block flex-1" />
      </aside>

      {/* =========================================================================
          RIGHT CONTENT AREA
          ========================================================================= */}
      <div className="flex-1 min-h-0 overflow-y-auto p-5 sm:p-7 md:p-8">
        {/* TAB 1: ABOUT ME */}
        {activeTab === 'about' && (
          <div className="space-y-6 max-w-2xl animate-in fade-in duration-200">
            {/* Lead Statement — tasteskill plain engineering copy */}
            <div className="space-y-3">
              <p className="text-[14.5px] sm:text-[15.5px] leading-relaxed text-ink-strong dark:text-zinc-100 font-normal tracking-[-0.01em]">
                <strong className="font-semibold text-ink-strong dark:text-white">Frontend Engineer based in Hanoi.</strong> I build interfaces across three areas: native cross-platform mini-apps with ByteDance Lynx, real-time telecom fault management platforms with Angular &amp; RxJS, and web applications with Next.js and Vue 3.
              </p>
              <p className="text-[13.5px] sm:text-[14px] leading-relaxed text-ink-mute dark:text-zinc-400">
                Focused on solid mobile viewport physics, clean state architecture, and systems that stay reliable when network connections drop.
              </p>
            </div>

            {/* Subhead */}
            <div className="pt-2">
              <h3 className="text-[14px] sm:text-[15px] font-semibold text-ink-strong dark:text-white mb-3.5">
                I can do...
              </h3>

              {/* 18 Checked Capabilities */}
              <div className="space-y-2.5">
                {CAPABILITIES.map((item) => (
                  <div key={item} className="flex items-center gap-3 group">
                    <CheckmarkBadge />
                    <span className="text-[13px] sm:text-[13.5px] font-medium text-ink-strong dark:text-zinc-200 tracking-[-0.01em] transition-colors group-hover:text-ink dark:group-hover:text-white">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CV */}
        {activeTab === 'cv' && (
          <div className="space-y-6 max-w-2xl animate-in fade-in duration-200">
            {/* Header info */}
            <div className="border-b border-rule/50 dark:border-white/10 pb-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-ink-strong dark:text-white">
                    Duc Anh Nguyen
                  </h2>
                  <p className="text-xs sm:text-[13px] font-medium text-ink-mute dark:text-zinc-300 mt-0.5">
                    Frontend Developer — ReactJS / Lynx / Next.js / Angular / Vue
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full shrink-0 w-fit">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Open for opportunities
                </div>
              </div>

              {/* Metadata row */}
              <div className="flex flex-wrap items-center gap-y-1 gap-x-3 text-xs text-ink-mute dark:text-zinc-400 pt-1 font-mono">
                <span>Hanoi, Vietnam</span>
                <span>•</span>
                <span>ngn.ducanhwork@gmail.com</span>
                <span>•</span>
                <span>0357643988</span>
              </div>
            </div>

            {/* Experience Section */}
            <div className="space-y-5">
              <h4 className="text-[12px] font-mono uppercase tracking-wider text-ink-faint dark:text-zinc-500">
                Professional Experience
              </h4>

              {/* Company: Vivas */}
              <div className="space-y-4">
                <div className="flex items-baseline justify-between border-b border-rule/30 dark:border-white/10 pb-1.5">
                  <div>
                    <h3 className="text-[14px] font-bold text-ink-strong dark:text-white">
                      Frontend Developer — Vivas
                    </h3>
                    <span className="text-xs text-ink-mute dark:text-zinc-400">Hanoi, Vietnam</span>
                  </div>
                  <span className="text-xs font-mono text-[#f59e0b] font-medium">
                    10/2024 — Present
                  </span>
                </div>

                {/* Project 1: nFM */}
                <div className="border-l-2 border-[#f59e0b] pl-3.5 py-0.5 space-y-1.5">
                  <div className="flex items-baseline justify-between text-[13px]">
                    <span className="font-semibold text-ink-strong dark:text-white">
                      nFM — Network Fault Management
                    </span>
                    <span className="text-xs font-mono text-ink-mute dark:text-zinc-500">
                      Nov 2025 — Present
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1 text-[11px] font-mono text-ink-mute dark:text-zinc-400">
                    <span className="px-1.5 py-0.5 rounded bg-ink/5 dark:bg-white/5">Angular</span>
                    <span className="px-1.5 py-0.5 rounded bg-ink/5 dark:bg-white/5">NgRx</span>
                    <span className="px-1.5 py-0.5 rounded bg-ink/5 dark:bg-white/5">RxJS</span>
                    <span className="px-1.5 py-0.5 rounded bg-ink/5 dark:bg-white/5">PrimeNG</span>
                    <span className="px-1.5 py-0.5 rounded bg-ink/5 dark:bg-white/5">Chart.js</span>
                    <span className="px-1.5 py-0.5 rounded bg-ink/5 dark:bg-white/5">@ngx-translate</span>
                  </div>
                  <ul className="text-[12.5px] text-ink-mute dark:text-zinc-400 space-y-1 list-disc list-inside leading-relaxed pt-1">
                    <li>
                      Built the alarm notification rules, group settings, and SMS dispatch history for on-duty engineers, plus a manual dispatch flow.
                    </li>
                    <li>
                      Built the alarm dashboard with province and regional drill-downs to track connectivity drops.
                    </li>
                    <li>
                      Built the shift dashboard with shift-scoped KPIs and automatic ticket creation from incoming alarms.
                    </li>
                    <li>
                      Built the report modules for alarms, cells, RRUs, sites, and hardware with Excel and CSV export, verified against production data.
                    </li>
                    <li>
                      Worked on the realtime alert table and incident tickets, adding severity colors and quick actions (comment, edit, escalate).
                    </li>
                    <li>
                      Used Claude Code with custom repo-level agent rules for daily development.
                    </li>
                  </ul>
                </div>

                {/* Project 2: Minapp GDS */}
                <div className="border-l-2 border-rule/70 dark:border-white/20 pl-3.5 py-0.5 space-y-1.5">
                  <div className="flex items-baseline justify-between text-[13px]">
                    <span className="font-semibold text-ink-strong dark:text-white">
                      Minapp GDS — SuperApp Mini-App &amp; Landing Page (MyTV OTT)
                    </span>
                    <span className="text-xs font-mono text-ink-mute dark:text-zinc-500">
                      Oct 2024 — Present
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1 text-[11px] font-mono text-ink-mute dark:text-zinc-400">
                    <span className="px-1.5 py-0.5 rounded bg-ink/5 dark:bg-white/5">Lynx (ByteDance)</span>
                    <span className="px-1.5 py-0.5 rounded bg-ink/5 dark:bg-white/5">ReactJS</span>
                    <span className="px-1.5 py-0.5 rounded bg-ink/5 dark:bg-white/5">Next.js</span>
                    <span className="px-1.5 py-0.5 rounded bg-ink/5 dark:bg-white/5">Zustand</span>
                    <span className="px-1.5 py-0.5 rounded bg-ink/5 dark:bg-white/5">next-intl</span>
                  </div>
                  <ul className="text-[12.5px] text-ink-mute dark:text-zinc-400 space-y-1 list-disc list-inside leading-relaxed pt-1">
                    <li>
                      Built the autopay mini-app with ByteDance Lynx (rendering native components instead of the DOM) for mobile top-up, electricity, and water bill payment.
                    </li>
                    <li>
                      Handled keyboard avoidance and device safe areas in payment confirmation sheets so they stay usable on small screens.
                    </li>
                    <li>
                      Built the MyTV subscription landing page with Next.js and Zustand for package browsing and checkout inside the SuperApp WebView.
                    </li>
                  </ul>
                </div>

                {/* Project 3: Omni Channel */}
                <div className="border-l-2 border-rule/70 dark:border-white/20 pl-3.5 py-0.5 space-y-1.5">
                  <div className="flex items-baseline justify-between text-[13px]">
                    <span className="font-semibold text-ink-strong dark:text-white">
                      Omni Channel, BI Dashboard &amp; Brand Portals
                    </span>
                    <span className="text-xs font-mono text-ink-mute dark:text-zinc-500">
                      Apr 2025 — Aug 2026
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1 text-[11px] font-mono text-ink-mute dark:text-zinc-400">
                    <span className="px-1.5 py-0.5 rounded bg-ink/5 dark:bg-white/5">Vue 3</span>
                    <span className="px-1.5 py-0.5 rounded bg-ink/5 dark:bg-white/5">TypeScript</span>
                    <span className="px-1.5 py-0.5 rounded bg-ink/5 dark:bg-white/5">Tailwind CSS</span>
                    <span className="px-1.5 py-0.5 rounded bg-ink/5 dark:bg-white/5">Nuxt</span>
                    <span className="px-1.5 py-0.5 rounded bg-ink/5 dark:bg-white/5">Vite</span>
                  </div>
                  <ul className="text-[12.5px] text-ink-mute dark:text-zinc-400 space-y-1 list-disc list-inside leading-relaxed pt-1">
                    <li>
                      Built and maintained the Omni Channel admin CMS and BI dashboard for data exploration, data lake integration, and ticket views.
                    </li>
                    <li>
                      Built second-brand web properties and CMS using Vue 3 and Nuxt for public pages and a custom Vue admin panel.
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Education & Languages */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-3.5 rounded-lg border border-rule/50 dark:border-white/10 bg-surface-1/30 dark:bg-white/[0.02] space-y-1">
                <h4 className="text-[11px] font-mono uppercase tracking-wider text-ink-faint dark:text-zinc-500">
                  Education
                </h4>
                <div className="text-[13px] font-semibold text-ink-strong dark:text-white">
                  Bachelor of Information Technology
                </div>
                <div className="text-xs text-ink-mute dark:text-zinc-400">
                  Hanoi University of Natural Resources and Environment (2024)
                </div>
              </div>

              <div className="p-3.5 rounded-lg border border-rule/50 dark:border-white/10 bg-surface-1/30 dark:bg-white/[0.02] space-y-1">
                <h4 className="text-[11px] font-mono uppercase tracking-wider text-ink-faint dark:text-zinc-500">
                  Languages
                </h4>
                <div className="text-xs text-ink-strong dark:text-zinc-200">
                  <span className="font-semibold">Vietnamese:</span> Native
                </div>
                <div className="text-xs text-ink-strong dark:text-zinc-200">
                  <span className="font-semibold">English:</span> Working proficiency (business communication)
                </div>
              </div>
            </div>

            {/* Technical Skills Matrix */}
            <div className="space-y-3 pt-2">
              <h4 className="text-[12px] font-mono uppercase tracking-wider text-ink-faint dark:text-zinc-500">
                Technical Skills
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-md bg-ink/[0.03] dark:bg-white/[0.03] border border-rule/40 dark:border-white/10">
                  <span className="font-semibold text-ink-strong dark:text-white block mb-1">
                    Languages &amp; Core:
                  </span>
                  <span className="text-ink-mute dark:text-zinc-400 font-mono text-[11px]">
                    TypeScript, JavaScript (ES6+), HTML5, CSS3/SCSS
                  </span>
                </div>
                <div className="p-2.5 rounded-md bg-ink/[0.03] dark:bg-white/[0.03] border border-rule/40 dark:border-white/10">
                  <span className="font-semibold text-ink-strong dark:text-white block mb-1">
                    Frameworks:
                  </span>
                  <span className="text-ink-mute dark:text-zinc-400 font-mono text-[11px]">
                    ReactJS, Lynx (native), Next.js, Angular, Vue 3, Nuxt
                  </span>
                </div>
                <div className="p-2.5 rounded-md bg-ink/[0.03] dark:bg-white/[0.03] border border-rule/40 dark:border-white/10">
                  <span className="font-semibold text-ink-strong dark:text-white block mb-1">
                    State &amp; Reactive:
                  </span>
                  <span className="text-ink-mute dark:text-zinc-400 font-mono text-[11px]">
                    NgRx, RxJS, Redux, Zustand, RESTful APIs
                  </span>
                </div>
                <div className="p-2.5 rounded-md bg-ink/[0.03] dark:bg-white/[0.03] border border-rule/40 dark:border-white/10">
                  <span className="font-semibold text-ink-strong dark:text-white block mb-1">
                    Tooling &amp; DevOps:
                  </span>
                  <span className="text-ink-mute dark:text-zinc-400 font-mono text-[11px]">
                    Rspack, Vite, PrimeNG, Chart.js, Git, GitLab CI, Docker
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Contact & Action Buttons */}
            <div className="pt-4 border-t border-rule/50 dark:border-white/10 flex flex-wrap items-center gap-2.5">
              <button
                onClick={handleCopyEmail}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-ink dark:bg-white text-white dark:text-black hover:opacity-90 active:scale-95 transition-all flex items-center gap-1.5"
              >
                {copiedEmail ? (
                  <>
                    <svg className="w-3.5 h-3.5" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M2.5 6.2L4.8 8.5L9.5 3.8" />
                    </svg>
                    <span>Copied Email!</span>
                  </>
                ) : (
                  <>
                    <span>✉️ Copy Email</span>
                  </>
                )}
              </button>

              <button
                onClick={handleCopyPhone}
                className="px-3 py-1.5 rounded-lg text-xs font-medium border border-rule/60 dark:border-white/20 hover:bg-ink/[0.04] dark:hover:bg-white/[0.08] active:scale-95 transition-all flex items-center gap-1.5"
              >
                {copiedPhone ? (
                  <>
                    <svg className="w-3.5 h-3.5 text-emerald-500" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M2.5 6.2L4.8 8.5L9.5 3.8" />
                    </svg>
                    <span>Copied 0357643988!</span>
                  </>
                ) : (
                  <>
                    <span>📞 0357643988</span>
                  </>
                )}
              </button>

              <a
                href="https://linkedin.com/in/dawork"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg text-xs font-medium border border-rule/60 dark:border-white/20 hover:bg-ink/[0.04] dark:hover:bg-white/[0.08] active:scale-95 transition-all flex items-center gap-1"
              >
                <span>LinkedIn</span>
                <span className="text-ink-mute dark:text-zinc-500">&rarr;</span>
              </a>

              <a
                href="https://t.me/ducanhnh"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg text-xs font-medium border border-rule/60 dark:border-white/20 hover:bg-ink/[0.04] dark:hover:bg-white/[0.08] active:scale-95 transition-all flex items-center gap-1"
              >
                <span>Telegram</span>
                <span className="text-ink-mute dark:text-zinc-500">&rarr;</span>
              </a>

              <a
                href="https://github.com/nducanh1010"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg text-xs font-medium border border-rule/60 dark:border-white/20 hover:bg-ink/[0.04] dark:hover:bg-white/[0.08] active:scale-95 transition-all flex items-center gap-1"
              >
                <span>GitHub</span>
                <span className="text-ink-mute dark:text-zinc-500">&rarr;</span>
              </a>
            </div>
          </div>
        )}

        {/* TAB 3: INTERESTS (Tạm thời comment out) */}
        {/*
        {activeTab === 'interests' && (
          <div className="space-y-6 max-w-2xl animate-in fade-in duration-200">
            <div className="border-b border-rule/50 dark:border-white/10 pb-4">
              <h2 className="text-base sm:text-lg font-semibold text-ink-strong dark:text-white mb-1">
                Infinite Curiosities (∞)
              </h2>
              <p className="text-xs text-ink-mute dark:text-zinc-400">
                The engineering paradigms, architectures, and habits that define my approach to building software.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-rule/50 dark:border-white/10 bg-surface-1/30 dark:bg-white/[0.02] space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[#f59e0b] text-sm">◆</span>
                  <h4 className="text-[13px] font-semibold text-ink-strong dark:text-white">
                    Native Runtimes &amp; Engine Internals
                  </h4>
                </div>
                <p className="text-xs text-ink-mute dark:text-zinc-400 leading-relaxed">
                  ByteDance Lynx internals, native component hierarchy without DOM overhead, SuperApp mini-app ecosystems, mobile safe-area mechanics, and virtual keyboard avoidance.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-rule/50 dark:border-white/10 bg-surface-1/30 dark:bg-white/[0.02] space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[#f59e0b] text-sm">◆</span>
                  <h4 className="text-[13px] font-semibold text-ink-strong dark:text-white">
                    Reactive Architecture &amp; Telemetry
                  </h4>
                </div>
                <p className="text-xs text-ink-mute dark:text-zinc-400 leading-relaxed">
                  High-frequency alarm streams with RxJS, state machines in NgRx, province-level geographic drill-downs, fault-tolerant telemetry, and shift-scoped KPI monitoring.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-rule/50 dark:border-white/10 bg-surface-1/30 dark:bg-white/[0.02] space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[#f59e0b] text-sm">◆</span>
                  <h4 className="text-[13px] font-semibold text-ink-strong dark:text-white">
                    Modern Tooling &amp; AI Workflows
                  </h4>
                </div>
                <p className="text-xs text-ink-mute dark:text-zinc-400 leading-relaxed">
                  Rspack, Vite, Next.js App Router, agentic development workflows with Claude Code and custom repo-level rules, high-throughput Excel/CSV export workers.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-rule/50 dark:border-white/10 bg-surface-1/30 dark:bg-white/[0.02] space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[#f59e0b] text-sm">◆</span>
                  <h4 className="text-[13px] font-semibold text-ink-strong dark:text-white">
                    Tactile Hardware &amp; Hanoi Rituals
                  </h4>
                </div>
                <p className="text-xs text-ink-mute dark:text-zinc-400 leading-relaxed">
                  Dark Mode OLED contrast, tactile micro-interactions, responsive mobile web design, custom mechanical switches, and specialty pour-over coffee around Hanoi.
                </p>
              </div>
            </div>
          </div>
        )}
        */}
      </div>
    </div>
  );
}
