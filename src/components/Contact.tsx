'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { GithubIcon, InstagramIcon, LinkedinIcon, XIcon } from './icons';
import {
  EDITORIAL_EASE,
  SectionFrame,
  SectionIntro,
  sectionItemVariants,
} from '@/components/ui/section-motion';

const EMAIL = 'sudipseth416@gmail.com';
const PHONE = '+91-7439757068';

const socials = [
  {
    name: 'GitHub',
    handle: '@sudipseth416-cmyk',
    href: 'https://github.com/sudipseth416-cmyk',
    icon: GithubIcon,
  },
  {
    name: 'LinkedIn',
    handle: 'sudip-seth-491066325',
    href: 'https://www.linkedin.com/in/sudip-seth-491066325',
    icon: LinkedinIcon,
  },
  {
    name: 'Instagram',
    handle: '@soft_glitch_2007',
    href: 'https://www.instagram.com/soft_glitch_2007?evlk=MXQzd3J3MmFrMGMweg==',
    icon: InstagramIcon,
  },
  {
    name: 'X (Twitter)',
    handle: '@sudip74397',
    href: 'https://x.com/sudip74397',
    icon: XIcon,
  },
];

export default function Contact({ embedded = false }: { embedded?: boolean }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null);
  const idPrefix = embedded ? 'orbit-contact-' : 'page-contact-';

  const handleCopy = async (value: string, type: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(type);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      // Clipboard API unavailable — silent fallback
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;

    confetti({
      particleCount: 120,
      spread: 68,
      origin: { y: 0.6 },
      colors: ['#14b86a', '#06b6d4', '#6366f1', '#f5d90a'],
    });

    const mailtoSubject = encodeURIComponent(form.subject || 'Portfolio Inquiry');
    const mailtoBody = encodeURIComponent(
      `Hello Sudip,\n\nName: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );

    window.location.href = `mailto:${EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`;

    setSubmitted(true);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const inner = (
    <SectionFrame embedded={embedded} className="space-y-8 sm:space-y-10 pb-10">
      <SectionIntro
        embedded={embedded}
        eyebrow="06 · Get in Touch"
        title="Let's Build Together"
        description="Open for frontend internships, AI prototypes, hackathon collaborations, and interesting technical conversations."
      />

      {/* Availability Banner */}
      <motion.div
        variants={sectionItemVariants}
        className="pf-card-static rounded-2xl p-4 sm:p-5 mb-4 flex flex-wrap items-center justify-between gap-3"
      >
        <div className="flex items-center gap-3 min-w-0">
          <span
            className="relative flex h-2.5 w-2.5 shrink-0"
            aria-hidden="true"
          >
            <span
              className="absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping"
              style={{ background: 'var(--sec-accent)' }}
            />
            <span
              className="relative inline-flex h-2.5 w-2.5 rounded-full"
              style={{ background: 'var(--sec-accent)' }}
            />
          </span>
          <div className="min-w-0">
            <div
              className="text-[16px] sm:text-[17px] font-bold tracking-tight"
              style={{ color: 'var(--pf-text)' }}
            >
              Available for collaborations &amp; internships
            </div>
            <div
              className="text-[13px] mt-0.5"
              style={{ color: 'var(--pf-muted)' }}
            >
              Based in Kolkata, India · Usually replies within 24 hours
            </div>
          </div>
        </div>
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-mono uppercase tracking-wider font-semibold"
          style={{
            background: 'var(--sec-soft)',
            color: 'var(--sec-accent)',
            border: '1px solid var(--sec-border)',
          }}
        >
          <MapPin className="h-3 w-3" />
          IST (UTC+5:30)
        </span>
      </motion.div>

      {/* Quick Contact Channels */}
      <motion.div
        variants={sectionItemVariants}
        className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4"
      >
        <div className="pf-card rounded-2xl p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="h-10 w-10 rounded-xl shrink-0 flex items-center justify-center border"
              style={{
                background: 'var(--sec-soft)',
                borderColor: 'var(--sec-border)',
                color: 'var(--sec-accent)',
              }}
            >
              <Mail className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div
                className="text-[10px] font-mono uppercase tracking-wider"
                style={{ color: 'var(--pf-muted)' }}
              >
                Email
              </div>
              <a
                href={`mailto:${EMAIL}`}
                className="block text-[14.5px] font-semibold truncate hover:underline"
                style={{ color: 'var(--pf-text)' }}
              >
                {EMAIL}
              </a>
            </div>
          </div>
          <button
            type="button"
            onClick={() => handleCopy(EMAIL, 'email')}
            aria-label="Copy email address"
            className="h-8 w-8 shrink-0 rounded-lg pf-chip flex items-center justify-center cursor-pointer transition-colors hover:border-[var(--sec-accent)]"
            style={{ color: copied === 'email' ? 'var(--sec-accent)' : 'var(--pf-text-secondary)' }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {copied === 'email' ? (
                <motion.span
                  key="check"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                >
                  <Check className="h-3.5 w-3.5" />
                </motion.span>
              ) : (
                <motion.span
                  key="copy"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                >
                  <Copy className="h-3.5 w-3.5" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>

        <div className="pf-card rounded-2xl p-4 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="h-10 w-10 rounded-xl shrink-0 flex items-center justify-center border"
              style={{
                background: 'var(--sec-soft)',
                borderColor: 'var(--sec-border)',
                color: 'var(--sec-accent)',
              }}
            >
              <Phone className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div
                className="text-[10px] font-mono uppercase tracking-wider"
                style={{ color: 'var(--pf-muted)' }}
              >
                Phone
              </div>
              <a
                href={`tel:${PHONE.replace(/-/g, '')}`}
                className="block text-[14.5px] font-semibold truncate tabular-nums hover:underline"
                style={{ color: 'var(--pf-text)' }}
              >
                {PHONE}
              </a>
            </div>
          </div>
          <button
            type="button"
            onClick={() => handleCopy(PHONE, 'phone')}
            aria-label="Copy phone number"
            className="h-8 w-8 shrink-0 rounded-lg pf-chip flex items-center justify-center cursor-pointer transition-colors hover:border-[var(--sec-accent)]"
            style={{ color: copied === 'phone' ? 'var(--sec-accent)' : 'var(--pf-text-secondary)' }}
          >
            <AnimatePresence mode="wait" initial={false}>
              {copied === 'phone' ? (
                <motion.span
                  key="check"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                >
                  <Check className="h-3.5 w-3.5" />
                </motion.span>
              ) : (
                <motion.span
                  key="copy"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                >
                  <Copy className="h-3.5 w-3.5" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.div>

      {/* Social Links Row */}
      <motion.div
        variants={sectionItemVariants}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mb-5"
      >
        {socials.map((soc) => {
          const Icon = soc.icon;
          return (
            <a
              key={soc.name}
              href={soc.href}
              target="_blank"
              rel="noopener noreferrer"
              className="pf-card rounded-xl px-3.5 py-3 flex items-center justify-between gap-2 group"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Icon className="h-4 w-4 shrink-0" />
                <div className="min-w-0">
                  <div
                    className="text-[12px] font-semibold leading-none"
                    style={{ color: 'var(--pf-text)' }}
                  >
                    {soc.name}
                  </div>
                  <div
                    className="text-[10.5px] truncate mt-1"
                    style={{ color: 'var(--pf-muted)' }}
                  >
                    {soc.handle}
                  </div>
                </div>
              </div>
              <ArrowUpRight
                className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                style={{ color: 'var(--pf-muted)' }}
              />
            </a>
          );
        })}
      </motion.div>

      {/* Message Form */}
      <motion.div
        variants={sectionItemVariants}
        className="pf-card-static rounded-2xl p-5 sm:p-6 relative overflow-hidden"
      >
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              className="py-10 flex flex-col items-center justify-center text-center"
            >
              <div
                className="h-14 w-14 rounded-2xl flex items-center justify-center mb-4 border"
                style={{
                  background: 'var(--sec-soft)',
                  borderColor: 'var(--sec-border)',
                  color: 'var(--sec-accent)',
                }}
              >
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h3
                className="text-lg font-bold tracking-tight mb-1.5"
                style={{ color: 'var(--pf-text)' }}
              >
                Draft Ready to Send
              </h3>
              <p
                className="text-[13px] max-w-sm leading-relaxed mb-5"
                style={{ color: 'var(--pf-text-secondary)' }}
              >
                Your email client has been opened with your message pre-filled. Just hit send to reach Sudip directly.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="rounded-full px-4 py-2 text-xs font-semibold pf-chip cursor-pointer"
                style={{ color: 'var(--pf-text)' }}
              >
                Write another message
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onSubmit={handleSubmit}
              className="flex flex-col gap-4"
            >
              <div className="flex items-center justify-between">
                <h4
                  className="text-xs font-mono uppercase tracking-[0.18em] font-semibold"
                  style={{ color: 'var(--pf-text)' }}
                >
                  Send a Message
                </h4>
                <span
                  className="text-[10px] font-mono"
                  style={{ color: 'var(--pf-muted)' }}
                >
                  * Required
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor={`${idPrefix}name`}
                    className="text-[11px] font-mono"
                    style={{ color: 'var(--pf-muted)' }}
                  >
                    Name *
                  </label>
                  <input
                    type="text"
                    id={`${idPrefix}name`}
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="pf-input rounded-xl px-4 py-3 text-[15px]"
                    placeholder="Your full name"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor={`${idPrefix}email`}
                    className="text-[11px] font-mono"
                    style={{ color: 'var(--pf-muted)' }}
                  >
                    Email *
                  </label>
                  <input
                    type="email"
                    id={`${idPrefix}email`}
                    name="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="pf-input rounded-xl px-4 py-3 text-[15px]"
                    placeholder="you@domain.com"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor={`${idPrefix}subject`}
                  className="text-[11px] font-mono"
                  style={{ color: 'var(--pf-muted)' }}
                >
                  Subject
                </label>
                <input
                  type="text"
                  id={`${idPrefix}subject`}
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className="pf-input rounded-xl px-4 py-3 text-[15px]"
                  placeholder="Internship, project collaboration, or just hello"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor={`${idPrefix}message`}
                  className="text-[11px] font-mono"
                  style={{ color: 'var(--pf-muted)' }}
                >
                  Message *
                </label>
                <textarea
                  id={`${idPrefix}message`}
                  name="message"
                  required
                  rows={embedded ? 3 : 4}
                  value={form.message}
                  onChange={handleChange}
                  className="pf-input rounded-xl px-4 py-3 text-[15px] resize-none"
                  placeholder="Share a quick note about your idea or opportunity..."
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.985 }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl py-3 text-[13px] font-semibold cursor-pointer transition-opacity hover:opacity-95"
                style={{
                  background: 'var(--pf-contrast-bg)',
                  color: 'var(--pf-contrast-fg)',
                }}
              >
                <span>Compose &amp; Send Message</span>
                <Send className="h-3.5 w-3.5" />
              </motion.button>
            </motion.form>
          )}
        </AnimatePresence>
      </motion.div>
    </SectionFrame>
  );

  if (embedded) return inner;

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="mx-auto max-w-5xl px-6 relative z-10">{inner}</div>
    </section>
  );
}
