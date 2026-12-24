'use client';

import { motion } from 'framer-motion';
import {
  Award,
  Code2,
  GitPullRequest,
  GraduationCap,
  HeartHandshake,
  Sparkles,
} from 'lucide-react';
import {
  EDITORIAL_EASE,
  ScrollReveal,
  SectionFrame,
  SectionIntro,
} from '@/components/ui/section-motion';

interface TimelineEntry {
  period: string;
  role: string;
  org: string;
  tag: string;
  summary: string;
  points: string[];
  icon: React.ComponentType<{ className?: string }>;
  current?: boolean;
}

const timeline: TimelineEntry[] = [
  {
    period: '2026 – 2027',
    role: 'Gemini Student Ambassador',
    org: 'Google Gemini · Campus Program',
    tag: 'Ambassador',
    summary:
      'Selected to lead campus AI innovation, technical workshops, and student developer initiatives around generative AI workflows.',
    points: [
      'Driving hands-on AI learning sessions and peer experimentation on campus',
      'Bridging student builders with modern developer tools and community resources',
    ],
    icon: Sparkles,
    current: true,
  },
  {
    period: '2026 – 2027',
    role: 'IIT Bombay Campus Ambassador',
    org: 'IIT Bombay · Outreach & Tech',
    tag: 'Ambassador',
    summary:
      'Appointed student representative coordinating outreach, participation, and technical engagements between campus peers and national events.',
    points: [
      'Organizing student outreach pipelines and event awareness across departments',
      'Coordinating team participation for competitions and technical initiatives',
    ],
    icon: Award,
    current: true,
  },
  {
    period: '2026',
    role: 'Open Source Contributor',
    org: "GSSoC'26 & SSoC'26",
    tag: 'Open Source',
    summary:
      'Selected contributor for both GirlScript Summer of Code and Social Summer of Code, shipping collaborative fixes and UI enhancements.',
    points: [
      'Working across Git/GitHub PR workflows, issue triage, and peer code reviews',
      'Contributing clean frontend and Python improvements to public repositories',
    ],
    icon: GitPullRequest,
    current: true,
  },
  {
    period: 'Oct 2025 – Present',
    role: 'B.Tech in Computer Science & Engineering',
    org: 'Techno Main Salt Lake · Kolkata',
    tag: 'Education',
    summary:
      '2nd-year undergraduate maintaining an 8.46 SGPA while building full-stack web apps, AI prototypes, and competitive hackathon solutions.',
    points: [
      'Core coursework: DSA, OOP, DBMS, Operating Systems, and Web Development',
      'Finalist & award winner across multiple national and regional hackathons',
    ],
    icon: GraduationCap,
    current: true,
  },
  {
    period: '2023 – Present',
    role: 'Yoga Teacher & Student Mentor',
    org: 'Community & Wellness Leadership',
    tag: 'Leadership',
    summary:
      'Mentoring 70+ students in physical fitness, mental discipline, and holistic wellness through structured training regimens.',
    points: [
      'Designed repeatable coaching sessions balancing focus, resilience, and consistency',
      'National-level athlete experience (1st Rank, NYSF National Games 2021)',
    ],
    icon: HeartHandshake,
  },
  {
    period: '2024',
    role: 'Python & Software Engineering Bootcamp',
    org: 'LetsUpgrade Certification',
    tag: 'Certification',
    summary:
      'Intensive certification program strengthening object-oriented programming, clean syntax patterns, and practical problem solving in Python.',
    points: [
      'Built foundational automation and logic-driven Python mini-projects',
    ],
    icon: Code2,
  },
];

export default function Experience({ embedded = false }: { embedded?: boolean }) {
  const inner = (
    <SectionFrame embedded={embedded} className="space-y-8 sm:space-y-10 pb-10">
      <SectionIntro
        embedded={embedded}
        eyebrow="04 · Journey"
        title="Experience & Timeline"
        description="A blend of campus leadership, open-source engineering, academic rigor, and community mentorship."
      />

      <div className="relative">
        {/* Animated Vertical Spine */}
        <motion.div
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
          className="absolute left-[17px] top-2 bottom-2 w-[1.5px] origin-top rounded-full"
          style={{
            background:
              'linear-gradient(180deg, var(--sec-accent) 0%, var(--pf-border-strong) 45%, var(--pf-border) 100%)',
          }}
        />

        <div className="flex flex-col gap-4 sm:gap-5">
          {timeline.map((item, idx) => {
            const Icon = item.icon;
            return (
              <ScrollReveal
                key={`${item.role}-${item.period}`}
                direction="up"
                delay={Math.min(idx * 0.04, 0.16)}
                className="relative pl-12 group"
              >
                {/* Node Indicator */}
                <div
                  className="absolute left-0 top-3.5 flex h-[35px] w-[35px] items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105"
                  style={{
                    background: item.current ? 'var(--sec-soft)' : 'var(--pf-surface-strong)',
                    borderColor: item.current ? 'var(--sec-border)' : 'var(--pf-border-strong)',
                    color: item.current ? 'var(--sec-accent)' : 'var(--pf-text-secondary)',
                    backdropFilter: 'blur(12px)',
                  }}
                >
                  <Icon className="h-4 w-4" />
                </div>

                {/* Entry Card */}
                <motion.article
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                  className="pf-card rounded-2xl p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className="text-[10.5px] font-mono font-semibold tracking-wider tabular-nums"
                        style={{ color: 'var(--sec-accent)' }}
                      >
                        {item.period}
                      </span>
                      {item.current && (
                        <span
                          className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9.5px] font-mono uppercase tracking-wider font-semibold"
                          style={{
                            background: 'var(--sec-soft)',
                            color: 'var(--sec-accent)',
                          }}
                        >
                          <span
                            className="h-1.5 w-1.5 rounded-full animate-pulse"
                            style={{ background: 'var(--sec-accent)' }}
                          />
                          Active
                        </span>
                      )}
                    </div>
                    <span className="pf-chip rounded-full px-2.5 py-0.5 text-[10px] font-medium">
                      {item.tag}
                    </span>
                  </div>

                  <h3
                    className="font-display text-[18px] sm:text-[21px] font-bold tracking-[-0.025em] leading-snug"
                    style={{ color: 'var(--pf-text)' }}
                  >
                    {item.role}
                  </h3>
                  <div
                    className="text-[13px] font-medium mb-3"
                    style={{ color: 'var(--pf-muted)' }}
                  >
                    {item.org}
                  </div>

                  <p
                    className="text-[14.5px] sm:text-[15.5px] leading-[1.68] mb-3.5"
                    style={{ color: 'var(--pf-text-secondary)' }}
                  >
                    {item.summary}
                  </p>

                  <div className="space-y-2">
                    {item.points.map((pt) => (
                      <div
                        key={pt}
                        className="flex items-start gap-2.5 text-[13.5px] leading-relaxed"
                        style={{ color: 'var(--pf-muted)' }}
                      >
                        <span
                          className="mt-[8px] h-1.5 w-1.5 rounded-full shrink-0"
                          style={{ background: 'var(--sec-accent)' }}
                        />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </motion.article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </SectionFrame>
  );

  if (embedded) return inner;

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="mx-auto max-w-5xl px-6 relative z-10">{inner}</div>
    </section>
  );
}
