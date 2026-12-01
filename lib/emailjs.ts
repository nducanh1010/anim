import emailjs from '@emailjs/browser';
import type { DraftEmail } from '@/components/kokonutui/ai-send';

const EMAILJS_SERVICE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'service_s0mlxin';
const EMAILJS_TEMPLATE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'template_k035atg';
const EMAILJS_PUBLIC_KEY =
  process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'JVhKLPQtota9JVP6e';

/** Send a composed email draft through the configured EmailJS template. */
export async function sendEmailDraft(draft: DraftEmail): Promise<void> {
  try {
    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        to_name: draft.toName,
        to_email: draft.toEmail,
        from_email: draft.from,
        reply_to: draft.from,
        subject: draft.subject,
        message: draft.body,
      },
      {
        publicKey: EMAILJS_PUBLIC_KEY,
      }
    );
  } catch (err: unknown) {
    if (err instanceof Error) {
      throw err;
    }
    const text =
      typeof err === 'object' &&
      err !== null &&
      'text' in err &&
      typeof err.text === 'string' &&
      err.text.trim()
        ? err.text
        : "It didn't send. Try again.";
    throw new Error(text);
  }
}
