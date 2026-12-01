'use client';

import React, { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { TerminalHeader } from './terminal/terminal-header';
import { ActionPills } from './terminal/action-pills';
import { ServicesList } from './terminal/services-list';
import { ProjectCards } from './terminal/project-card';
import { ContactCard } from './terminal/contact-card';
import { BlueprintCard } from './terminal/blueprint-card';
import TypewriterTitle from '@/components/kokonutui/type-writer';
import AISend, { DraftEmail } from '@/components/kokonutui/ai-send';
import { sendEmailDraft } from '@/lib/emailjs';
import AIToolCalls, { ToolCallItem } from '@/components/kokonutui/ai-tool-calls';
import AI_Input_Search, { SearchTool, SearchSource } from '@/components/kokonutui/ai-input-search';
import { FileText, Telescope, Globe, Lightbulb } from 'lucide-react';
import {
  ChatMessage,
  INITIAL_GREETING_MESSAGE,
  ProjectBlueprint,
  generateProjectBlueprint,
} from '@/lib/terminal/assistant-engine';

const STORAGE_KEY = 'next_anim:assistant_ui_chat_v3';

const SEARCH_TOOLS: SearchTool[] = [
  {
    id: 'spec',
    label: 'Estimate project',
    hint: 'Scope, tech stack, timeline, and quote',
    icon: FileText,
    color: '#0ea5e9',
    activity: 'Estimating project',
    placeholder: "Describe what you want to build...",
  },
  {
    id: 'services',
    label: 'Services',
    hint: 'Frontend, testing, and API integration',
    icon: Telescope,
    color: '#8b5cf6',
    activity: 'Checking services',
    placeholder: 'Ask about frontend or QA work...',
  },
  {
    id: 'works',
    label: 'Projects',
    hint: 'Three recent builds and deliverables',
    icon: Globe,
    color: '#10b981',
    activity: 'Loading projects',
    placeholder: 'Ask about past work and case studies...',
  },
  {
    id: 'contact',
    label: 'Contact',
    hint: 'Email, Telegram, and GitHub',
    icon: Lightbulb,
    color: '#f97316',
    activity: 'Finding contact details',
    placeholder: 'Ask how to reach Anh directly...',
  },
];

const SEARCH_MODELS = ['anhnd Agent', 'Studio QA Model', 'Spec Planner'];

interface ToolCallsBlockProps {
  blueprint: ProjectBlueprint;
  onSendEmail: (draft: DraftEmail) => void;
  onScrollToBottom: () => void;
}

function ToolCallsBlock({ blueprint, onSendEmail, onScrollToBottom }: ToolCallsBlockProps) {
  const calls: ToolCallItem[] = useMemo(
    () => [
      {
        id: `call-scope-${blueprint.id}`,
        tool: 'analyze_scope',
        running: 'Reviewing project scope...',
        done: 'Scope reviewed',
        detail: blueprint.title,
        result: `${blueprint.deliverables.length} deliverables`,
        duration: 850,
      },
      {
        id: `call-stack-${blueprint.id}`,
        tool: 'evaluate_tech_stack',
        running: 'Checking tech stack and test setup...',
        done: 'Stack selected',
        detail: `${blueprint.skills.frontend.stack[0]} + ${blueprint.skills.qa.stack[0]}`,
        result: 'Stack ready',
        duration: 1050,
      },
      {
        id: `call-effort-${blueprint.id}`,
        tool: 'estimate_timeline_budget',
        running: 'Estimating schedule and milestones...',
        done: 'Schedule estimated',
        detail: `${blueprint.estimate.timeline} · ${blueprint.estimate.effort}`,
        result: blueprint.estimate.timeline,
        duration: 900,
      },
      {
        id: `call-spec-${blueprint.id}`,
        tool: 'generate_project_spec',
        running: 'Writing proposal and email draft...',
        done: 'Proposal ready',
        detail: 'Email draft ready to review and send',
        result: 'Draft ready',
        duration: 750,
      },
    ],
    [blueprint]
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      onScrollToBottom();
    }, 1200);
    const timer2 = setTimeout(() => {
      onScrollToBottom();
    }, 3800);
    return () => {
      clearTimeout(timer);
      clearTimeout(timer2);
    };
  }, [onScrollToBottom]);

  return (
    <div className="w-full max-w-2xl space-y-4">
      <AIToolCalls
        className="w-full max-w-2xl"
        calls={calls}
        answer={
          <div className="w-full space-y-4 pt-1">
            <BlueprintCard blueprint={blueprint} />
            <div className="space-y-1.5 pt-1">
              <div className="text-[10px] font-mono uppercase tracking-wider text-ink-faint dark:text-neutral-500 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" />
                Review and send proposal:
              </div>
              <AISend
                draft={blueprint.emailDraft}
                onSend={onSendEmail}
                undoSeconds={5}
                message="Here is your proposal draft. Edit anything in place before sending:"
              />
            </div>
          </div>
        }
      />
    </div>
  );
}

export function TerminalView() {
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_GREETING_MESSAGE]);

  const bottomRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Rehydrate conversation from sessionStorage on mount
  useEffect(() => {
    try {
      const savedMessages = window.sessionStorage.getItem(STORAGE_KEY);
      if (savedMessages) {
        const parsed = JSON.parse(savedMessages);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  // Sync to sessionStorage
  useEffect(() => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // ignore
    }
  }, [messages]);

  // Smooth scroll to bottom of internal chat container ONLY (never scrolls window/body)
  const scrollToBottom = useCallback(() => {
    setTimeout(() => {
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTo({
          top: scrollContainerRef.current.scrollHeight,
          behavior: 'smooth',
        });
      }
    }, 60);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  // Add a user message
  const addUserMessage = (text: string) => {
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: Date.now(),
    };
    setMessages((prev) => [...prev, userMsg]);
    return userMsg;
  };

  // Add a bot message
  const addBotMessage = (
    text: string,
    type: ChatMessage['type'] = 'text',
    data?: unknown
  ) => {
    const botMsg: ChatMessage = {
      id: `bot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sender: 'bot',
      text,
      type,
      data,
      timestamp: Date.now(),
    };
    setMessages((prev) => [...prev, botMsg]);
    return botMsg;
  };

  // Run 1-Click AI Spec Generation
  const executePromptSpec = (promptText: string) => {
    addUserMessage(promptText);

    setTimeout(() => {
      const blueprint = generateProjectBlueprint(promptText);
      addBotMessage(
        'Looking at requirements and building a project plan:',
        'ai-tool-calls',
        blueprint
      );
    }, 180);
  };

  // Handle Intent triggered by Action Pills or Commands
  const handleIntent = (intent: string) => {
    switch (intent) {
      case 'spec':
      case 'brief':
      case 'quote':
        addUserMessage('Estimate a project');
        setTimeout(() => {
          addBotMessage(
            'Tell me what you are building, or pick an example below. I will break down the stack, timeline, and cost estimate:',
            'quick-pills'
          );
        }, 150);
        break;

      case 'services':
        addUserMessage('View services');
        setTimeout(() => {
          addBotMessage(
            'Here are the three areas Anh takes on. Which one fits what you need?',
            'services'
          );
        }, 150);
        break;

      case 'works':
      case 'projects':
        addUserMessage('View recent projects');
        setTimeout(() => {
          addBotMessage(
            'Three recent projects, what went into them, and how they turned out:',
            'projects'
          );
        }, 150);
        break;

      case 'contact':
        addUserMessage('Contact Anh');
        setTimeout(() => {
          addBotMessage(
            'Here is how to reach Anh directly:',
            'contact-card'
          );
        }, 150);
        break;

      case 'clear':
        handleReset();
        break;

      default:
        break;
    }
  };

  // Reset chat
  const handleReset = () => {
    setMessages([INITIAL_GREETING_MESSAGE]);
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  // Handle Submission from Kokonut UI AI_Input_Search
  const handleSearchSubmit = async (
    query: string,
    options: {
      tool: SearchTool | null;
      model: string;
      files: File[];
      signal: AbortSignal;
      onSource: (source: SearchSource) => void;
    }
  ) => {
    const raw = query.trim();
    if (!raw) return;

    options.onSource({
      domain: 'anhnd.studio',
      title: 'Studio disciplines and testing setup',
      color: '#0ea5e9',
    });
    options.onSource({
      domain: 'github.com/ducanh',
      title: 'Repositories and code samples',
      color: '#8b5cf6',
    });

    const toolId = options.tool?.id;

    if (toolId === 'services') {
      handleIntent('services');
      return;
    }

    if (toolId === 'works') {
      handleIntent('works');
      return;
    }

    if (toolId === 'contact') {
      handleIntent('contact');
      return;
    }

    const lower = raw.toLowerCase();
    if (lower.startsWith('/')) {
      const cmd = lower.replace('/', '').trim();
      if (cmd === 'spec' || cmd === 'brief' || cmd === 'quote') return handleIntent('spec');
      if (cmd === 'services' || cmd === 'service') return handleIntent('services');
      if (cmd === 'works' || cmd === 'projects' || cmd === 'project') return handleIntent('works');
      if (cmd === 'contact') return handleIntent('contact');
      if (cmd === 'clear') return handleIntent('clear');
    }

    executePromptSpec(raw);
  };

  // Handle final send from @kokonutui/ai-send
  const handleSendBrief = async (draft: DraftEmail) => {
    await sendEmailDraft(draft);

    addBotMessage(
      `Brief sent to Anh at ngn.ducanhwork@gmail.com.\n\n• Subject: ${draft.subject}\n• From: ${draft.from}\n\nHe usually reviews new inquiries and replies within a few hours.`
    );
  };

  return (
    <div className="flex flex-col h-full w-full bg-surface-0 dark:bg-[#121316] text-ink dark:text-neutral-100 font-sans select-text overflow-hidden transition-colors duration-200">
      {/* Thread Header */}
      <div className="px-5 pt-3.5 shrink-0 bg-surface-0/60 dark:bg-[#121316]/60 backdrop-blur-md">
        <TerminalHeader onReset={handleReset} />
      </div>

      {/* Scrollable Chat Viewport */}
      <div
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto px-5 py-4 space-y-5 scroll-smooth"
      >
        <div className="max-w-3xl mx-auto space-y-5">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            const isInitialGreeting = msg.id === 'msg-welcome';

            if (isUser) {
              return (
                <div key={msg.id} className="flex justify-end">
                  <div className="bg-surface-1 dark:bg-white/[0.08] text-ink-strong dark:text-white px-4 py-2.5 rounded-2xl rounded-tr-xs border border-rule/70 dark:border-white/10 max-w-lg text-[13px] font-sans shadow-xs">
                    {msg.text}
                  </div>
                </div>
              );
            }

            return (
              <div key={msg.id} className="flex items-start gap-3">
                {/* Assistant Avatar Badge */}
                <div className="w-6 h-6 rounded-lg bg-surface-1 dark:bg-white/10 border border-rule/80 dark:border-white/10 flex items-center justify-center font-mono text-[11px] font-semibold text-ink-strong dark:text-white shrink-0 mt-0.5 shadow-xs">
                  A
                </div>

                {/* Assistant Message Body */}
                <div className="flex-1 min-w-0 space-y-2">
                  {isInitialGreeting ? (
                    <div className="space-y-1">
                      <p className="text-xs text-ink-mute dark:text-neutral-400 font-sans">
                        Hi, I&apos;m Anh&apos;s assistant.
                      </p>
                      <div className="pt-0.5">
                        <TypewriterTitle
                          sequences={[
                            { text: 'What are you building?', deleteAfter: false },
                          ]}
                          typingSpeed={20}
                          autoLoop={false}
                          as="div"
                          className="w-full inline-block"
                          textClassName="text-base font-sans text-ink-strong dark:text-white font-semibold tracking-tight"
                        />
                      </div>
                    </div>
                  ) : msg.text ? (
                    <div className="text-[13px] leading-relaxed whitespace-pre-line font-sans text-ink/90 dark:text-neutral-200">
                      {msg.text}
                    </div>
                  ) : null}

                  {/* Rich Generative UI Payloads */}
                  {msg.type === 'quick-pills' && (
                    <ActionPills
                      onSelect={handleIntent}
                      onRunPrompt={executePromptSpec}
                    />
                  )}

                  {msg.type === 'services' && (
                    <ServicesList onStartBrief={() => handleIntent('spec')} />
                  )}

                  {msg.type === 'projects' && (
                    <ProjectCards onStartBrief={() => handleIntent('spec')} />
                  )}

                  {msg.type === 'contact-card' && (
                    <ContactCard />
                  )}

                  {msg.type === 'ai-tool-calls' && msg.data ? (
                    <ToolCallsBlock
                      blueprint={msg.data as ProjectBlueprint}
                      onSendEmail={handleSendBrief}
                      onScrollToBottom={scrollToBottom}
                    />
                  ) : null}
                </div>
              </div>
            );
          })}
          <div ref={bottomRef} className="h-4" />
        </div>
      </div>

      {/* Floating / Docked Composer */}
      <div className="shrink-0 px-5 py-2.5 border-t border-rule/60 dark:border-white/10 bg-surface-0/80 dark:bg-[#121316]/80 backdrop-blur-xl">
        <div className="max-w-3xl mx-auto">
          <AI_Input_Search
            tools={SEARCH_TOOLS}
            defaultTool="spec"
            models={SEARCH_MODELS}
            defaultModel="anhnd Agent"
            placeholder="Describe what you want to build, or pick an option..."
            onSearch={handleSearchSubmit}
            className="w-full max-w-2xl py-0"
          />
        </div>
      </div>
    </div>
  );
}
