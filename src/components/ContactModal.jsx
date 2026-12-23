import { useState } from 'react';
import { Check, Copy, Mail, MessageCircle, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function ContactModal({ open, onClose }) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  if (!open) return null;

  const whatsappDigits = PROFILE.phone.replace(/\D/g, '');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = encodeURIComponent(
      `Hi Janani, I'm ${name || 'a visitor'}.\n\n${message}`
    );
    window.open(
      `https://wa.me/${whatsappDigits}?text=${text}`,
      '_blank',
      'noopener,noreferrer'
    );
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl border border-ink-15 bg-paper p-6 sm:p-8 text-ink shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close contact dialog"
          className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-ink-15 hover:bg-ink/5 transition"
        >
          <X size={16} />
        </button>

        <span className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-accent">
          Get in Touch
        </span>
        <h3 className="mt-2 font-display text-3xl font-bold">Start a conversation</h3>
        <p className="mt-1 text-sm text-muted">
          Based in {PROFILE.location}. Message me directly on WhatsApp for roles &amp; project
          opportunities.
        </p>

        <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-ink-15 bg-ink/[0.03] px-4 py-3">
          <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium truncate">
            <Mail size={15} className="shrink-0 text-accent" />
            {PROFILE.email}
          </span>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-paper"
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="block text-[0.68rem] font-bold uppercase tracking-[0.16em] text-muted">
              Your Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Karthik R."
              className="mt-1.5 w-full rounded-lg border border-ink-15 bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-ink"
            />
          </div>

          <div>
            <label className="block text-[0.68rem] font-bold uppercase tracking-[0.16em] text-muted">
              Share your thoughts
            </label>
            <textarea
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share your project idea, role, or anything you'd like to discuss..."
              className="mt-1.5 w-full rounded-lg border border-ink-15 bg-transparent px-3.5 py-2.5 text-sm outline-none focus:border-ink resize-none"
            />
          </div>

          <button type="submit" className="cta w-full justify-center">
            <MessageCircle size={16} />
            <span>Message on WhatsApp →</span>
          </button>
        </form>
      </div>
    </div>
  );
}
