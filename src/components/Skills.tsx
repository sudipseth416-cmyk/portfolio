'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Braces,
  Cpu,
  Database,
  Layers,
  Network,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import {
  EDITORIAL_EASE,
  KineticMarquee,
  SPRING_SNAPPY,
  ScrollCue,
  ScrollReveal,
  SectionFrame,
  SectionIntro,
  ViewToggle,
  sectionItemVariants,
} from '@/components/ui/section-motion';
import InteractiveTechStackBuilder from '@/components/ui/interactive-tech-stack-builder';

type Category = 'All' | 'Languages' | 'Frameworks' | 'Fundamentals' | 'Tools';

interface SkillItem {
  name: string;
  short?: string;
  category: Exclude<Category, 'All'>;
  accent: string;
  icon?: string;
  fallbackIcon?: typeof Cpu;
  invert?: boolean;
  meta: string;
}

const categories: Category[] = ['All', 'Languages', 'Frameworks', 'Fundamentals', 'Tools'];

const GROUP_META: Record<
  Exclude<Category, 'All'>,
  { num: string; title: string; subtitle: string; shapeLabel: string; icon: typeof Terminal }
> = {
  Languages: {
    num: '01',
    title: 'Languages',
    subtitle: 'Core syntax, typed web & algorithmic foundations',
    shapeLabel: 'Squircle',
    icon: Terminal,
  },
  Frameworks: {
    num: '02',
    title: 'Frameworks & Platforms',
    subtitle: 'Production UI, APIs & realtime backends',
    shapeLabel: 'Hexagon',
    icon: Layers,
  },
  Fundamentals: {
    num: '03',
    title: 'CS Fundamentals',
    subtitle: 'Structures, systems & software engineering theory',
    shapeLabel: 'Octagon',
    icon: Cpu,
  },
  Tools: {
    num: '04',
    title: 'Tools & Workflow',
    subtitle: 'Version control, open source & daily environment',
    shapeLabel: 'Orbital',
    icon: Wrench,
  },
};

const GROUP_ORDER: Exclude<Category, 'All'>[] = [
  'Languages',
  'Frameworks',
  'Fundamentals',
  'Tools',
];

const skills: SkillItem[] = [
  // 01 · Languages (Squircle badges)
  {
    name: 'Python',
    category: 'Languages',
    accent: '#3b82f6',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
    meta: 'AI/ML, Flask & Scripting',
  },
  {
    name: 'JavaScript',
    category: 'Languages',
    accent: '#facc15',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
    meta: 'ES6+, DOM & Async Flows',
  },
  {
    name: 'TypeScript',
    category: 'Languages',
    accent: '#38bdf8',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg',
    meta: 'Typed React & Next.js',
  },
  {
    name: 'Java',
    category: 'Languages',
    accent: '#f97316',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg',
    meta: 'OOP & Problem Solving',
  },
  {
    name: 'C / C++',
    category: 'Languages',
    accent: '#818cf8',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg',
    meta: 'Core Logic & DSA',
  },
  {
    name: 'SQL',
    category: 'Languages',
    accent: '#0ea5e9',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/azuresqldatabase/azuresqldatabase-original.svg',
    meta: 'Queries & Relational Data',
  },
  {
    name: 'HTML5 & CSS3',
    category: 'Languages',
    accent: '#fb7185',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
    meta: 'Semantic UI & Layouts',
  },

  // 02 · Frameworks & Platforms (Hexagon badges)
  {
    name: 'React',
    category: 'Frameworks',
    accent: '#22d3ee',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
    meta: 'Component Architecture',
  },
  {
    name: 'Next.js',
    category: 'Frameworks',
    accent: '#a1a1aa',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg',
    invert: true,
    meta: 'App Router & SSR',
  },
  {
    name: 'Node.js & Express',
    short: 'Node.js',
    category: 'Frameworks',
    accent: '#22c55e',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
    meta: 'REST APIs & Services',
  },
  {
    name: 'Flask',
    category: 'Frameworks',
    accent: '#94a3b8',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg',
    invert: true,
    meta: 'Python Web Backends',
  },
  {
    name: 'Firebase',
    category: 'Frameworks',
    accent: '#f59e0b',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg',
    meta: 'Realtime DB & Hosting',
  },

  // 03 · CS Fundamentals (Octagon badges)
  {
    name: 'Data Structures & Algorithms',
    category: 'Fundamentals',
    accent: '#2dd4bf',
    fallbackIcon: Braces,
    meta: 'Problem Solving & Optimization',
  },
  {
    name: 'OOP & System Design',
    category: 'Fundamentals',
    accent: '#a78bfa',
    fallbackIcon: Layers,
    meta: 'Modular Architectures',
  },
  {
    name: 'DBMS & Operating Systems',
    category: 'Fundamentals',
    accent: '#38bdf8',
    fallbackIcon: Database,
    meta: 'Core B.Tech Coursework',
  },
  {
    name: 'RESTful API Design',
    category: 'Fundamentals',
    accent: '#34d399',
    fallbackIcon: Network,
    meta: 'JSON Contracts & Integration',
  },

  // 04 · Tools & Workflow (Circular orbital badges)
  {
    name: 'Git',
    category: 'Tools',
    accent: '#f97316',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg',
    meta: 'Branching & Open Source',
  },
  {
    name: 'GitHub',
    category: 'Tools',
    accent: '#c084fc',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg',
    invert: true,
    meta: 'GSSoC & PR Workflows',
  },
  {
    name: 'VS Code',
    category: 'Tools',
    accent: '#3b82f6',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg',
    meta: 'Daily Dev Environment',
  },
];

const softSkills = [
  'Problem Solving',
  'Agile Collaboration',
  'Team Leadership',
  'Technical Communication',
  'Adaptability',
];

const INNER_ORBIT_NAMES = ['Python', 'React', 'Next.js', 'TypeScript', 'Node.js & Express'];
const OUTER_ORBIT_NAMES = ['JavaScript', 'Java', 'C / C++', 'Flask', 'Firebase', 'SQL', 'Git'];

/** Category-specific sexy icon frame with glowing colored outline & larger mark. */
function ShapedIconBadge({
  skill,
  size = 'lg',
  idx = 0,
}: {
  skill: SkillItem;
  size?: 'lg' | 'sm';
  idx?: number;
}) {
  const FallbackIcon = skill.fallbackIcon || GROUP_META[skill.category].icon;
  const dim = size === 'lg' ? 68 : 48;
  const iconPx = size === 'lg' ? 34 : 24;
  const floatDuration = 3.5 + (idx % 4) * 0.55;
  const floatDelay = (idx % 5) * 0.22;

  const content = skill.icon ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={skill.icon}
      alt={skill.name}
      style={{
        width: iconPx,
        height: iconPx,
        ...(skill.invert ? { filter: 'var(--pf-invert-icon)' } : {}),
      }}
      className="object-contain relative z-10"
      draggable={false}
    />
  ) : (
    <FallbackIcon
      style={{ width: iconPx - 2, height: iconPx - 2, color: skill.accent }}
      className="relative z-10"
    />
  );

  // Category-matched geometric silhouettes
  const clipStyle: React.CSSProperties | undefined =
    skill.category === 'Frameworks'
      ? {
          clipPath:
            'polygon(50% 2%, 95% 26%, 95% 74%, 50% 98%, 5% 74%, 5% 26%)',
        }
      : skill.category === 'Fundamentals'
        ? {
            clipPath:
              'polygon(28% 3%, 72% 3%, 97% 28%, 97% 72%, 72% 97%, 28% 97%, 3% 72%, 3% 28%)',
          }
        : undefined;

  const radiusClass =
    skill.category === 'Tools'
      ? 'rounded-full'
      : skill.category === 'Languages'
        ? size === 'lg'
          ? 'rounded-[22px]'
          : 'rounded-[15px]'
        : '';

  return (
    <motion.div
      animate={{ y: [0, -4, 0], rotate: [0, 2.5, 0, -2.5, 0] }}
      transition={{
        repeat: Infinity,
        duration: floatDuration,
        delay: floatDelay,
        ease: 'easeInOut',
      }}
      whileHover={{ scale: 1.12, rotate: 4 }}
      className="relative shrink-0 flex items-center justify-center"
      style={{
        width: dim,
        height: dim,
        filter: `drop-shadow(0 0 12px ${skill.accent}55)`,
      }}
    >
      {/* Outer luminous outline shell */}
      <div
        className={`absolute inset-0 ${radiusClass}`}
        style={{
          ...clipStyle,
          background: `linear-gradient(135deg, ${skill.accent}e6 0%, ${skill.accent}55 55%, ${skill.accent}c0 100%)`,
        }}
      />
      {/* Inner frosted core */}
      <div
        className={`relative flex items-center justify-center ${radiusClass}`}
        style={{
          ...clipStyle,
          width: dim - 4,
          height: dim - 4,
          background: `radial-gradient(circle at 30% 25%, ${skill.accent}30 0%, var(--pf-panel-bg) 72%)`,
        }}
      >
        {content}
      </div>
    </motion.div>
  );
}

function TechOrbitShowcase() {
  const [hovered, setHovered] = useState<SkillItem | null>(null);
  const innerSkills = INNER_ORBIT_NAMES.map((n) => skills.find((s) => s.name === n)!).filter(Boolean);
  const outerSkills = OUTER_ORBIT_NAMES.map((n) => skills.find((s) => s.name === n)!).filter(Boolean);

  return (
    <ScrollReveal direction="scale">
      <div className="pf-card-static rounded-3xl p-6 sm:p-9 lg:p-12 relative overflow-hidden">
        <style>{`
          .skill-orbit-stage:hover .skill-ring { animation-play-state: paused; }
          .skill-orbit-stage:hover .skill-orb-upright { animation-play-state: paused; }
          .skill-ring-cw { animation: skillSpinCW 30s linear infinite; }
          .skill-ring-ccw { animation: skillSpinCCW 42s linear infinite; }
          .skill-orb-cw { animation: skillSpinCCW 30s linear infinite; }
          .skill-orb-ccw { animation: skillSpinCW 42s linear infinite; }
          @keyframes skillSpinCW { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          @keyframes skillSpinCCW { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
          @media (prefers-reduced-motion: reduce) {
            .skill-ring-cw, .skill-ring-ccw, .skill-orb-cw, .skill-orb-ccw { animation: none !important; }
          }
        `}</style>

        <div className="flex flex-wrap items-center justify-between gap-3 mb-6 relative z-10">
          <div>
            <div
              className="inline-flex items-center gap-2 text-[12px] font-mono uppercase tracking-[0.18em] font-semibold mb-1.5"
              style={{ color: 'var(--sec-accent)' }}
            >
              <Sparkles className="h-4 w-4" />
              <span>Chapter 02 · Rotating Tech Constellation</span>
            </div>
            <h3
              className="font-display text-[26px] sm:text-[34px] font-bold tracking-[-0.03em] leading-tight"
              style={{ color: 'var(--pf-text)' }}
            >
              Every tool orbiting one core foundation
            </h3>
          </div>
          <span className="text-[13.5px] font-mono" style={{ color: 'var(--pf-muted)' }}>
            Hover any icon to pause &amp; inspect
          </span>
        </div>

        <div className="relative mx-auto flex items-center justify-center h-[320px] sm:h-[430px] lg:h-[480px] w-full overflow-visible">
          <div className="skill-orbit-stage relative flex items-center justify-center scale-[0.72] sm:scale-[0.92] lg:scale-100 w-[440px] h-[440px] shrink-0">
            <div
              className="pointer-events-none absolute h-64 w-64 rounded-full blur-3xl opacity-30"
              style={{ background: hovered?.accent || 'var(--sec-accent)', transition: 'background 0.4s ease' }}
            />

            <div
              className="relative z-20 flex flex-col items-center justify-center text-center h-[148px] w-[148px] rounded-full px-4"
              style={{
                background: 'var(--pf-panel-bg)',
                border: `1.5px solid ${hovered?.accent || 'var(--sec-border)'}`,
                boxShadow: `0 0 48px -10px ${hovered?.accent || 'var(--sec-accent)'}`,
                transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
              }}
            >
              <AnimatePresence mode="wait">
                {hovered ? (
                  <motion.div
                    key={hovered.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.16 }}
                  >
                    <div className="text-[16px] font-bold leading-tight" style={{ color: 'var(--pf-text)' }}>
                      {hovered.short || hovered.name}
                    </div>
                    <div
                      className="text-[10.5px] font-mono uppercase tracking-[0.16em] mt-1.5 font-semibold"
                      style={{ color: hovered.accent }}
                    >
                      {hovered.category}
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="count"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.16 }}
                  >
                    <div
                      className="font-display text-[44px] font-extrabold leading-none tracking-[-0.04em]"
                      style={{ color: 'var(--sec-accent)' }}
                    >
                      {skills.length}
                    </div>
                    <div
                      className="text-[12px] font-mono uppercase tracking-[0.18em] mt-1.5"
                      style={{ color: 'var(--pf-muted)' }}
                    >
                      Skills
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div
              className="skill-ring skill-ring-cw absolute rounded-full pointer-events-none"
              style={{ width: 268, height: 268, border: '1.5px dashed var(--pf-border-strong)' }}
            >
              {innerSkills.map((skill, idx) => {
                const angle = (idx / innerSkills.length) * 360;
                return (
                  <div
                    key={skill.name}
                    className="absolute left-1/2 top-1/2 -ml-[30px] -mt-[30px]"
                    style={{ transform: `rotate(${angle}deg) translate(134px) rotate(${-angle}deg)` }}
                  >
                    <button
                      type="button"
                      aria-label={skill.name}
                      onMouseEnter={() => setHovered(skill)}
                      onMouseLeave={() => setHovered(null)}
                      onFocus={() => setHovered(skill)}
                      onBlur={() => setHovered(null)}
                      className="skill-orb-upright skill-orb-cw pointer-events-auto h-[60px] w-[60px] rounded-2xl flex items-center justify-center cursor-pointer transition-transform duration-200 hover:scale-125"
                      style={{
                        background: 'var(--pf-panel-bg)',
                        border: `1.5px solid ${skill.accent}aa`,
                        boxShadow: `0 0 22px -6px ${skill.accent}99`,
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={skill.icon}
                        alt={skill.name}
                        className="h-7.5 w-7.5 object-contain"
                        style={skill.invert ? { filter: 'var(--pf-invert-icon)' } : undefined}
                        draggable={false}
                      />
                    </button>
                  </div>
                );
              })}
            </div>

            <div
              className="skill-ring skill-ring-ccw absolute rounded-full pointer-events-none"
              style={{ width: 404, height: 404, border: '1px solid var(--pf-border-strong)' }}
            >
              {outerSkills.map((skill, idx) => {
                const angle = (idx / outerSkills.length) * 360 + 18;
                return (
                  <div
                    key={skill.name}
                    className="absolute left-1/2 top-1/2 -ml-[28px] -mt-[28px]"
                    style={{ transform: `rotate(${angle}deg) translate(202px) rotate(${-angle}deg)` }}
                  >
                    <button
                      type="button"
                      aria-label={skill.name}
                      onMouseEnter={() => setHovered(skill)}
                      onMouseLeave={() => setHovered(null)}
                      onFocus={() => setHovered(skill)}
                      onBlur={() => setHovered(null)}
                      className="skill-orb-upright skill-orb-ccw pointer-events-auto h-[56px] w-[56px] rounded-full flex items-center justify-center cursor-pointer transition-transform duration-200 hover:scale-125"
                      style={{
                        background: 'var(--pf-panel-bg)',
                        border: `1.5px solid ${skill.accent}99`,
                        boxShadow: `0 0 20px -6px ${skill.accent}88`,
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={skill.icon}
                        alt={skill.name}
                        className="h-7 w-7 object-contain"
                        style={skill.invert ? { filter: 'var(--pf-invert-icon)' } : undefined}
                        draggable={false}
                      />
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}

function SkillCard({
  skill,
  idx,
  viewMode,
}: {
  skill: SkillItem;
  idx: number;
  viewMode: 'grid' | 'list';
}) {
  if (viewMode === 'list') {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.28, delay: Math.min(idx * 0.02, 0.16), ease: EDITORIAL_EASE }}
        whileHover={{ x: 4 }}
        className="rounded-2xl px-4 py-3.5 flex items-center gap-4 group relative overflow-hidden transition-all duration-300"
        style={{
          background: 'var(--pf-surface)',
          border: `1px solid ${skill.accent}42`,
          boxShadow: `inset 0 1px 0 rgba(255,255,255,0.05), 0 8px 24px -18px ${skill.accent}88`,
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `linear-gradient(90deg, ${skill.accent}16 0%, transparent 55%)`,
          }}
        />
        <div className="relative z-10">
          <ShapedIconBadge skill={skill} size="sm" idx={idx} />
        </div>
        <div className="relative z-10 min-w-0 flex-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5 sm:gap-4">
          <span className="font-display text-[17px] font-bold tracking-[-0.02em] truncate" style={{ color: 'var(--pf-text)' }}>
            {skill.name}
          </span>
          <span className="text-[14px] truncate" style={{ color: 'var(--pf-muted)' }}>
            {skill.meta}
          </span>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.36, delay: Math.min(idx * 0.03, 0.22), ease: EDITORIAL_EASE }}
      whileHover={{ y: -5 }}
      className="rounded-3xl p-5 sm:p-6 flex items-center gap-4 sm:gap-5 group relative overflow-hidden transition-shadow duration-300"
      style={{
        background: 'var(--pf-surface)',
        border: `1.5px solid ${skill.accent}48`,
        boxShadow: `0 12px 32px -22px ${skill.accent}99, inset 0 1px 0 rgba(255,255,255,0.06)`,
      }}
    >
      {/* Ambient hover corner aura matching the icon's own color */}
      <div
        className="pointer-events-none absolute -left-8 -top-8 h-32 w-32 rounded-full blur-2xl opacity-15 group-hover:opacity-40 transition-opacity duration-300"
        style={{ background: skill.accent }}
      />
      {/* Highlighted outer glow ring on hover */}
      <div
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          boxShadow: `inset 0 0 0 1px ${skill.accent}b0`,
        }}
      />

      <div className="relative z-10">
        <ShapedIconBadge skill={skill} size="lg" idx={idx} />
      </div>

      <div className="relative z-10 min-w-0 flex-1">
        <h4
          className="font-display text-[18px] sm:text-[19.5px] font-bold tracking-[-0.025em] leading-snug"
          style={{ color: 'var(--pf-text)' }}
        >
          {skill.name}
        </h4>
        <p className="text-[13.5px] sm:text-[14px] leading-snug mt-1" style={{ color: 'var(--pf-muted)' }}>
          {skill.meta}
        </p>
      </div>
    </motion.div>
  );
}

export default function Skills({ embedded = false }: { embedded?: boolean }) {
  const [activeCat, setActiveCat] = useState<Category>('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const groupsToRender = activeCat === 'All' ? GROUP_ORDER : [activeCat];

  const inner = (
    <SectionFrame embedded={embedded} className="space-y-14 sm:space-y-20 lg:space-y-24 pb-10">
      {/* CHAPTER 01: Interactive Stack Builder */}
      <div className="space-y-6">
        <SectionIntro
          embedded={embedded}
          eyebrow="02 · Capabilities"
          title="Technical Stack"
          description="Languages, frameworks, and computer science foundations I use to move ideas from prototype to shipped software."
        />
        <motion.div variants={sectionItemVariants}>
          <InteractiveTechStackBuilder />
        </motion.div>
        <div className="flex justify-center pt-2">
          <ScrollCue label="Scroll for rotating constellation" />
        </div>
      </div>

      {/* CHAPTER 02: Rotating Orbital Tech Constellation */}
      <div className="space-y-6">
        <TechOrbitShowcase />
        <div className="flex justify-center pt-1">
          <ScrollCue label="Scroll for full categorized stack" />
        </div>
      </div>

      {/* CHAPTER 03: Structured Filterable Index */}
      <div className="space-y-8">
        <ScrollReveal direction="up">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <div
                className="text-[12px] font-mono uppercase tracking-[0.2em] font-semibold mb-1.5"
                style={{ color: 'var(--sec-accent)' }}
              >
                Chapter 03 · Complete Stack Index
              </div>
              <h3
                className="font-display text-[28px] sm:text-[36px] font-bold tracking-[-0.03em] leading-tight"
                style={{ color: 'var(--pf-text)' }}
              >
                Organized by discipline
              </h3>
            </div>
            <ViewToggle
              mode={viewMode}
              onChange={setViewMode}
              layoutId={embedded ? 'orbit-skill-view' : 'page-skill-view'}
            />
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-full w-fit max-w-full"
            style={{ background: 'var(--pf-chip-bg)', border: '1px solid var(--pf-border)' }}
            role="tablist"
            aria-label="Filter skills by category"
          >
            {categories.map((cat) => {
              const isActive = activeCat === cat;
              const count =
                cat === 'All' ? skills.length : skills.filter((s) => s.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCat(cat)}
                  className="relative px-4 py-2 rounded-full text-[13.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  style={{ color: isActive ? 'var(--pf-contrast-fg)' : 'var(--pf-text-secondary)' }}
                >
                  {isActive && (
                    <motion.span
                      layoutId={embedded ? 'orbit-skill-tab' : 'page-skill-tab'}
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-full"
                      style={{ background: 'var(--pf-contrast-bg)' }}
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-2">
                    <span>{cat}</span>
                    <span className="text-[11.5px] font-mono opacity-65 tabular-nums">{count}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeCat}-${viewMode}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="space-y-12"
          >
            {groupsToRender.map((groupKey) => {
              const meta = GROUP_META[groupKey];
              const GroupIcon = meta.icon;
              const items = skills.filter((s) => s.category === groupKey);
              return (
                <ScrollReveal key={groupKey} direction="up">
                  <section className="space-y-5">
                    <div
                      className="flex flex-wrap items-end justify-between gap-3 pb-3.5"
                      style={{ borderBottom: '1px solid var(--pf-border)' }}
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className="h-12 w-12 rounded-2xl flex items-center justify-center shrink-0 border"
                          style={{
                            background: 'var(--sec-soft)',
                            borderColor: 'var(--sec-border)',
                            color: 'var(--sec-accent)',
                          }}
                        >
                          <GroupIcon className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2.5">
                            <span
                              className="text-[12.5px] font-mono font-semibold tabular-nums"
                              style={{ color: 'var(--sec-accent)' }}
                            >
                              {meta.num}
                            </span>
                            <h3
                              className="font-display text-[23px] sm:text-[28px] font-bold tracking-[-0.025em] leading-none"
                              style={{ color: 'var(--pf-text)' }}
                            >
                              {meta.title}
                            </h3>
                          </div>
                          <p className="text-[14.5px] mt-1.5" style={{ color: 'var(--pf-muted)' }}>
                            {meta.subtitle}
                          </p>
                        </div>
                      </div>
                      <span className="text-[12.5px] font-mono px-3 py-1 rounded-full pf-chip tabular-nums">
                        {items.length} items
                      </span>
                    </div>

                    <div
                      className={
                        viewMode === 'grid'
                          ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4'
                          : 'flex flex-col gap-3'
                      }
                    >
                      {items.map((skill, idx) => (
                        <SkillCard key={skill.name} skill={skill} idx={idx} viewMode={viewMode} />
                      ))}
                    </div>
                  </section>
                </ScrollReveal>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* CHAPTER 04: Soft Skills & Kinetic Marquee */}
      <div className="space-y-6">
        <ScrollReveal direction="up">
          <div className="pf-card-static rounded-3xl p-6 sm:p-9">
            <div
              className="text-[13px] font-mono uppercase tracking-[0.2em] font-semibold mb-4"
              style={{ color: 'var(--pf-muted)' }}
            >
              Collaboration &amp; Soft Skills
            </div>
            <div className="flex flex-wrap gap-3">
              {softSkills.map((item) => (
                <span key={item} className="pf-chip rounded-full px-4 py-2 text-[15px] font-medium">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" delay={0.05}>
          <KineticMarquee
            items={['Python', 'TypeScript', 'React', 'Next.js', 'Deep Learning', 'Agentic AI', 'Flask', 'Firebase']}
            speed={24}
          />
        </ScrollReveal>
      </div>
    </SectionFrame>
  );

  if (embedded) return inner;

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="mx-auto max-w-5xl px-6 relative z-10">{inner}</div>
    </section>
  );
}
