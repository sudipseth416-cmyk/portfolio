'use client';

import { useContext, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BrainCircuit,
  Code2,
  Compass,
  Download,
  GraduationCap,
  MapPin,
  Sparkles,
} from 'lucide-react';
import Image from 'next/image';
import {
  AnimatedCounter,
  EDITORIAL_EASE,
  KineticMarquee,
  ScrollCue,
  ScrollProgressContext,
  ScrollReveal,
  ScrollRootContext,
  SectionFrame,
  sectionItemVariants,
} from '@/components/ui/section-motion';
import { GithubIcon, InstagramIcon, LinkedinIcon, XIcon } from './icons';

const marqueeItems = [
  'Software Development',
  'Artificial Intelligence',
  'Full-Stack Development',
  'Deep Learning',
  'Agentic AI',
  'Healthcare Tech',
  'Problem-Solving',
  'Hackathons & Startups',
];

const stats = [
  { value: 8.46, decimals: 2, suffix: '', label: 'B.Tech SGPA', note: 'CSE · 2nd Year' },
  { value: 8, decimals: 0, suffix: '+', label: 'Built Projects', note: 'AI, Full-Stack & Web' },
  { value: 3, decimals: 0, suffix: '×', label: 'Hackathon Honors', note: 'Finalist & Award Winner' },
  { value: 70, decimals: 0, suffix: '+', label: 'Students Mentored', note: 'Yoga & Discipline' },
];

const storyChapters = [
  {
    num: '01',
    kicker: 'Concept to Execution',
    text: "I enjoy building practical solutions, exploring emerging technologies, and turning ideas into functional products. Through hackathons, freelance projects, and startup initiatives, I've gained hands-on experience in development, teamwork, and taking ideas from concept to execution.",
    direction: 'left' as const,
  },
  {
    num: '02',
    kicker: 'Currently Exploring',
    text: "Currently, I'm exploring Full-Stack Development, Deep Learning, and Agentic AI, while working towards building technology-driven solutions in healthcare.",
    chips: ['Full-Stack Development', 'Deep Learning', 'Agentic AI', 'Healthcare Tech'],
    direction: 'right' as const,
  },
  {
    num: '03',
    kicker: 'What Drives Me',
    text: "I'm driven by curiosity, continuous learning, and the ambition to create technology that makes a meaningful impact.",
    accent: true,
    direction: 'scale' as const,
  },
];

const education = [
  {
    degree: 'B.Tech in Computer Science & Engineering',
    school: 'Techno Main Salt Lake, Kolkata',
    period: 'Oct 2025 – Present',
    meta: 'SGPA: 8.46 · 2nd Year',
  },
  {
    degree: 'Higher Secondary (Class XII · WBCHSE)',
    school: 'Garalgacha High School',
    period: 'May 2023 – Mar 2025',
    meta: '90.8%',
  },
  {
    degree: 'Secondary (Class X · WBBSE)',
    school: 'Chamrail High School',
    period: 'Completed 2023',
    meta: '92.8%',
  },
];

const pillars = [
  {
    icon: Code2,
    title: 'Interface Craft',
    desc: 'Responsive, high-contrast UI systems built with React, Next.js, TypeScript, and deliberate motion.',
  },
  {
    icon: BrainCircuit,
    title: 'Applied AI & Logic',
    desc: 'Turning deep learning, agentic workflows, and optimization models into usable real-world products.',
  },
  {
    icon: Compass,
    title: 'Community & Discipline',
    desc: 'Open-source contributor, campus ambassador, and national-level yoga athlete mentoring 70+ peers.',
  },
];

export default function About({ embedded = false }: { embedded?: boolean }) {
  const deckRef = useRef<HTMLDivElement>(null);
  const reportProgress = useContext(ScrollProgressContext);

  const heroBeat = (
    <motion.div
      variants={sectionItemVariants}
      className={`pf-card-static relative overflow-hidden shrink-0 ${
        embedded ? 'rounded-2xl p-4 sm:px-5 sm:py-4' : 'rounded-3xl p-6 sm:p-8 lg:p-10'
      }`}
    >
        <div
          className={`pointer-events-none absolute -right-24 -top-24 rounded-full blur-3xl opacity-30 ${
            embedded ? 'h-52 w-52' : 'h-72 w-72'
          }`}
          style={{ background: 'var(--sec-accent)' }}
        />

        <div
          className={`relative z-10 flex ${
            embedded
              ? 'flex-col sm:flex-row gap-3.5 sm:gap-5 items-start sm:items-center'
              : 'flex-col lg:flex-row gap-7 lg:gap-9 items-start lg:items-center'
          }`}
        >
          {/* Portrait with soft animated glow */}
          <motion.div
            whileHover={{ scale: 1.03, rotate: -1 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            className="relative shrink-0"
          >
            <div
              className={`absolute -inset-[2px] opacity-85 ${
                embedded ? 'rounded-[18px]' : '-inset-[3px] rounded-[26px]'
              }`}
              style={{
                background:
                  'linear-gradient(135deg, var(--sec-accent), transparent 60%, var(--sec-accent))',
              }}
            />
            <div
              className={`relative overflow-hidden border border-white/15 ${
                embedded
                  ? 'h-[72px] w-[72px] sm:h-[88px] sm:w-[88px] rounded-2xl'
                  : 'h-32 w-32 sm:h-40 sm:w-40 rounded-3xl'
              }`}
            >
              <Image
                src="/profile.jpg"
                alt="Sudip Seth portrait"
                fill
                sizes={embedded ? '(max-width: 640px) 72px, 88px' : '(max-width: 640px) 128px, 160px'}
                className="object-cover object-top"
              />
            </div>
            <span
              className={`absolute flex items-center justify-center rounded-full ${
                embedded
                  ? '-bottom-1 -right-1 h-5 w-5 border-2'
                  : '-bottom-2 -right-2 h-7 w-7 border-[3px]'
              }`}
              style={{
                background: '#10b981',
                borderColor: 'var(--kc-bg, #050507)',
              }}
              title="Available for internships & collaborations"
            >
              <span
                className={`rounded-full bg-white animate-pulse ${
                  embedded ? 'h-1.5 w-1.5' : 'h-2.5 w-2.5'
                }`}
              />
            </span>
          </motion.div>

          {/* Compact Hero Copy (embedded) / Large Hero Copy (standalone) */}
          <div className="flex-1 min-w-0">
            <div className={`flex flex-wrap items-center gap-2 ${embedded ? 'mb-1.5' : 'gap-2.5 mb-4'}`}>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full font-mono uppercase tracking-wider font-semibold ${
                  embedded ? 'px-2.5 py-0.5 text-[10px]' : 'px-3 py-1 text-[11px]'
                }`}
                style={{
                  background: 'var(--sec-soft)',
                  color: 'var(--sec-accent)',
                  border: '1px solid var(--sec-border)',
                }}
              >
                <Sparkles className={embedded ? 'h-3 w-3' : 'h-3.5 w-3.5'} />
                Open to Internships
              </span>
              <span
                className={`inline-flex items-center gap-1 font-mono ${
                  embedded ? 'text-[11px]' : 'gap-1.5 text-[12px]'
                }`}
                style={{ color: 'var(--pf-muted)' }}
              >
                <MapPin className={embedded ? 'h-3 w-3' : 'h-3.5 w-3.5'} />
                Kolkata, West Bengal
              </span>
            </div>

            <h3
              className={`font-semibold tracking-[-0.02em] ${
                embedded
                  ? 'text-[17px] sm:text-[19px] lg:text-[21px] leading-[1.34]'
                  : 'text-[24px] sm:text-[29px] lg:text-[34px] tracking-[-0.025em] leading-[1.28]'
              }`}
              style={{ color: 'var(--pf-text)' }}
            >
              I&apos;m{' '}
              <span
                className="font-editorial italic font-normal text-[1.16em] tracking-[-0.01em]"
                style={{ color: 'var(--sec-accent)' }}
              >
                Sudip Seth
              </span>
              , a B.Tech student at Techno Main Salt Lake, passionate about
              Software Development, Artificial Intelligence, and problem-solving.
            </h3>

            {/* Actions + Scroll Prompt */}
            <div className={`flex flex-wrap items-center ${embedded ? 'mt-3 gap-2' : 'mt-6 gap-3'}`}>
              <a
                href="/resume.pdf"
                download="Sudip-Seth-CV.pdf"
                className={`inline-flex items-center gap-1.5 rounded-full font-semibold transition-transform hover:-translate-y-0.5 active:translate-y-0 ${
                  embedded ? 'px-4 py-1.5 text-[12px]' : 'gap-2 px-5 py-2.5 text-[13px]'
                }`}
                style={{
                  background: 'var(--pf-contrast-bg)',
                  color: 'var(--pf-contrast-fg)',
                }}
              >
                <Download className={embedded ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
                <span>Download Resume</span>
              </a>
              <a
                href="https://github.com/sudipseth416-cmyk"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 rounded-full font-semibold pf-chip transition-colors hover:border-[var(--sec-accent)] ${
                  embedded ? 'px-3.5 py-1.5 text-[12px]' : 'gap-2 px-5 py-2.5 text-[13px]'
                }`}
                style={{ color: 'var(--pf-text)' }}
              >
                <GithubIcon className={embedded ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3 opacity-70" />
              </a>
              <div className="inline-flex items-center gap-1.5">
                <a
                  href="https://www.linkedin.com/in/sudip-seth-491066325"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                  className={`rounded-full pf-chip inline-flex items-center justify-center transition-colors hover:border-[var(--sec-accent)] ${
                    embedded ? 'h-8 w-8' : 'h-10 w-10'
                  }`}
                  style={{ color: 'var(--pf-text)' }}
                >
                  <LinkedinIcon className={embedded ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
                </a>
                <a
                  href="https://www.instagram.com/soft_glitch_2007?evlk=MXQzd3J3MmFrMGMweg=="
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  title="Instagram (@soft_glitch_2007)"
                  className={`rounded-full pf-chip inline-flex items-center justify-center transition-colors hover:border-[var(--sec-accent)] ${
                    embedded ? 'h-8 w-8' : 'h-10 w-10'
                  }`}
                  style={{ color: 'var(--pf-text)' }}
                >
                  <InstagramIcon className={embedded ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
                </a>
                <a
                  href="https://x.com/sudip74397"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X (Twitter)"
                  title="X (@sudip74397)"
                  className={`rounded-full pf-chip inline-flex items-center justify-center transition-colors hover:border-[var(--sec-accent)] ${
                    embedded ? 'h-8 w-8' : 'h-10 w-10'
                  }`}
                  style={{ color: 'var(--pf-text)' }}
                >
                  <XIcon className={embedded ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
                </a>
              </div>
              <div className={embedded ? 'hidden sm:block sm:ml-auto' : 'w-full sm:w-auto sm:ml-auto pt-2 sm:pt-0'}>
                <ScrollCue label="Scroll story" />
              </div>
            </div>
          </div>
        </div>
      {/* BEAT 1: Fixed/Pinned Hero Card */}
      </motion.div>
  );

  const scrollableDeck = (
    <div className={embedded ? 'space-y-4 sm:space-y-5 pb-10 pt-3' : 'space-y-12 sm:space-y-16 lg:space-y-20 pb-10'}>
      {/* BEAT 2: Continuous Kinetic Marquee Ribbon */}
      <ScrollReveal direction="up" delay={0.05}>
        <KineticMarquee items={marqueeItems} speed={26} />
      </ScrollReveal>

      {/* BEAT 3: Scroll-Driven Story Chapters */}
      <div className="space-y-3.5 sm:space-y-4">
        {storyChapters.map((chapter) => (
          <ScrollReveal
            key={chapter.num}
            direction={chapter.direction}
            delay={0.04}
          >
            <div
              className="pf-card rounded-2xl sm:rounded-3xl p-5 sm:p-6 lg:p-7 relative overflow-hidden"
              style={
                chapter.accent
                  ? {
                      borderColor: 'var(--sec-border)',
                      background:
                        'linear-gradient(135deg, var(--sec-soft) 0%, var(--pf-surface) 70%)',
                    }
                  : undefined
              }
            >
              <div className="flex items-center justify-between gap-3 mb-2.5 sm:mb-3">
                <span
                  className="inline-flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.2em] font-semibold"
                  style={{ color: 'var(--sec-accent)' }}
                >
                  <span className="tabular-nums opacity-80">{chapter.num}</span>
                  <span
                    className="h-[1px] w-6 rounded-full"
                    style={{ background: 'var(--sec-accent)' }}
                  />
                  <span>{chapter.kicker}</span>
                </span>
              </div>

              <p
                className={`${
                  chapter.accent
                    ? 'font-editorial italic text-[23px] sm:text-[28px] lg:text-[32px] font-normal tracking-[-0.01em] leading-[1.28]'
                    : 'text-[15.5px] sm:text-[17px] lg:text-[18.5px] font-normal leading-[1.64] tracking-[-0.008em]'
                } max-w-[62ch]`}
                style={{
                  color: chapter.accent
                    ? 'var(--pf-text)'
                    : 'var(--pf-text-secondary)',
                }}
              >
                {chapter.text}
              </p>

              {chapter.chips && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {chapter.chips.map((topic) => (
                    <motion.span
                      key={topic}
                      whileHover={{ y: -2, scale: 1.03 }}
                      transition={{ duration: 0.18 }}
                      className="rounded-full px-4 py-1.5 text-[12.5px] sm:text-[13px] font-semibold"
                      style={{
                        background: 'var(--sec-soft)',
                        border: '1px solid var(--sec-border)',
                        color: 'var(--sec-accent)',
                      }}
                    >
                      {topic}
                    </motion.span>
                  ))}
                </div>
              )}
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* BEAT 4: Poster-Scale Animated Count-Up Metrics */}
      <ScrollReveal direction="up">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
              className="pf-card rounded-2xl p-5 sm:p-6 relative overflow-hidden"
            >
              <div
                className="font-display text-[38px] sm:text-[46px] font-extrabold tracking-[-0.04em] leading-none mb-2.5"
                style={{ color: 'var(--sec-accent)' }}
              >
                <AnimatedCounter
                  value={stat.value}
                  decimals={stat.decimals}
                  suffix={stat.suffix}
                />
              </div>
              <div
                className="text-[13.5px] sm:text-[14.5px] font-semibold leading-snug"
                style={{ color: 'var(--pf-text)' }}
              >
                {stat.label}
              </div>
              <div
                className="text-[12px] mt-1 leading-tight"
                style={{ color: 'var(--pf-muted)' }}
              >
                {stat.note}
              </div>
            </motion.div>
          ))}
        </div>
      </ScrollReveal>

      {/* BEAT 5: Education & How I Work Split Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <ScrollReveal direction="left">
          <div className="pf-card-static rounded-3xl p-6 sm:p-7 h-full">
            <div className="flex items-center gap-2.5 mb-5">
              <GraduationCap className="h-5 w-5" style={{ color: 'var(--sec-accent)' }} />
              <h4
                className="text-[12px] font-mono uppercase tracking-[0.2em] font-semibold"
                style={{ color: 'var(--pf-text)' }}
              >
                Education
              </h4>
            </div>

            <div className="flex flex-col gap-5">
              {education.map((edu, idx) => (
                <div
                  key={edu.school}
                  className={idx > 0 ? 'pt-5' : ''}
                  style={idx > 0 ? { borderTop: '1px solid var(--pf-border)' } : undefined}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-1.5">
                    <div
                      className="text-[15px] sm:text-[16px] font-bold leading-snug"
                      style={{ color: 'var(--pf-text)' }}
                    >
                      {edu.degree}
                    </div>
                    <span
                      className="shrink-0 text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full"
                      style={{
                        background: idx === 0 ? 'var(--sec-soft)' : 'var(--pf-chip-bg)',
                        color: idx === 0 ? 'var(--sec-accent)' : 'var(--pf-text-secondary)',
                      }}
                    >
                      {edu.meta}
                    </span>
                  </div>
                  <div
                    className="flex flex-wrap items-center justify-between gap-1 text-[13px]"
                    style={{ color: 'var(--pf-muted)' }}
                  >
                    <span>{edu.school}</span>
                    <span className="font-mono text-[11.5px]">{edu.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="right">
          <div className="pf-card-static rounded-3xl p-6 sm:p-7 h-full">
            <div className="flex items-center gap-2.5 mb-5">
              <Compass className="h-5 w-5" style={{ color: 'var(--sec-accent)' }} />
              <h4
                className="text-[12px] font-mono uppercase tracking-[0.2em] font-semibold"
                style={{ color: 'var(--pf-text)' }}
              >
                How I Work
              </h4>
            </div>

            <div className="flex flex-col gap-5">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div key={pillar.title} className="flex items-start gap-4">
                    <div
                      className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl"
                      style={{
                        background: 'var(--sec-soft)',
                        color: 'var(--sec-accent)',
                        border: '1px solid var(--sec-border)',
                      }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div
                        className="text-[15.5px] font-bold mb-1"
                        style={{ color: 'var(--pf-text)' }}
                      >
                        {pillar.title}
                      </div>
                      <p
                        className="text-[13.5px] leading-relaxed"
                        style={{ color: 'var(--pf-text-secondary)' }}
                      >
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );

  if (embedded) {
    return (
      <SectionFrame
        embedded
        className="flex flex-col md:h-full md:min-h-0 gap-3 sm:gap-3.5"
      >
        {/* Fixed top hero (stays anchored on desktop while 01, 02, 03... scroll beneath) */}
        <div className="shrink-0">
          {heroBeat}
        </div>

        {/* Dedicated scrollable story deck */}
        <div
          ref={deckRef}
          data-lenis-prevent
          onWheel={(e) => e.stopPropagation()}
          onScroll={(e) => {
            if (!reportProgress) return;
            const el = e.currentTarget;
            const max = el.scrollHeight - el.clientHeight;
            reportProgress(max > 8 ? Math.min(1, Math.max(0, el.scrollTop / max)) : 1);
          }}
          className="kc-deck-scroll md:flex-1 md:min-h-0 md:overflow-y-auto md:pr-2 scroll-smooth"
          style={{
            borderTop: '1px solid var(--pf-border)',
            maskImage:
              'linear-gradient(180deg, transparent 0%, #000 10px, #000 96%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(180deg, transparent 0%, #000 10px, #000 96%, transparent 100%)',
          }}
        >
          <ScrollRootContext.Provider value={deckRef}>
            {scrollableDeck}
          </ScrollRootContext.Provider>
        </div>
      </SectionFrame>
    );
  }

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="mx-auto max-w-5xl px-6 relative z-10">
        <SectionFrame className="space-y-12 sm:space-y-16 lg:space-y-20">
          {heroBeat}
          {scrollableDeck}
        </SectionFrame>
      </div>
    </section>
  );
}
