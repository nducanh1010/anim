'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface Project {
  id: string;
  title: string;
  category: 'Mobile & Web' | 'Enterprise Infra' | 'Data & IoT';
  year: string;
  summary: string;
  role: string;
  image: string;
  link?: string;
  tags: string[];
}

const PROJECTS: Project[] = [
  {
    id: 'miniapp-gds',
    title: 'MyTV SuperApp Mini-App & Portal',
    category: 'Mobile & Web',
    year: '2024',
    summary: 'ByteDance Lynx mini-app suite and unified Next.js webview checkout. Sub-second bundle loads with Rspeedy and atomic Zustand state.',
    role: 'Frontend Engineer',
    image: '/images/1.jpg',
    link: 'https://mytv.com.vn',
    tags: ['Lynx', 'React', 'Next.js', 'Zustand', 'Rspeedy'],
  },
  {
    id: 'nfm-telecom',
    title: 'nFM — Network Fault Management',
    category: 'Enterprise Infra',
    year: '2023',
    summary: 'Mission-critical telecom alarm interface tracking high-volume RAN and Core network alarms across 63 VNPT provinces with real-time NgRx state sync.',
    role: 'Frontend Engineer',
    image: '',
    tags: ['Angular 15', 'NgRx', 'RxJS', 'PrimeNG', 'Chart.js'],
  },
  {
    id: 'bi-dashboard',
    title: 'Omni-channel & BI Dashboard',
    category: 'Data & IoT',
    year: '2023 - 2024',
    summary: 'Multi-channel enterprise dashboard aggregating customer care metrics, ticket SLAs, and call center performance data.',
    role: 'Frontend Engineer',
    image: '/images/2.jpg',
    tags: ['Vue 3', 'Nuxt', 'TypeScript', 'Pinia', 'Tailwind'],
  },
  {
    id: 'ai-camera-web',
    title: 'VNPT AI Camera Portal',
    category: 'Data & IoT',
    year: '2022 - 2023',
    summary: 'Smart edge camera device management console. Integrates RTSP video streams, network configurations, and real-time operational telemetry.',
    role: 'Frontend Engineer',
    image: '',
    tags: ['Vue 3', 'Element Plus', 'Vite', 'RTSP', 'VueUse'],
  },
];

export function WorksView() {
  const [filter, setFilter] = useState<string>('All');

  const categories = ['All', 'Mobile & Web', 'Enterprise Infra', 'Data & IoT'];
  const filteredProjects =
    filter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <div className="flex flex-col gap-6">
      {/* View Header & Filter Bar */}
      <div className="flex items-center justify-between border-b border-rule/50 pb-3 flex-wrap gap-2">
        <div>
          <h2 className="font-display font-semibold text-base text-ink-strong tracking-tight">
            Selected Works
          </h2>
          <p className="text-xs text-ink-mute font-mono">
            {filteredProjects.length} items catalogued
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1 bg-surface-1/60 p-1 rounded-lg border border-rule/40 text-xs font-mono">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-2.5 py-1 rounded-md transition-all duration-fast ${
                filter === cat
                  ? 'bg-surface-0 text-ink-strong shadow-sm font-medium'
                  : 'text-ink-mute hover:text-ink-strong'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredProjects.map((project) => (
          <article
            key={project.id}
            className="group relative flex flex-col rounded-xl overflow-hidden border border-rule/60 bg-surface-1/40 hover:bg-surface-1/80 transition-all duration-fast hover:border-rule hover:shadow-md"
          >
            {/* Image or Blueprint Container */}
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-2/60">
              {project.image ? (
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-medium ease-out-quart group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 400px"
                />
              ) : (
                <div className="absolute inset-0 bg-[#0d1117] flex flex-col justify-between p-4 font-mono select-none border-b border-white/10">
                  <div className="flex items-center justify-between text-[11px] text-white/50">
                    <span className="text-accent font-semibold flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                      INTERNAL SYSTEM SPEC
                    </span>
                    <span className="text-[10px] text-white/40">CLASSIFIED</span>
                  </div>
                  <div className="space-y-1">
                    <div className="text-xs text-white/90 font-medium tracking-tight">
                      Enterprise Telecom &amp; Edge Architecture
                    </div>
                    <div className="text-[10px] text-white/50 leading-relaxed">
                      Interface screenshots omitted for network security compliance.
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-white/40 pt-2 border-t border-white/10">
                    <span>REF: {project.id}</span>
                    <span className="text-ok">CONFIDENTIAL</span>
                  </div>
                </div>
              )}

              <div className="absolute top-2.5 right-2.5 z-10">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-surface-0/85 backdrop-blur-md text-ink-strong border border-rule/40 shadow-sm">
                  {project.category}
                </span>
              </div>
            </div>

            {/* Content Details */}
            <div className="p-4 flex flex-col flex-1 justify-between gap-3">
              <div>
                <div className="flex items-center justify-between text-xs font-mono text-ink-mute mb-1">
                  <span>{project.role}</span>
                  <span>{project.year}</span>
                </div>
                <h3 className="font-display font-semibold text-sm text-ink-strong group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs text-ink-mute leading-relaxed line-clamp-2">
                  {project.summary}
                </p>
              </div>

              {/* Tags & Action */}
              <div className="flex items-center justify-between pt-2 border-t border-rule/30 text-[11px] font-mono">
                <div className="flex items-center gap-1.5 flex-wrap">
                  {project.tags.map((t) => (
                    <span key={t} className="text-ink-faint">
                      #{t}
                    </span>
                  ))}
                </div>

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:underline flex items-center gap-0.5"
                  >
                    view &rarr;
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

