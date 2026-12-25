'use client';

import { useState, useEffect, useRef, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import {
  X,
  Send,
  User,
  RotateCcw,
  ArrowUpRight,
  Download,
  Compass,
} from 'lucide-react';
import {
  getBabaResponse,
  INITIAL_PRESETS,
  type AssistantAction,
} from '@/lib/assistantKnowledge';

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  actions?: AssistantAction[];
  suggestions?: string[];
}

const WELCOME_MESSAGE: Message = {
  id: 'welcome',
  sender: 'bot',
  text: "Namaste! 🙏 I'm **Tech Baba**, Sudip Seth's portfolio guide. Ask me anything about his **8 projects**, **11 hackathon & leadership honors**, **skills**, **The Ornen Creature agency**, or **how to connect**!",
  actions: [
    { label: 'Explore Projects', type: 'section', target: 'projects' },
    { label: 'Download CV', type: 'download', target: '/resume.pdf' },
  ],
  suggestions: INITIAL_PRESETS,
};

const BABA_LOGO = '/baba-assistant-logo.jpg';

/** Parses inline **bold**, _italic_, `code`, and [label](url) safely into React nodes. */
function renderInlineMarkdown(text: string): ReactNode[] {
  const tokenRegex = /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|`[^`]+`|_[^_]+_)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    const linkMatch = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      const isDownload = href === '/resume.pdf';
      const isExternal = href.startsWith('http');
      return (
        <a
          key={idx}
          href={href}
          download={isDownload ? 'Sudip-Seth-CV.pdf' : undefined}
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          className="text-amber-300 underline decoration-amber-400/50 underline-offset-2 font-semibold hover:text-cyan-300 transition-colors"
        >
          {label}
        </a>
      );
    }

    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="text-amber-200 font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 rounded bg-white/10 text-cyan-300 font-mono text-[10.5px]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    if (part.startsWith('_') && part.endsWith('_') && part.length > 2) {
      return (
        <em key={idx} className="text-slate-300 italic">
          {part.slice(1, -1)}
        </em>
      );
    }

    return <span key={idx}>{part}</span>;
  });
}

function BabaAvatar({ size = 28, ring = true }: { size?: number; ring?: boolean }) {
  return (
    <div
      className={`relative rounded-full overflow-hidden shrink-0 bg-[#0b0f19] ${
        ring ? 'ring-1 ring-amber-400/60 shadow-[0_0_12px_rgba(245,158,11,0.28)]' : ''
      }`}
      style={{ width: size, height: size }}
    >
      <Image
        src={BABA_LOGO}
        alt="Tech Baba assistant logo"
        fill
        sizes={`${size}px`}
        className="object-cover object-top"
      />
    </div>
  );
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const scrollRef = useRef<HTMLDivElement>(null);
  const replyTimerRef = useRef<number | null>(null);
  const msgIdRef = useRef(0);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) window.clearTimeout(replyTimerRef.current);
    };
  }, []);

  const runAction = (action: AssistantAction) => {
    if (action.type === 'section') {
      const targetEl = document.getElementById(action.target);
      if (targetEl) {
        const y = targetEl.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({ top: y, behavior: 'smooth' });
      } else {
        window.dispatchEvent(new CustomEvent('orbit:open-section', { detail: action.target }));
      }
      if (window.innerWidth < 640) setIsOpen(false);
      return;
    }

    if (action.type === 'download') {
      const link = document.createElement('a');
      link.href = action.target;
      link.download = 'Sudip-Seth-CV.pdf';
      link.click();
      return;
    }

    window.open(action.target, '_blank', 'noopener,noreferrer');
  };

  const handleSend = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isTyping) return;

    msgIdRef.current += 1;
    const userMsgId = `u-${msgIdRef.current}`;
    const userMsg: Message = {
      id: userMsgId,
      sender: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    replyTimerRef.current = window.setTimeout(() => {
      const reply = getBabaResponse(trimmed);
      msgIdRef.current += 1;
      const botMsgId = `b-${msgIdRef.current}`;
      setMessages((prev) => [
        ...prev,
        {
          id: botMsgId,
          sender: 'bot',
          text: reply.text,
          actions: reply.actions,
          suggestions: reply.suggestions,
        },
      ]);
      setIsTyping(false);
    }, 520);
  };

  const handleReset = () => {
    if (replyTimerRef.current) window.clearTimeout(replyTimerRef.current);
    setIsTyping(false);
    setMessages([WELCOME_MESSAGE]);
  };

  const toggleOpen = () => {
    setIsOpen((prev) => !prev);
    setShowHint(false);
  };

  const latestBotMessage = [...messages].reverse().find((m) => m.sender === 'bot');
  const activeSuggestions = !isTyping ? latestBotMessage?.suggestions : undefined;

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5">
      {/* Chat Window Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="Tech Baba — Sudip's Portfolio Assistant"
            className="w-[calc(100vw-2.5rem)] sm:w-[400px] h-[540px] max-h-[calc(100svh-7rem)] rounded-3xl flex flex-col justify-between overflow-hidden shadow-[0_24px_70px_-16px_rgba(0,0,0,0.85)] border border-amber-400/20 bg-[#080c16]/95 backdrop-blur-xl"
          >
            {/* Header */}
            <div className="px-4 py-3.5 border-b border-white/10 flex items-center justify-between bg-gradient-to-r from-amber-500/10 via-[#0d1324] to-cyan-500/10">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative">
                  <BabaAvatar size={40} />
                  <span
                    className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-[#080c16]"
                    title="Online"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h4 className="text-sm font-bold text-white leading-tight truncate">
                      Tech Baba
                    </h4>
                    <span className="rounded-full bg-amber-400/15 border border-amber-400/35 px-1.5 py-0.5 text-[9px] font-mono font-semibold uppercase tracking-wider text-amber-300">
                      AI Guide
                    </span>
                  </div>
                  <span className="text-[11px] text-cyan-300/90 font-medium block truncate">
                    Sudip Seth&apos;s Portfolio Assistant
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handleReset}
                  title="Reset conversation"
                  aria-label="Reset conversation"
                  className="p-2 rounded-full text-slate-400 hover:text-amber-300 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title="Close assistant"
                  aria-label="Close assistant"
                  className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Chat Body Logs */}
            <div
              ref={scrollRef}
              data-lenis-prevent
              onWheel={(e) => e.stopPropagation()}
              className="flex-1 p-4 overflow-y-auto space-y-4 text-sm scroll-smooth"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col gap-1.5 ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`flex gap-2.5 max-w-[92%] ${
                      msg.sender === 'user' ? 'flex-row-reverse' : ''
                    }`}
                  >
                    {msg.sender === 'user' ? (
                      <div className="h-7 w-7 rounded-full shrink-0 flex items-center justify-center bg-indigo-500/90 text-white ring-1 ring-white/15">
                        <User className="h-3.5 w-3.5" />
                      </div>
                    ) : (
                      <BabaAvatar size={30} />
                    )}

                    <div
                      className={`px-3.5 py-2.5 rounded-2xl leading-relaxed text-[12px] ${
                        msg.sender === 'user'
                          ? 'bg-gradient-to-br from-indigo-600 to-cyan-600 text-white rounded-tr-sm shadow-md'
                          : 'bg-white/[0.06] border border-white/10 text-slate-200 rounded-tl-sm'
                      }`}
                    >
                      {msg.text.split('\n').map((line, lIdx) => {
                        if (!line.trim()) {
                          return <div key={lIdx} className="h-1.5" />;
                        }
                        const isBullet = line.startsWith('- ');
                        const content = isBullet ? line.slice(2) : line;
                        return (
                          <p
                            key={lIdx}
                            className={`mb-1 last:mb-0 ${isBullet ? 'flex gap-1.5 items-start' : ''}`}
                          >
                            {isBullet && (
                              <span className="text-amber-400 font-bold shrink-0 leading-[1.4]">
                                •
                              </span>
                            )}
                            <span>{renderInlineMarkdown(content)}</span>
                          </p>
                        );
                      })}
                    </div>
                  </div>

                  {/* Action Buttons for bot responses */}
                  {msg.sender === 'bot' && msg.actions && msg.actions.length > 0 && (
                    <div className="pl-10 flex flex-wrap gap-1.5">
                      {msg.actions.map((act) => (
                        <button
                          key={`${msg.id}-${act.label}`}
                          type="button"
                          onClick={() => runAction(act)}
                          className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10.5px] font-semibold bg-amber-400/12 border border-amber-400/35 text-amber-200 hover:bg-amber-400/22 hover:border-amber-300/60 transition-colors cursor-pointer"
                        >
                          {act.type === 'section' && <Compass className="h-3 w-3" />}
                          {act.type === 'download' && <Download className="h-3 w-3" />}
                          <span>{act.label}</span>
                          {act.type === 'link' && <ArrowUpRight className="h-3 w-3" />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex gap-2.5 max-w-[85%] items-center">
                  <BabaAvatar size={30} />
                  <div className="px-3.5 py-2.5 rounded-2xl bg-white/[0.06] border border-white/10 rounded-tl-sm flex gap-1.5 items-center">
                    <span className="text-[11px] text-amber-200/80 font-mono mr-1">
                      Consulting wisdom
                    </span>
                    <span
                      className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce"
                      style={{ animationDelay: '0ms' }}
                    />
                    <span
                      className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce"
                      style={{ animationDelay: '150ms' }}
                    />
                    <span
                      className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-bounce"
                      style={{ animationDelay: '300ms' }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Dynamic Suggestion Chips */}
            {activeSuggestions && activeSuggestions.length > 0 && (
              <div className="px-3.5 pt-2.5 pb-2 border-t border-white/5 flex flex-wrap gap-1.5 bg-white/[0.02]">
                {activeSuggestions.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => handleSend(q)}
                    className="text-left px-2.5 py-1 rounded-full border border-white/10 bg-white/[0.05] text-[10.5px] font-medium text-slate-300 hover:border-cyan-400/50 hover:text-white hover:bg-cyan-500/10 transition-colors cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(input);
              }}
              className="p-3 border-t border-white/10 flex gap-2 items-center bg-[#060911]"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Tech Baba about Sudip..."
                className="flex-1 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/70 transition-colors bg-white/[0.05]"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
                className="h-9 w-9 shrink-0 rounded-xl bg-gradient-to-br from-amber-400 to-cyan-400 text-[#050811] flex items-center justify-center hover:scale-105 active:scale-95 disabled:opacity-40 disabled:hover:scale-100 transition-all cursor-pointer"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Launcher Row */}
      <div className="flex items-center gap-2.5">
        <AnimatePresence>
          {!isOpen && showHint && (
            <motion.button
              type="button"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 8 }}
              onClick={toggleOpen}
              className="hidden sm:inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11.5px] font-semibold text-amber-100 bg-[#0b101d]/92 border border-amber-400/35 shadow-lg backdrop-blur-md hover:border-cyan-400/60 transition-colors cursor-pointer"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Ask Tech Baba</span>
            </motion.button>
          )}
        </AnimatePresence>

        {/* Floating Tech Baba Avatar Button */}
        <motion.button
          type="button"
          onClick={toggleOpen}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.94 }}
          aria-label={isOpen ? 'Close Tech Baba assistant' : 'Open Tech Baba assistant'}
          title={isOpen ? 'Close Tech Baba' : 'Ask Tech Baba'}
          className="relative flex items-center justify-center h-15 w-15 sm:h-16 sm:w-16 rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
        >
          {/* Ambient dual-tone sacred glow halo */}
          <span className="pointer-events-none absolute -inset-1 rounded-full bg-gradient-to-tr from-amber-400 via-orange-400 to-cyan-400 opacity-75 blur-[6px] animate-pulse" />
          {/* Crisp ring border */}
          <span className="relative h-full w-full rounded-full p-[2.5px] bg-gradient-to-tr from-amber-400 via-yellow-200 to-cyan-400 shadow-[0_10px_28px_rgba(0,0,0,0.65)]">
            <span className="relative flex h-full w-full items-center justify-center rounded-full overflow-hidden bg-[#0b0f19]">
              {isOpen ? (
                <X className="h-6 w-6 text-amber-200" />
              ) : (
                <Image
                  src={BABA_LOGO}
                  alt="Tech Baba Assistant"
                  fill
                  preload
                  sizes="64px"
                  className="object-cover object-top"
                />
              )}
            </span>
          </span>
          {!isOpen && (
            <span className="absolute bottom-0.5 right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-400 ring-2 ring-[#030712]" />
          )}
        </motion.button>
      </div>
    </div>
  );
}
