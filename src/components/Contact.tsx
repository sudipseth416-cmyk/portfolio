'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Power,
  Send,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  WhatsappIcon,
  XIcon,
} from './icons';
import LampPullStage, {
  LAMP_THEMES,
  type LampColorTheme,
  type LampMood,
} from '@/components/ui/lamp-pull-stage';
import { EDITORIAL_EASE, SectionFrame } from '@/components/ui/section-motion';

const EMAIL = 'sudipseth416@gmail.com';
const WHATSAPP = '919330019587';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const socials = [
  {
    name: 'WhatsApp',
    href: `https://wa.me/${WHATSAPP}`,
    icon: WhatsappIcon,
  },
  {
    name: 'GitHub',
    href: 'https://github.com/sudipseth416-cmyk',
    icon: GithubIcon,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/sudip-seth-491066325',
    icon: LinkedinIcon,
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/soft_glitch_2007?evlk=MXQzd3J3MmFrMGMweg==',
    icon: InstagramIcon,
  },
  {
    name: 'X',
    href: 'https://x.com/sudip74397',
    icon: XIcon,
  },
];

export default function Contact({ embedded = false }: { embedded?: boolean }) {
  const [lampOn, setLampOn] = useState(false);
  const [lampTheme, setLampTheme] = useState<LampColorTheme>(LAMP_THEMES[0]); // Warm Light default
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [emailTouched, setEmailTouched] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const idPrefix = embedded ? 'orbit-contact-' : 'page-contact-';

  const emailInvalid =
    emailTouched && form.email.trim().length > 0 && !EMAIL_RE.test(form.email.trim());
  const emailValid = form.email.trim().length > 0 && EMAIL_RE.test(form.email.trim());

  const mood: LampMood = !lampOn
    ? 'sleep'
    : submitted
      ? 'sent'
      : formError || emailInvalid
        ? 'error'
        : emailValid && form.name.trim().length >= 2
          ? 'ok'
          : 'idle';

  const activeAccent = mood === 'error' && lampOn ? '#ef4444' : lampTheme.glow;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Clipboard API unavailable — silent fallback
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (formError) setFormError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setFormError('Please fill in your name, email, and message.');
      return;
    }
    if (!EMAIL_RE.test(form.email.trim())) {
      setEmailTouched(true);
      setFormError('Please enter a valid email address.');
      return;
    }

    confetti({
      particleCount: 120,
      spread: 72,
      origin: { y: 0.6 },
      colors: [lampTheme.glow, '#fcd34d', '#14b86a', '#38bdf8'],
    });

    const mailtoSubject = encodeURIComponent(form.subject || 'Portfolio Inquiry');
    const mailtoBody = encodeURIComponent(
      `Hello Sudip,\n\nName: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );

    window.location.href = `mailto:${EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`;

    setSubmitted(true);
    setFormError(null);
    setForm({ name: '', email: '', subject: '', message: '' });
    setEmailTouched(false);
  };

  const inner = (
    <SectionFrame embedded={embedded} className="pb-8">
      <AnimatePresence mode="wait" initial={false}>
        {!lampOn ? (
          /* DARK ROOM INITIAL STATE: ONLY THE LAMP & PULL COMMAND */
          <motion.div
            key="dark-lamp-only"
            data-frameless="true"
            data-dark-room="true"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94, filter: 'blur(4px)' }}
            transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
            className="w-full flex items-center justify-center min-h-[60vh] sm:min-h-[66vh]"
          >
            <LampPullStage
              isOn={false}
              mood="sleep"
              theme={lampTheme}
              heroOnly
              onToggle={() => {
                setLampOn(true);
                setFormError(null);
              }}
              onThemeChange={(nextTheme) => {
                setLampTheme(nextTheme);
                setLampOn(true);
              }}
            />
          </motion.div>
        ) : (
          /* LIT VIEW: ONLY THE ILLUMINATED CONTACT FORM + COMPACT LIGHT OFF BUTTON */
          <motion.div
            key="lit-contact-studio"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
            className="w-full max-w-3xl mx-auto space-y-4"
          >
            {/* Illuminated Message Form Card */}
            <div
              className="relative rounded-3xl border overflow-hidden p-5 sm:p-7 lg:p-8 flex flex-col justify-between"
              style={{
                background: `radial-gradient(ellipse 92% 72% at 8% 0%, ${activeAccent}1d 0%, var(--pf-surface) 58%)`,
                borderColor: `${activeAccent}58`,
                boxShadow: `0 28px 68px -30px ${activeAccent}75`,
              }}
            >
              <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                <div>
                  <div
                    className="inline-flex items-center gap-2 text-[10.5px] font-mono uppercase tracking-[0.2em] font-semibold mb-1.5"
                    style={{ color: activeAccent }}
                  >
                    <span
                      className="h-2 w-2 rounded-full animate-pulse"
                      style={{ background: activeAccent }}
                    />
                    <span>Available for Internships &amp; Projects</span>
                  </div>
                  <h3
                    className="font-display text-[24px] sm:text-[28px] font-extrabold tracking-[-0.03em] leading-tight"
                    style={{ color: 'var(--pf-text)' }}
                  >
                    Let&apos;s Build Something Great
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className="hidden sm:inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10.5px] font-mono uppercase tracking-wider font-semibold"
                    style={{
                      background: `${activeAccent}1c`,
                      color: activeAccent,
                      border: `1px solid ${activeAccent}45`,
                    }}
                  >
                    <MapPin className="h-3 w-3" />
                    Kolkata · IST
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setLampOn(false);
                      setFormError(null);
                    }}
                    title="Turn light off"
                    aria-label="Turn light off"
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-mono font-semibold cursor-pointer transition-colors hover:bg-white/15"
                    style={{
                      background: 'var(--pf-chip-bg)',
                      border: '1px solid var(--pf-border-strong)',
                      color: 'var(--pf-text-secondary)',
                    }}
                  >
                    <Power className="h-3.5 w-3.5" style={{ color: activeAccent }} />
                    <span>Light Off</span>
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                    className="py-10 flex flex-col items-center justify-center text-center"
                  >
                    <div
                      className="h-14 w-14 rounded-2xl flex items-center justify-center mb-4 border"
                      style={{
                        background: `${lampTheme.glow}1f`,
                        borderColor: `${lampTheme.glow}55`,
                        color: lampTheme.glow,
                      }}
                    >
                      <CheckCircle2 className="h-7 w-7" />
                    </div>
                    <h4
                      className="text-xl font-bold tracking-tight mb-1.5"
                      style={{ color: 'var(--pf-text)' }}
                    >
                      Draft Ready to Send!
                    </h4>
                    <p
                      className="text-[13.5px] max-w-sm leading-relaxed mb-5"
                      style={{ color: 'var(--pf-text-secondary)' }}
                    >
                      Your email app opened with your message pre-filled. Hit send to reach Sudip directly.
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
                    onSubmit={handleSubmit}
                    noValidate
                    className="flex flex-col gap-3.5"
                  >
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
                          className="pf-input rounded-xl px-4 py-2.5 text-[14.5px]"
                          placeholder="Your full name"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor={`${idPrefix}email`}
                          className="text-[11px] font-mono"
                          style={{
                            color: emailInvalid
                              ? '#f87171'
                              : emailValid
                                ? lampTheme.glow
                                : 'var(--pf-muted)',
                          }}
                        >
                          Email *{emailInvalid ? ' · invalid' : emailValid ? ' · looks good' : ''}
                        </label>
                        <input
                          type="email"
                          id={`${idPrefix}email`}
                          name="email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          onBlur={() => setEmailTouched(true)}
                          className="pf-input rounded-xl px-4 py-2.5 text-[14.5px]"
                          style={
                            emailInvalid
                              ? { borderColor: '#ef4444' }
                              : emailValid
                                ? { borderColor: `${lampTheme.glow}90` }
                                : undefined
                          }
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
                        className="pf-input rounded-xl px-4 py-2.5 text-[14.5px]"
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
                        className="pf-input rounded-xl px-4 py-2.5 text-[14.5px] resize-none min-h-[92px]"
                        placeholder="Share a quick note about your idea or opportunity..."
                      />
                    </div>

                    {formError && (
                      <p
                        role="alert"
                        className="text-[12px] font-mono font-medium"
                        style={{ color: '#f87171' }}
                      >
                        {formError}
                      </p>
                    )}

                    <motion.button
                      type="submit"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.985 }}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl py-3 text-[13.5px] font-semibold cursor-pointer transition-all"
                      style={{
                        background: lampTheme.glow,
                        color: '#0b0803',
                        boxShadow: `0 12px 30px -14px ${lampTheme.glow}`,
                      }}
                    >
                      <span>Compose &amp; Send Message</span>
                      <Send className="h-4 w-4" />
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>

            {/* Single compact horizontal row for all profiles & quick email */}
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[12px] font-medium pf-chip cursor-pointer transition-colors hover:border-[var(--sec-accent)]"
                style={{ color: copiedEmail ? activeAccent : 'var(--pf-text)' }}
              >
                {copiedEmail ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Mail className="h-3.5 w-3.5" style={{ color: activeAccent }} />
                )}
                <span>{copiedEmail ? 'Email copied!' : EMAIL}</span>
                {!copiedEmail && <Copy className="h-3 w-3 opacity-60" />}
              </button>

              {socials.map((soc) => {
                const Icon = soc.icon;
                return (
                  <a
                    key={soc.name}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-semibold pf-chip transition-colors hover:border-[var(--sec-accent)]"
                    style={{ color: 'var(--pf-text)' }}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{soc.name}</span>
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionFrame>
  );

  if (embedded) return inner;

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 relative z-10">{inner}</div>
    </section>
  );
}
