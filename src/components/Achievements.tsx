'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  GitBranch,
  Medal,
  Sparkles,
  Trophy,
  Zap,
} from 'lucide-react';
import {
  AnimatedCounter,
  EDITORIAL_EASE,
  SPRING_SNAPPY,
  SectionFrame,
  SectionIntro,
  ViewToggle,
  sectionItemVariants,
} from '@/components/ui/section-motion';

type HonorCategory = 'All' | 'Hackathons' | 'Leadership' | 'Recognition';

interface HonorItem {
  id: string;
  title: string;
  event: string;
  year: string;
  category: Exclude<HonorCategory, 'All'>;
  rank: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
  highlight?: boolean;
}

const honorTabs: HonorCategory[] = ['All', 'Hackathons', 'Leadership', 'Recognition'];

const honors: HonorItem[] = [
  {
    id: 'cyphersnova',
    title: 'Best UI Award',
    event: 'CyphersNova Innovation Hackathon',
    year: '2026',
    category: 'Hackathons',
    rank: 'Winner',
    desc: 'Recognized for superior interface architecture and human-centered emergency UX in RapidAid.',
    icon: Sparkles,
    highlight: true,
  },
  {
    id: 'hackyard',
    title: 'National Finalist',
    event: 'Hackyard Build · IIT Guwahati',
    year: '2026',
    category: 'Hackathons',
    rank: 'Finalist',
    desc: 'Selected among top nationwide engineering teams for rapid prototype innovation and technical execution.',
    icon: Trophy,
    highlight: true,
  },
  {
    id: 'prodx',
    title: 'Second Runner-Up',
    event: 'MyCity Hackathon 1 (PRODX)',
    year: '2026',
    category: 'Hackathons',
    rank: '3rd Place',
    desc: 'Awarded for product prototyping and engineering a practical smart-city technical solution under tight deadlines.',
    icon: Award,
  },
  {
    id: 'gemini',
    title: 'Gemini Student Ambassador',
    event: 'Google Gemini Campus Program',
    year: '2026–27',
    category: 'Leadership',
    rank: 'Selected',
    desc: 'Driving campus AI innovation, technical workshops, and student developer community programs.',
    icon: Zap,
    highlight: true,
  },
  {
    id: 'iitb',
    title: 'Campus Ambassador',
    event: 'IIT Bombay',
    year: '2026–27',
    category: 'Leadership',
    rank: 'Appointed',
    desc: 'Representing student outreach and coordinating peer participation in technical events and initiatives.',
    icon: Award,
  },
  {
    id: 'opensource',
    title: 'Open Source Contributor',
    event: "GSSoC'26 & SSoC'26",
    year: '2026',
    category: 'Recognition',
    rank: 'Dual Select',
    desc: 'Selected as a contributor for both GirlScript Summer of Code and Social Summer of Code.',
    icon: GitBranch,
  },
  {
    id: 'yoga-nmmse',
    title: 'National Yoga Athlete & NMMSE Scholar',
    event: 'NYSF National Games & Govt. Scholarship',
    year: '2021+',
    category: 'Recognition',
    rank: '1st Rank',
    desc: 'Represented West Bengal with 1st Rank at the 2021 NYSF National Games and awarded the National Means-cum-Merit Scholarship.',
    icon: Medal,
  },
];

const summaryMetrics = [
  { num: 3, suffix: '×', label: 'Hackathon Podiums' },
  { num: 2, suffix: '', label: 'Campus Ambassadorships' },
  { num: 2, suffix: '', label: 'Open Source Programs' },
  { num: 1, suffix: 'st', label: 'National Yoga Rank' },
];

export default function Achievements({ embedded = false }: { embedded?: boolean }) {
  const [activeTab, setActiveTab] = useState<HonorCategory>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const visible =
    activeTab === 'All' ? honors : honors.filter((h) => h.category === activeTab);

  const inner = (
    <SectionFrame embedded={embedded} className="space-y-8 sm:space-y-10 pb-10">
      <SectionIntro
        embedded={embedded}
        eyebrow="05 · Recognition"
        title="Honors & Milestones"
        description="Hackathon wins, national selections, open-source programs, and athletic discipline that shaped how I build under pressure."
      />

      {/* Highlight Strip */}
      <motion.div
        variants={sectionItemVariants}
        className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5"
      >
        {summaryMetrics.map((m) => (
          <div
            key={m.label}
            className="pf-card-static rounded-2xl px-4 py-4 text-center"
          >
            <div
              className="font-display text-[34px] sm:text-[42px] font-extrabold tracking-[-0.04em] leading-none mb-2"
              style={{ color: 'var(--sec-accent)' }}
            >
              <AnimatedCounter value={m.num} suffix={m.suffix} />
            </div>
            <div
              className="text-[12px] font-semibold leading-tight"
              style={{ color: 'var(--pf-muted)' }}
            >
              {m.label}
            </div>
          </div>
        ))}
      </motion.div>

      {/* Filter Tabs + View Switcher */}
      <motion.div
        variants={sectionItemVariants}
        className="flex flex-wrap items-center justify-between gap-2.5 mb-4"
      >
        <div
          className="flex flex-wrap items-center gap-1 p-1 rounded-full max-w-full"
          style={{
            background: 'var(--pf-chip-bg)',
            border: '1px solid var(--pf-border)',
          }}
          role="tablist"
          aria-label="Filter achievements by category"
        >
          {honorTabs.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab)}
                className="relative px-3 py-1.5 rounded-full text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
                style={{
                  color: isActive ? 'var(--pf-contrast-fg)' : 'var(--pf-text-secondary)',
                }}
              >
                {isActive && (
                  <motion.span
                    layoutId={embedded ? 'orbit-honor-tab' : 'page-honor-tab'}
                    transition={SPRING_SNAPPY}
                    className="absolute inset-0 rounded-full"
                    style={{ background: 'var(--pf-contrast-bg)' }}
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>

        <ViewToggle
          mode={viewMode}
          onChange={setViewMode}
          layoutId={embedded ? 'orbit-honor-view' : 'page-honor-view'}
        />
      </motion.div>

      {/* Honors Grid or List */}
      <motion.div
        layout
        className={
          viewMode === 'grid'
            ? 'grid grid-cols-1 sm:grid-cols-2 gap-3'
            : 'flex flex-col gap-2.5'
        }
      >
        <AnimatePresence mode="popLayout">
          {visible.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 14, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.34,
                  delay: Math.min(idx * 0.03, 0.18),
                  ease: EDITORIAL_EASE,
                }}
                whileHover={{ y: -2 }}
                className={
                  viewMode === 'list'
                    ? 'pf-card rounded-xl px-4 py-3.5 relative overflow-hidden flex items-center gap-3.5 group'
                    : 'pf-card rounded-2xl p-4 sm:p-5 relative overflow-hidden flex flex-col gap-3 group'
                }
              >
                {item.highlight && (
                  <div
                    className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full blur-2xl opacity-20 transition-opacity duration-300 group-hover:opacity-35"
                    style={{ background: 'var(--sec-accent)' }}
                  />
                )}

                {viewMode === 'list' ? (
                  <>
                    <div
                      className="relative z-10 h-9 w-9 rounded-xl shrink-0 flex items-center justify-center border"
                      style={{
                        background: 'var(--sec-soft)',
                        borderColor: 'var(--sec-border)',
                        color: 'var(--sec-accent)',
                      }}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="relative z-10 min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline gap-x-2">
                        <h3
                          className="text-[13.5px] font-bold tracking-tight"
                          style={{ color: 'var(--pf-text)' }}
                        >
                          {item.title}
                        </h3>
                        <span
                          className="text-[11px] font-medium"
                          style={{ color: 'var(--sec-accent)' }}
                        >
                          {item.event}
                        </span>
                      </div>
                      <p
                        className="text-[11.5px] leading-snug mt-0.5 line-clamp-1"
                        style={{ color: 'var(--pf-muted)' }}
                      >
                        {item.desc}
                      </p>
                    </div>
                    <div className="relative z-10 flex flex-col items-end gap-0.5 shrink-0">
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold"
                        style={{
                          background: item.highlight ? 'var(--sec-soft)' : 'var(--pf-chip-bg)',
                          color: item.highlight ? 'var(--sec-accent)' : 'var(--pf-text-secondary)',
                          border: item.highlight ? '1px solid var(--sec-border)' : '1px solid var(--pf-border)',
                        }}
                      >
                        {item.rank}
                      </span>
                      <span
                        className="text-[9.5px] font-mono tabular-nums"
                        style={{ color: 'var(--pf-muted)' }}
                      >
                        {item.year}
                      </span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="relative z-10 flex items-start justify-between gap-2.5">
                      <div
                        className="h-10 w-10 rounded-xl shrink-0 flex items-center justify-center border transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3"
                        style={{
                          background: 'var(--sec-soft)',
                          borderColor: 'var(--sec-border)',
                          color: 'var(--sec-accent)',
                        }}
                      >
                        <Icon className="h-[18px] w-[18px]" />
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span
                          className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-wide"
                          style={{
                            background: item.highlight ? 'var(--sec-soft)' : 'var(--pf-chip-bg)',
                            color: item.highlight ? 'var(--sec-accent)' : 'var(--pf-text-secondary)',
                            border: item.highlight ? '1px solid var(--sec-border)' : '1px solid var(--pf-border)',
                          }}
                        >
                          {item.rank}
                        </span>
                        <span
                          className="text-[10px] font-mono tabular-nums"
                          style={{ color: 'var(--pf-muted)' }}
                        >
                          {item.year}
                        </span>
                      </div>
                    </div>

                    <div className="relative z-10">
                      <h3
                        className="font-display text-[18px] sm:text-[20px] font-bold tracking-[-0.025em] leading-snug mb-1"
                        style={{ color: 'var(--pf-text)' }}
                      >
                        {item.title}
                      </h3>
                      <div
                        className="text-[13px] font-semibold mb-2.5"
                        style={{ color: 'var(--sec-accent)' }}
                      >
                        {item.event}
                      </div>
                      <p
                        className="text-[14px] sm:text-[14.5px] leading-[1.65]"
                        style={{ color: 'var(--pf-text-secondary)' }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </>
                )}
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </SectionFrame>
  );

  if (embedded) return inner;

  return (
    <section id="achievements" className="py-24 relative overflow-hidden">
      <div className="mx-auto max-w-5xl px-6 relative z-10">{inner}</div>
    </section>
  );
}
