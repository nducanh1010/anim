'use client';

import React, { useState } from 'react';
import AISend, { DraftEmail } from '@/components/kokonutui/ai-send';

export function MailView() {
  const [sentSuccess, setSentSuccess] = useState(false);

  const initialDraft: DraftEmail = {
    from: '',
    toName: 'Nguyễn Đức Anh',
    toEmail: 'ngn.ducanhwork@gmail.com',
    subject: 'Project Inquiry & Collaboration',
    body: 'Hi Duc Anh,\n\nI was reviewing your portfolio and wanted to reach out regarding a potential frontend engineering project / collaboration.\n\nBest regards,',
  };

  const handleSend = async (draft: DraftEmail) => {
    // Simulated send with promise delay
    await new Promise((resolve) => setTimeout(resolve, 1400));
    setSentSuccess(true);
  };

  return (
    <div className="flex flex-col h-full bg-surface-0 select-none overflow-y-auto p-4 sm:p-5">
      {/* Mail Window Header */}
      <div className="flex items-center justify-between border-b border-rule/40 pb-2.5 mb-3 shrink-0">
        <div>
          <h2 className="text-base font-sans font-semibold tracking-tight text-ink-strong">
            New Message
          </h2>
          <p className="text-xs font-mono text-ink-mute">
            To: <span className="text-accent font-medium">Nguyễn Đức Anh (ngn.ducanhwork@gmail.com)</span>
          </p>
        </div>

        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-surface-1 border border-rule/40 text-ink-mute">
          Direct Dispatch
        </span>
      </div>

      {/* Kokonut UI AI-Send Component */}
      <div className="flex-1 flex flex-col justify-center max-w-xl mx-auto w-full min-h-0">
        <AISend
          message="Send a note directly to my inbox."
          draft={initialDraft}
          undoSeconds={5}
          onSend={handleSend}
          className="w-full shadow-md"
        />

        {sentSuccess && (
          <div className="mt-3 p-2.5 rounded-lg bg-ok/10 border border-ok/30 text-xs font-mono text-ok text-center">
            ✓ Message dispatched successfully to ngn.ducanhwork@gmail.com
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="mt-3 pt-2.5 border-t border-rule/30 flex items-center justify-between text-[11px] font-mono text-ink-mute shrink-0">
        <span>Channel: Direct Delivery</span>
        <span>Response: Fast</span>
      </div>
    </div>
  );
}
