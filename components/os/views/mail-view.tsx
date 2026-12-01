'use client';

import React, { useState } from 'react';
import AISend, { DraftEmail } from '@/components/kokonutui/ai-send';
import { sendEmailDraft } from '@/lib/emailjs';

export function MailView() {
  const [sentSuccess, setSentSuccess] = useState(false);

  const initialDraft: DraftEmail = {
    from: '',
    toName: 'Duc Anh Nguyen',
    toEmail: 'ngn.ducanhwork@gmail.com',
    subject: 'Project inquiry',
    body: 'Hi Anh,\n\nI saw your portfolio and wanted to ask about working together on a project.\n\nBest,',
  };

  const handleSend = async (draft: DraftEmail) => {
    setSentSuccess(false);
    await sendEmailDraft(draft);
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
            To: <span className="text-accent font-medium">Duc Anh Nguyen (ngn.ducanhwork@gmail.com)</span>
          </p>
        </div>

        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-surface-1 border border-rule/40 text-ink-mute">
          Direct email
        </span>
      </div>

      {/* Kokonut UI AI-Send Component */}
      <div className="flex-1 flex flex-col justify-center max-w-xl mx-auto w-full min-h-0">
        <AISend
          message="Write a quick note below."
          draft={initialDraft}
          undoSeconds={5}
          onSend={handleSend}
          className="w-full "
        />

        {sentSuccess && (
          <div className="mt-3 p-2.5 rounded-lg bg-ok/10 border border-ok/30 text-xs font-mono text-ok text-center">
            Sent to ngn.ducanhwork@gmail.com.
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="mt-3 pt-2.5 border-t border-rule/30 flex items-center justify-between text-[11px] font-mono text-ink-mute shrink-0">
        <span>To ngn.ducanhwork@gmail.com</span>
        <span>Replies within a few hours</span>
      </div>
    </div>
  );
}
