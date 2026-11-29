'use client';

import React, { useState } from 'react';

type TabId = 'about' | 'cv' | 'interests';

interface TabItem {
  id: TabId;
  label: string;
  count: string;
}

const TABS: TabItem[] = [
  { id: 'about', label: 'About me', count: '18' },
  { id: 'cv', label: 'CV', count: '48' },
  { id: 'interests', label: 'Interests', count: '∞' },
];

const CAPABILITIES = [
  'Anything',
  'Creative Direction & Design Engineering',
  'Interactive Web Experiences (React 19, Next.js 15)',
  'Motion Design & Micro-physics (Framer Motion, Spring physics)',
  'GLSL Shaders & WebGL Canvas (Three.js, R3F)',
  'Tactile UI Systems & Apple HIG Guidelines',
  'High-Craft Design Systems (Tailwind CSS, OKLCH)',
  'Fluid & Responsive Layout Architecture',
  'Smooth Scroll & Parallax Experiences (Lenis)',
  'Kinetic Typography & Variable Fonts',
  'Custom Audio & Sound Micro-interactions',
  '60/120fps Performance Optimization',
  'Native Desktop & macOS UI Metaphors',
  'Interactive Spatial Prototyping',
  'Dark Mode & OLED Contrast Architecture',
  'Modern Component Registries (Kokonut UI, Radix)',
  'Technical Writing & Design Philosophy',
  'Real-time Generative Art & Visual Computing',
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

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('ngn.ducanhwork@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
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
            {/* Lead Statement */}
            <p className="text-[14.5px] sm:text-[15.5px] leading-relaxed text-ink-strong dark:text-zinc-100 font-normal tracking-[-0.01em]">
              Creative Developer, Design Engineer, and Interaction Specialist sometimes, but
              honestly, I do way more than that... To put it simply, I bring ideas to life
              through code and motion, crafting tactile digital surfaces and interfaces people
              genuinely love using.
            </p>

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
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-base sm:text-lg font-semibold text-ink-strong dark:text-white">
                  Curriculum Vitae
                </h2>
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Available for collaborations
                </div>
              </div>
              <p className="text-xs text-ink-mute dark:text-zinc-400">
                48 Months of Design Engineering, Creative Production &amp; Frontend Architecture.
              </p>
            </div>

            {/* Experience */}
            <div className="space-y-4">
              <h4 className="text-[12px] font-mono uppercase tracking-wider text-ink-faint dark:text-zinc-500">
                Experience
              </h4>

              <div className="space-y-3">
                <div className="border-l-2 border-[#f59e0b] pl-3.5 py-0.5">
                  <div className="flex items-baseline justify-between text-[13px]">
                    <span className="font-semibold text-ink-strong dark:text-white">
                      Lead Creative Developer &amp; Design Engineer
                    </span>
                    <span className="text-xs font-mono text-ink-mute dark:text-zinc-500">
                      2024 — Present
                    </span>
                  </div>
                  <p className="text-[12.5px] text-ink-mute dark:text-zinc-400 mt-1">
                    Directing interactive web experiences, bespoke spring physics, tactile UI
                    frameworks, and WebGL canvas simulations.
                  </p>
                </div>

                <div className="border-l-2 border-rule/70 dark:border-white/20 pl-3.5 py-0.5">
                  <div className="flex items-baseline justify-between text-[13px]">
                    <span className="font-semibold text-ink-strong dark:text-white">
                      Senior Frontend Engineer
                    </span>
                    <span className="text-xs font-mono text-ink-mute dark:text-zinc-500">
                      2022 — 2024
                    </span>
                  </div>
                  <p className="text-[12.5px] text-ink-mute dark:text-zinc-400 mt-1">
                    Building scalable Next.js architectures, design system component libraries, and
                    60/120fps motion optimization.
                  </p>
                </div>

                <div className="border-l-2 border-rule/70 dark:border-white/20 pl-3.5 py-0.5">
                  <div className="flex items-baseline justify-between text-[13px]">
                    <span className="font-semibold text-ink-strong dark:text-white">
                      Creative Technologist
                    </span>
                    <span className="text-xs font-mono text-ink-mute dark:text-zinc-500">
                      2020 — 2022
                    </span>
                  </div>
                  <p className="text-[12.5px] text-ink-mute dark:text-zinc-400 mt-1">
                    Experimental web typography, Three.js shaders, generative art, and tactile web
                    interfaces.
                  </p>
                </div>
              </div>
            </div>

            {/* Core Stack */}
            <div className="space-y-3 pt-2">
              <h4 className="text-[12px] font-mono uppercase tracking-wider text-ink-faint dark:text-zinc-500">
                Core Technologies
              </h4>
              <div className="flex flex-wrap gap-1.5 text-xs">
                {[
                  'React 19',
                  'Next.js 15',
                  'TypeScript',
                  'Tailwind CSS',
                  'Framer Motion',
                  'Three.js',
                  'GLSL Shaders',
                  'GSAP',
                  'Lenis',
                  'Apple HIG',
                  'OKLCH Colors',
                  'Kokonut UI',
                ].map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-md bg-ink/[0.04] dark:bg-white/[0.06] border border-rule/40 dark:border-white/10 text-ink dark:text-zinc-300 font-mono text-[11px]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Contact Actions */}
            <div className="pt-4 border-t border-rule/50 dark:border-white/10 flex flex-wrap items-center gap-3">
              <button
                onClick={handleCopyEmail}
                className="px-3.5 py-1.5 rounded-lg text-xs font-medium bg-ink dark:bg-white text-white dark:text-black hover:opacity-90 transition-opacity flex items-center gap-1.5"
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
                    <span>Copy Email</span>
                    <span className="text-[11px] opacity-70">ngn.ducanhwork@gmail.com</span>
                  </>
                )}
              </button>

              <a
                href="https://github.com/ducanh"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-lg text-xs font-medium border border-rule/60 dark:border-white/20 hover:bg-ink/[0.04] dark:hover:bg-white/[0.08] transition-colors flex items-center gap-1"
              >
                <span>GitHub</span>
                <span className="text-ink-mute dark:text-zinc-500">&rarr;</span>
              </a>
            </div>
          </div>
        )}

        {/* TAB 3: INTERESTS */}
        {activeTab === 'interests' && (
          <div className="space-y-6 max-w-2xl animate-in fade-in duration-200">
            {/* Header */}
            <div className="border-b border-rule/50 dark:border-white/10 pb-4">
              <h2 className="text-base sm:text-lg font-semibold text-ink-strong dark:text-white mb-1">
                Infinite Curiosities (∞)
              </h2>
              <p className="text-xs text-ink-mute dark:text-zinc-400">
                The disciplines, objects, and obsessions outside the editor that train my taste.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Card 1: Hardware & Tactile Tools */}
              <div className="p-4 rounded-xl border border-rule/50 dark:border-white/10 bg-surface-1/30 dark:bg-white/[0.02] space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[#f59e0b] text-sm">◆</span>
                  <h4 className="text-[13px] font-semibold text-ink-strong dark:text-white">
                    Hardware &amp; Tactility
                  </h4>
                </div>
                <p className="text-xs text-ink-mute dark:text-zinc-400 leading-relaxed">
                  Custom mechanical keyboards (brass weight, lubed tactile switches), Dieter Rams &amp;
                  1960s Braun audio functionalism, Teenage Engineering OP-1, physical dials &amp; rotary
                  encoders.
                </p>
              </div>

              {/* Card 2: Visual Systems & Typography */}
              <div className="p-4 rounded-xl border border-rule/50 dark:border-white/10 bg-surface-1/30 dark:bg-white/[0.02] space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[#f59e0b] text-sm">◆</span>
                  <h4 className="text-[13px] font-semibold text-ink-strong dark:text-white">
                    Visual Systems &amp; Print
                  </h4>
                </div>
                <p className="text-xs text-ink-mute dark:text-zinc-400 leading-relaxed">
                  Swiss Style (International Typographic Style), Josef Müller-Brockmann grid
                  structures, visionOS liquid glass refraction, brutalist editorial print &amp; 35mm
                  monochrome film grain.
                </p>
              </div>

              {/* Card 3: Math & Computation */}
              <div className="p-4 rounded-xl border border-rule/50 dark:border-white/10 bg-surface-1/30 dark:bg-white/[0.02] space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[#f59e0b] text-sm">◆</span>
                  <h4 className="text-[13px] font-semibold text-ink-strong dark:text-white">
                    Math &amp; Graphics
                  </h4>
                </div>
                <p className="text-xs text-ink-mute dark:text-zinc-400 leading-relaxed">
                  Fragment shaders (Raymarching, SDFs), spring-mass-damper physics equations,
                  real-time fluid dynamics on GPU, zero-dependency canvas engines.
                </p>
              </div>

              {/* Card 4: Atmosphere & Rituals */}
              <div className="p-4 rounded-xl border border-rule/50 dark:border-white/10 bg-surface-1/30 dark:bg-white/[0.02] space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[#f59e0b] text-sm">◆</span>
                  <h4 className="text-[13px] font-semibold text-ink-strong dark:text-white">
                    Atmosphere &amp; Rituals
                  </h4>
                </div>
                <p className="text-xs text-ink-mute dark:text-zinc-400 leading-relaxed">
                  Raindrops running down window panes, single-origin V60 pour-over coffee (light
                  roast Ethiopia &amp; Kenya), late-night coding with ambient electronica (Brian Eno,
                  Jon Hopkins).
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
