'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Building2,
  Eye,
  GitPullRequest,
  Globe,
  GraduationCap,
  Layers,
  Medal,
  Rocket,
  Sparkles,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import CardFanCarousel, { type CardItem } from '@/components/ui/card-fan-carousel';
import { EDITORIAL_EASE, SectionFrame } from '@/components/ui/section-motion';

interface ProofItem {
  label: string;
  subtitle: string;
  src: string;
  fit: 'contain' | 'cover';
  bg?: string;
  meta?: string;
}

interface TimelineLink {
  label: string;
  href: string;
}

interface HighlightBadge {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface TimelineEntry {
  id: string;
  index: string;
  period: string;
  shortTitle: string;
  shortMeta: string;
  role: string;
  org: string;
  tag: string;
  summary: string;
  points: string[];
  icon: React.ComponentType<{ className?: string }>;
  logo?: { src: string; alt: string; fit?: 'contain' | 'cover'; bg?: string };
  accent: string;
  gradient: string;
  current?: boolean;
  badges?: HighlightBadge[];
  link?: TimelineLink;
  proofs?: ProofItem[];
  proofLayout?: 'grid' | 'row';
  previewImages?: { src: string; alt: string; fit?: 'contain' | 'cover'; bg?: string }[];
}

const timeline: TimelineEntry[] = [
  {
    id: 'cs-degree',
    index: '01',
    period: 'Oct 2025 – Present',
    shortTitle: 'B.Tech CSE',
    shortMeta: 'SGPA 8.46 · Techno Main',
    role: 'B.Tech in Computer Science & Engineering',
    org: 'Techno Main Salt Lake · Kolkata',
    tag: 'Education',
    summary:
      '2nd-year Computer Science undergraduate maintaining an 8.46 SGPA while building full-stack web apps, AI prototypes, and competitive hackathon solutions.',
    points: [
      'Core coursework: Data Structures & Algorithms, OOP, DBMS, Operating Systems, and Web Development',
      'Finalist & award winner across multiple national and regional hackathons',
    ],
    badges: [
      { label: 'SGPA 8.46', icon: Award },
      { label: '2nd Year · CSE', icon: GraduationCap },
    ],
    icon: GraduationCap,
    logo: {
      src: '/tmsl-logo.png',
      alt: 'Techno Main Salt Lake logo',
      fit: 'contain',
      bg: '#ffffff',
    },
    accent: '#6366f1',
    gradient: 'linear-gradient(155deg, #27255c 0%, #111329 58%, #0a0b16 100%)',
    current: true,
  },
  {
    id: 'ornen-creature',
    index: '02',
    period: 'Founder · Ongoing',
    shortTitle: 'The Ornen Creature',
    shortMeta: '5+ Clients · Agency',
    role: 'Founder — The Ornen Creature',
    org: 'Freelancing & Web Solutions Agency',
    tag: 'Founder',
    summary:
      'Founded and run my own freelancing agency helping local businesses and brands build a strong digital presence, custom websites, and SEO growth.',
    points: [
      'Served 5+ clients across real-world projects focused on usability, branding, and measurable business growth',
      'Consistently earned genuinely positive client feedback for reliable delivery and design quality',
    ],
    badges: [
      { label: '5+ Clients Served', icon: Users },
      { label: 'Positive Feedback', icon: BadgeCheck },
    ],
    link: {
      label: 'Visit Agency Website',
      href: 'https://ornen-com.vercel.app/',
    },
    icon: Rocket,
    logo: {
      src: '/ornen-logo.webp',
      alt: 'Ornen Creature WebDev logo',
      fit: 'contain',
      bg: '#f8fbff',
    },
    accent: '#f59e0b',
    gradient: 'linear-gradient(155deg, #4f2f0b 0%, #1e140b 58%, #0f0b08 100%)',
    current: true,
  },
  {
    id: 'open-source',
    index: '03',
    period: '2026',
    shortTitle: 'Open Source',
    shortMeta: 'GSSoC · SSoC · NSoC',
    role: 'Open Source Contributor',
    org: 'GSSoC 2026 · SSoC Season 5 · NSoC',
    tag: 'Open Source',
    summary:
      'Selected contributor across three open-source programs — GirlScript Summer of Code, Social Summer of Code, and NSoC — collaborating on production repositories through pull requests and code reviews.',
    points: [
      'GirlScript Summer of Code (GSSoC 2026) — Contributor badge by GS Labs, GirlScript Foundation',
      'Social Summer of Code (SSoC Season 5) — Verified Contributor (@sudipseth416-cmyk)',
      'NSoC — Tech Contributor shipping fixes and feature improvements',
    ],
    badges: [
      { label: '3 Programs', icon: Layers },
      { label: 'Verified Badges', icon: BadgeCheck },
    ],
    proofLayout: 'grid',
    previewImages: [
      { src: '/ssoc.jpg', alt: 'SSoC Season 5', fit: 'cover', bg: '#140f1c' },
      { src: '/gssoc-logo.png', alt: 'GirlScript Summer of Code', fit: 'contain', bg: '#0b1a16' },
      { src: '/nsoc.jpg', alt: 'NSoC Tech Contributor', fit: 'contain', bg: '#ffffff' },
    ],
    proofs: [
      {
        label: 'GSSoC 2026',
        subtitle: 'Contributor · GS Labs, GirlScript Foundation',
        src: '/gsoc.jpg',
        fit: 'contain',
        bg: '#ffffff',
      },
      {
        label: 'SSoC Season 5',
        subtitle: 'Verified Contributor · @sudipseth416-cmyk',
        src: '/ssoc.jpg',
        fit: 'cover',
        bg: '#140f1c',
      },
      {
        label: 'NSoC',
        subtitle: 'Tech Contributor Badge',
        src: '/nsoc.jpg',
        fit: 'contain',
        bg: '#ffffff',
      },
    ],
    icon: GitPullRequest,
    logo: {
      src: '/gssoc-logo.png',
      alt: 'GirlScript Summer of Code logo',
      fit: 'contain',
      bg: '#0b1a16',
    },
    accent: '#10b981',
    gradient: 'linear-gradient(155deg, #0b3b2e 0%, #0a1f1a 58%, #07120f 100%)',
    current: true,
  },
  {
    id: 'gemini-ambassador',
    index: '04',
    period: 'Aug 2026 – Present',
    shortTitle: 'Gemini Ambassador',
    shortMeta: 'GID-12769 · Google',
    role: 'Gemini Student Ambassador',
    org: 'Google Student Ambassador Program 2026',
    tag: 'Ambassador',
    summary:
      'Selected as the face of Gemini on campus to lead AI innovation, peer workshops, and student developer initiatives around modern generative AI workflows.',
    points: [
      'Driving hands-on AI learning sessions and community experimentation across campus',
      'Connecting student builders with Google Gemini tools and nationwide ambassador programs',
    ],
    badges: [
      { label: 'GID-12769', icon: BadgeCheck },
      { label: 'Official Selection', icon: Sparkles },
    ],
    proofLayout: 'row',
    proofs: [
      {
        label: 'GSA 2026 Selection Email',
        subtitle: 'Google Student Ambassador Program · Aug 5, 2026',
        src: '/gemni%20student%20ambasadar.jpeg',
        fit: 'contain',
        bg: '#0b0b0f',
        meta: 'GID-12769',
      },
    ],
    icon: Sparkles,
    logo: {
      src: '/gemini-logo.jpg',
      alt: 'Google Gemini logo',
      fit: 'cover',
      bg: '#04060b',
    },
    accent: '#3b82f6',
    gradient: 'linear-gradient(155deg, #16305f 0%, #0c1830 58%, #080d18 100%)',
    current: true,
  },
  {
    id: 'iitb-ca',
    index: '05',
    period: 'Jun 2026 – Present',
    shortTitle: 'E-Cell IIT Bombay',
    shortMeta: 'Campus Ambassador',
    role: 'Campus Ambassador',
    org: 'E-Cell, IIT Bombay',
    tag: 'Ambassador',
    summary:
      'Appointed Campus Ambassador for the Entrepreneurship Cell, IIT Bombay, coordinating campus outreach, student participation, and entrepreneurial initiatives.',
    points: [
      'Official offer letter issued on 29 June 2026 by E-Cell, IIT Bombay (Powai, Mumbai)',
      'Driving event awareness, student outreach, and team participation across departments',
    ],
    badges: [
      { label: 'Offer Letter · Jun 2026', icon: BadgeCheck },
      { label: 'Remote Internship', icon: Building2 },
    ],
    proofLayout: 'row',
    proofs: [
      {
        label: 'E-Cell IIT Bombay Offer Letter',
        subtitle: 'Campus Ambassador Program · Issued 29 June 2026',
        src: '/IITB%20CA.jpg',
        fit: 'contain',
        bg: '#ffffff',
      },
    ],
    icon: Building2,
    logo: {
      src: '/iitb-logo.jpg',
      alt: 'IIT Bombay crest logo',
      fit: 'contain',
      bg: '#ffffff',
    },
    accent: '#ef4444',
    gradient: 'linear-gradient(155deg, #52181d 0%, #240e12 58%, #12080a 100%)',
    current: true,
  },
  {
    id: 'yoga-mentor',
    index: '06',
    period: '2023 – Present',
    shortTitle: 'Yoga & Mentorship',
    shortMeta: '70+ Students · Silver',
    role: 'Yoga Teacher & Student Mentor',
    org: 'Wellness Leadership · National-Level Athlete',
    tag: 'Leadership',
    summary:
      'Mentoring over 70+ students in yoga, physical fitness, focus, and holistic discipline — backed by competitive national and state-level achievements.',
    points: [
      'Mentored 70+ students through structured routines balancing strength, flexibility, and consistency',
      'National-Level Silver Medalist in Yoga',
      '3-Time Bengal Champion in competitive yoga',
    ],
    badges: [
      { label: '70+ Students Mentored', icon: Users },
      { label: 'National Silver Medalist', icon: Medal },
      { label: '3× Bengal Champion', icon: Trophy },
    ],
    icon: Medal,
    logo: {
      src: '/yoga-logo.jpg',
      alt: 'Yoga silhouette at sunset',
      fit: 'cover',
      bg: '#1c0f08',
    },
    accent: '#14b8a6',
    gradient: 'linear-gradient(155deg, #0c3d3f 0%, #092024 58%, #071114 100%)',
  },
];

interface LightboxState {
  proofs: ProofItem[];
  index: number;
  entryTitle: string;
}

const emptySubscribe = () => () => {};

function ExperienceCardFace({ entry, isActive }: { entry: TimelineEntry; isActive: boolean }) {
  const Icon = entry.icon;
  return (
    <div
      className="relative flex flex-col justify-between h-full w-full p-5 sm:p-7 lg:p-8 text-white overflow-hidden"
      style={{ background: entry.gradient }}
    >
      {/* Decorative accent glow & glass sheen */}
      <div
        className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full blur-3xl opacity-45"
        style={{ background: entry.accent }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(125deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.03) 26%, transparent 52%, rgba(0,0,0,0.24) 100%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
        style={{
          background: 'linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.48) 100%)',
        }}
      />

      {/* Top row: index + single-line tag pill */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          className="font-mono text-[11px] font-bold tracking-[0.16em] uppercase px-2.5 py-0.5 rounded-full whitespace-nowrap"
          style={{
            background: 'rgba(255,255,255,0.12)',
            border: '1px solid rgba(255,255,255,0.2)',
          }}
        >
          {entry.index}
        </span>
        <span
          className="text-[10px] font-mono uppercase tracking-[0.14em] font-semibold px-2.5 py-0.5 rounded-full whitespace-nowrap"
          style={{
            background: `${entry.accent}30`,
            border: `1px solid ${entry.accent}70`,
            color: '#ffffff',
          }}
        >
          {entry.tag}
        </span>
      </div>

      {/* Center artwork: proof stickers / preview / large emblem */}
      <div className="relative z-10 flex items-center justify-center flex-1 my-3">
        {entry.previewImages && entry.previewImages.length === 3 ? (
          <div className="relative w-full h-[142px] sm:h-[172px] lg:h-[202px] flex items-center justify-center">
            {entry.previewImages.map((img, i) => {
              const transforms = [
                'translateX(-66px) rotate(-11deg) scale(0.9)',
                'translateY(-10px) scale(1.06)',
                'translateX(66px) rotate(11deg) scale(0.9)',
              ];
              return (
                <div
                  key={img.src}
                  className="absolute h-[94px] w-[94px] sm:h-[112px] sm:w-[112px] lg:h-[130px] lg:w-[130px] rounded-2xl overflow-hidden border shadow-2xl flex items-center justify-center"
                  style={{
                    transform: transforms[i],
                    zIndex: i === 1 ? 3 : 2,
                    background: img.bg ?? '#ffffff',
                    borderColor: 'rgba(255,255,255,0.42)',
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.src}
                    alt={img.alt}
                    draggable={false}
                    className={`w-full h-full pointer-events-none ${
                      img.fit === 'contain' ? 'object-contain p-1.5' : 'object-cover'
                    }`}
                  />
                </div>
              );
            })}
          </div>
        ) : entry.previewImages && entry.previewImages.length === 1 ? (
          <div className="relative w-[136px] h-[146px] sm:w-[164px] sm:h-[176px] lg:w-[194px] lg:h-[208px] rounded-3xl overflow-hidden border border-white/30 shadow-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={entry.previewImages[0].src}
              alt={entry.previewImages[0].alt}
              draggable={false}
              className="w-full h-full object-cover object-top pointer-events-none"
            />
            <span
              className="absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full shadow-md"
              style={{
                background: entry.accent,
                color: '#fff',
              }}
            >
              <BadgeCheck className="h-4 w-4" />
            </span>
          </div>
        ) : entry.logo ? (
          <div
            className="relative flex items-center justify-center overflow-hidden rounded-[30px] border shadow-2xl w-[142px] h-[142px] sm:w-[172px] sm:h-[172px] lg:w-[206px] lg:h-[206px]"
            style={{
              background: entry.logo.bg ?? '#ffffff',
              borderColor: `${entry.accent}90`,
              boxShadow: `0 22px 50px -14px ${entry.accent}`,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={entry.logo.src}
              alt={entry.logo.alt}
              draggable={false}
              className={`w-full h-full pointer-events-none ${
                entry.logo.fit === 'cover' ? 'object-cover' : 'object-contain p-3 sm:p-3.5'
              }`}
            />
          </div>
        ) : (
          <div
            className="flex h-28 w-28 sm:h-32 sm:w-32 lg:h-36 lg:w-36 items-center justify-center rounded-[32px] border"
            style={{
              background: `radial-gradient(circle at 30% 25%, ${entry.accent}56 0%, rgba(255,255,255,0.06) 80%)`,
              borderColor: `${entry.accent}88`,
              boxShadow: `0 22px 48px -14px ${entry.accent}`,
            }}
          >
            <Icon className="h-12 w-12 sm:h-14 sm:w-14 lg:h-16 lg:w-16 text-white" />
          </div>
        )}
      </div>

      {/* Bottom text + Open cue on active card */}
      <div className="relative z-10 space-y-2.5">
        <div>
          <div
            className="font-display text-[20px] sm:text-[23px] lg:text-[27px] font-bold tracking-[-0.025em] leading-tight line-clamp-1"
            style={{ color: '#ffffff' }}
          >
            {entry.shortTitle}
          </div>
          <div
            className="text-[12.5px] sm:text-[13.5px] lg:text-[14.5px] font-mono mt-1 truncate"
            style={{ color: 'rgba(255,255,255,0.78)' }}
          >
            {entry.shortMeta}
          </div>
        </div>

        <div
          className="flex items-center justify-between pt-2.5 text-[11px] lg:text-[12px] font-mono uppercase tracking-[0.14em] transition-opacity duration-200"
          style={{
            borderTop: '1px solid rgba(255,255,255,0.14)',
            color: isActive ? '#ffffff' : 'rgba(255,255,255,0.45)',
            opacity: isActive ? 1 : 0.7,
          }}
        >
          <span>{entry.period}</span>
          {isActive && (
            <span
              className="inline-flex items-center gap-1 font-semibold"
              style={{ color: '#fff' }}
            >
              Open
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Experience({ embedded = false }: { embedded?: boolean }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [direction, setDirection] = useState(1);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const detailDragRef = useRef<{ x: number; y: number } | null>(null);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  // Keyboard navigation in full view (Escape returns to fan; Arrows slide between cards)
  useEffect(() => {
    if (selectedIdx === null || lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setSelectedIdx(null);
      } else if (e.key === 'ArrowRight') {
        setDirection(1);
        setSelectedIdx((prev) => {
          const next = ((prev ?? 0) + 1) % timeline.length;
          setActiveIdx(next);
          return next;
        });
      } else if (e.key === 'ArrowLeft') {
        setDirection(-1);
        setSelectedIdx((prev) => {
          const next = ((prev ?? 0) - 1 + timeline.length) % timeline.length;
          setActiveIdx(next);
          return next;
        });
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [selectedIdx, lightbox]);

  // Keyboard navigation inside proof lightbox
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setLightbox(null);
      } else if (e.key === 'ArrowRight' && lightbox.proofs.length > 1) {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.proofs.length } : null
        );
      } else if (e.key === 'ArrowLeft' && lightbox.proofs.length > 1) {
        setLightbox((prev) =>
          prev
            ? { ...prev, index: (prev.index - 1 + prev.proofs.length) % prev.proofs.length }
            : null
        );
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [lightbox]);

  const stepSelected = (dir: number) => {
    const cur = selectedIdx ?? activeIdx;
    const next = (cur + dir + timeline.length) % timeline.length;
    setDirection(dir);
    setActiveIdx(next);
    setSelectedIdx(next);
  };

  const fanCards: CardItem[] = timeline.map((entry, idx) => ({
    id: entry.id,
    alt: `${entry.role} — click to open full view`,
    accent: entry.accent,
    content: <ExperienceCardFace entry={entry} isActive={idx === activeIdx} />,
  }));

  const selectedEntry = selectedIdx !== null ? timeline[selectedIdx] : null;
  const SelectedIcon = selectedEntry?.icon;
  const activeProof = lightbox ? lightbox.proofs[lightbox.index] : null;

  const inner = (
    <SectionFrame
      embedded={embedded}
      className="flex flex-col justify-center min-h-[62vh] sm:min-h-[68vh] pb-6"
    >
      <AnimatePresence mode="wait" initial={false}>
        {selectedEntry === null ? (
          /* FULL-STAGE LARGE SWIPING FAN VIEW (frameless — no outer box) */
          <motion.div
            key="experience-fan-stage"
            data-frameless="true"
            initial={{ opacity: 0, scale: 0.96, y: 18, filter: 'blur(4px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.95, y: -22, filter: 'blur(6px)' }}
            transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
            className="w-full flex flex-col items-center justify-center py-4 sm:py-6"
          >
            <CardFanCarousel
              cards={fanCards}
              activeIndex={activeIdx}
              onActiveChange={setActiveIdx}
              onCardSelect={(idx) => {
                setDirection(1);
                setActiveIdx(idx);
                setSelectedIdx(idx);
              }}
              ariaLabel="Experience and credentials cards"
              hint="Swipe or use arrows · Click center card to open full view"
            />
          </motion.div>
        ) : (
          /* FULL-VIEW SLIDING EXPERIENCE DETAIL MODE */
          <motion.div
            key={`exp-detail-${selectedEntry.id}`}
            initial={{
              opacity: 0,
              x: direction * 64,
              scale: 0.95,
              filter: 'blur(6px)',
            }}
            animate={{
              opacity: 1,
              x: 0,
              scale: 1,
              filter: 'blur(0px)',
            }}
            exit={{
              opacity: 0,
              x: direction * -56,
              scale: 0.96,
              filter: 'blur(5px)',
            }}
            transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
            className="w-full"
            onPointerDown={(e) => {
              detailDragRef.current = { x: e.clientX, y: e.clientY };
            }}
            onPointerUp={(e) => {
              if (!detailDragRef.current) return;
              const dx = e.clientX - detailDragRef.current.x;
              const dy = e.clientY - detailDragRef.current.y;
              detailDragRef.current = null;
              if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.35) {
                stepSelected(dx < 0 ? 1 : -1);
              }
            }}
            onPointerCancel={() => {
              detailDragRef.current = null;
            }}
          >
            <article
              className="pf-card-static rounded-3xl p-5 sm:p-8 lg:p-10 relative overflow-hidden"
              style={{
                borderColor: `${selectedEntry.accent}70`,
                boxShadow: `0 28px 66px -28px ${selectedEntry.accent}80`,
              }}
            >
              <div
                className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full blur-3xl opacity-28"
                style={{ background: selectedEntry.accent }}
              />

              <div className="relative z-10 space-y-6 sm:space-y-7">
                {/* Top Action Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <motion.button
                    type="button"
                    whileHover={{ x: -3 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setSelectedIdx(null)}
                    className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold cursor-pointer"
                    style={{
                      background: 'var(--pf-contrast-bg)',
                      color: 'var(--pf-contrast-fg)',
                    }}
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Back to Cards</span>
                  </motion.button>

                  <div className="flex items-center gap-2">
                    <span
                      className="text-[12.5px] font-mono font-semibold tabular-nums mr-1"
                      style={{ color: 'var(--pf-muted)' }}
                    >
                      {selectedEntry.index} / 0{timeline.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => stepSelected(-1)}
                      aria-label="Previous experience"
                      className="h-10 w-10 rounded-full pf-chip flex items-center justify-center cursor-pointer transition-colors hover:border-[var(--sec-accent)]"
                      style={{ color: 'var(--pf-text)' }}
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepSelected(1)}
                      aria-label="Next experience"
                      className="h-10 w-10 rounded-full pf-chip flex items-center justify-center cursor-pointer transition-colors hover:border-[var(--sec-accent)]"
                      style={{ color: 'var(--pf-text)' }}
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Hero Identity */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                  {selectedEntry.logo ? (
                    <motion.div
                      initial={{ scale: 0.84, rotate: -4 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                      className="h-20 w-20 sm:h-24 sm:w-24 rounded-3xl shrink-0 overflow-hidden border flex items-center justify-center"
                      style={{
                        background: selectedEntry.logo.bg ?? '#ffffff',
                        borderColor: `${selectedEntry.accent}88`,
                        boxShadow: `0 0 36px -10px ${selectedEntry.accent}`,
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={selectedEntry.logo.src}
                        alt={selectedEntry.logo.alt}
                        className={`w-full h-full ${
                          selectedEntry.logo.fit === 'cover' ? 'object-cover' : 'object-contain p-2'
                        }`}
                      />
                    </motion.div>
                  ) : (
                    SelectedIcon && (
                      <motion.div
                        initial={{ scale: 0.84, rotate: -6 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                        className="h-18 w-18 sm:h-22 sm:w-22 rounded-3xl shrink-0 flex items-center justify-center border"
                        style={{
                          background: `radial-gradient(circle at 30% 25%, ${selectedEntry.accent}42 0%, var(--pf-panel-bg) 82%)`,
                          borderColor: `${selectedEntry.accent}88`,
                          color: selectedEntry.accent,
                          boxShadow: `0 0 36px -10px ${selectedEntry.accent}`,
                        }}
                      >
                        <SelectedIcon className="h-9 w-9 sm:h-10 sm:w-10" />
                      </motion.div>
                    )
                  )}

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span
                        className="text-[11.5px] font-mono font-semibold tracking-wider tabular-nums"
                        style={{ color: selectedEntry.accent }}
                      >
                        {selectedEntry.period}
                      </span>
                      {selectedEntry.current && (
                        <span
                          className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider font-semibold"
                          style={{
                            background: `${selectedEntry.accent}20`,
                            color: selectedEntry.accent,
                          }}
                        >
                          <span
                            className="h-1.5 w-1.5 rounded-full animate-pulse"
                            style={{ background: selectedEntry.accent }}
                          />
                          Active
                        </span>
                      )}
                      <span className="pf-chip rounded-full px-2.5 py-0.5 text-[11px] font-medium">
                        {selectedEntry.tag}
                      </span>
                    </div>

                    <h3
                      className="font-display text-[26px] sm:text-[34px] lg:text-[40px] font-extrabold tracking-[-0.03em] leading-[1.08]"
                      style={{ color: 'var(--pf-text)' }}
                    >
                      {selectedEntry.role}
                    </h3>
                    <p
                      className="text-[14.5px] sm:text-[16.5px] font-medium mt-1.5"
                      style={{ color: selectedEntry.accent }}
                    >
                      {selectedEntry.org}
                    </p>
                  </div>
                </div>

                {/* Verified Highlight Badges */}
                {selectedEntry.badges && selectedEntry.badges.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {selectedEntry.badges.map((badge) => {
                      const BadgeIcon = badge.icon;
                      return (
                        <span
                          key={badge.label}
                          className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-mono font-semibold"
                          style={{
                            background: `${selectedEntry.accent}18`,
                            border: `1px solid ${selectedEntry.accent}50`,
                            color: selectedEntry.accent,
                          }}
                        >
                          <BadgeIcon className="h-3.5 w-3.5 shrink-0" />
                          {badge.label}
                        </span>
                      );
                    })}
                  </div>
                )}

                {/* Summary */}
                <p
                  className="text-[16px] sm:text-[18px] leading-[1.68] max-w-[64ch]"
                  style={{ color: 'var(--pf-text-secondary)' }}
                >
                  {selectedEntry.summary}
                </p>

                {/* Key Highlights */}
                <div
                  className="rounded-2xl p-4 sm:p-6 space-y-3"
                  style={{
                    background: 'var(--pf-chip-bg)',
                    border: '1px solid var(--pf-border)',
                  }}
                >
                  <div
                    className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] font-semibold"
                    style={{ color: selectedEntry.accent }}
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Highlights &amp; Impact</span>
                  </div>
                  <div className="space-y-2.5">
                    {selectedEntry.points.map((pt) => (
                      <div
                        key={pt}
                        className="flex items-start gap-3 text-[14.5px] sm:text-[15.5px] leading-relaxed"
                        style={{ color: 'var(--pf-text-secondary)' }}
                      >
                        <span
                          className="mt-[9px] h-2 w-2 rounded-full shrink-0"
                          style={{ background: selectedEntry.accent }}
                        />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Agency Website CTA */}
                {selectedEntry.link && (
                  <div>
                    <a
                      href={selectedEntry.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[14px] font-semibold transition-transform hover:-translate-y-0.5 active:translate-y-0"
                      style={{
                        background: 'var(--pf-contrast-bg)',
                        color: 'var(--pf-contrast-fg)',
                      }}
                    >
                      <Globe className="h-4 w-4" />
                      <span>{selectedEntry.link.label}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                )}

                {/* Verified Proofs & Badges */}
                {selectedEntry.proofs && selectedEntry.proofs.length > 0 && (
                  <div
                    className="pt-5"
                    style={{ borderTop: '1px solid var(--pf-border)' }}
                  >
                    <div
                      className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.2em] font-semibold mb-3"
                      style={{ color: 'var(--pf-muted)' }}
                    >
                      <BadgeCheck className="h-4 w-4" style={{ color: selectedEntry.accent }} />
                      <span>
                        {selectedEntry.proofs.length > 1
                          ? 'Verified Badges & Proofs'
                          : 'Verified Proof'}
                      </span>
                    </div>

                    {selectedEntry.proofLayout === 'grid' ? (
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {selectedEntry.proofs.map((proof, pIdx) => (
                          <button
                            key={proof.src}
                            type="button"
                            onClick={() =>
                              setLightbox({
                                proofs: selectedEntry.proofs!,
                                index: pIdx,
                                entryTitle: selectedEntry.role,
                              })
                            }
                            className="group/proof text-left rounded-2xl overflow-hidden border transition-all duration-200 hover:-translate-y-0.5 cursor-pointer flex flex-col"
                            style={{
                              background: 'var(--pf-surface-strong)',
                              borderColor: 'var(--pf-border)',
                            }}
                          >
                            <div
                              className="relative h-32 sm:h-36 w-full overflow-hidden flex items-center justify-center"
                              style={{ background: proof.bg ?? '#ffffff' }}
                            >
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={proof.src}
                                alt={proof.label}
                                className={`w-full h-full transition-transform duration-300 group-hover/proof:scale-105 ${
                                  proof.fit === 'contain' ? 'object-contain p-2' : 'object-cover'
                                }`}
                              />
                              <span
                                className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full opacity-0 group-hover/proof:opacity-100 transition-opacity"
                                style={{ background: 'rgba(0,0,0,0.68)', color: '#fff' }}
                              >
                                <Eye className="h-3.5 w-3.5" />
                              </span>
                            </div>
                            <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                              <div className="min-w-0">
                                <div
                                  className="text-[12.5px] font-bold truncate"
                                  style={{ color: 'var(--pf-text)' }}
                                >
                                  {proof.label}
                                </div>
                                <div
                                  className="text-[11px] truncate"
                                  style={{ color: 'var(--pf-muted)' }}
                                >
                                  Tap to inspect
                                </div>
                              </div>
                              <ArrowUpRight
                                className="h-4 w-4 shrink-0 opacity-60 group-hover/proof:opacity-100 transition-opacity"
                                style={{ color: selectedEntry.accent }}
                              />
                            </div>
                          </button>
                        ))}
                      </div>
                    ) : (
                      selectedEntry.proofs.map((proof, pIdx) => (
                        <button
                          key={proof.src}
                          type="button"
                          onClick={() =>
                            setLightbox({
                              proofs: selectedEntry.proofs!,
                              index: pIdx,
                              entryTitle: selectedEntry.role,
                            })
                          }
                          className="group/proof w-full flex items-center gap-3.5 rounded-2xl p-3 border text-left transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
                          style={{
                            background: 'var(--pf-surface-strong)',
                            borderColor: 'var(--pf-border)',
                          }}
                        >
                          <div
                            className="h-16 w-16 sm:h-20 sm:w-20 rounded-xl overflow-hidden shrink-0 border flex items-center justify-center"
                            style={{
                              background: proof.bg ?? '#0b0b0f',
                              borderColor: 'var(--pf-border)',
                            }}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={proof.src}
                              alt={proof.label}
                              className="w-full h-full object-cover transition-transform duration-300 group-hover/proof:scale-105"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div
                              className="text-[14px] font-bold truncate"
                              style={{ color: 'var(--pf-text)' }}
                            >
                              {proof.label}
                            </div>
                            <div
                              className="text-[12px] truncate mt-0.5"
                              style={{ color: 'var(--pf-muted)' }}
                            >
                              {proof.subtitle}
                            </div>
                          </div>
                          <span
                            className="shrink-0 inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-semibold"
                            style={{
                              background: `${selectedEntry.accent}1c`,
                              border: `1px solid ${selectedEntry.accent}45`,
                              color: selectedEntry.accent,
                            }}
                          >
                            <Eye className="h-3.5 w-3.5" />
                            <span className="hidden sm:inline">View Proof</span>
                            <span className="sm:hidden">View</span>
                          </span>
                        </button>
                      ))
                    )}
                  </div>
                )}

                {/* Subtle swipe cue */}
                <div
                  className="text-center text-[11px] font-mono tracking-wide pt-1"
                  style={{ color: 'var(--pf-muted)' }}
                >
                  Swipe left or right · Use arrow keys to slide between experiences
                </div>
              </div>
            </article>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-Screen Proof / Offer Letter Lightbox */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {lightbox && activeProof && (
              <motion.div
                key="exp-proof-lightbox"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setLightbox(null)}
                className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6"
                style={{
                  background: 'rgba(4, 6, 12, 0.86)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                }}
                role="dialog"
                aria-modal="true"
                aria-label={activeProof.label}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-2xl rounded-2xl border overflow-hidden shadow-2xl"
                  style={{
                    background: '#0d1017',
                    borderColor: 'rgba(255,255,255,0.16)',
                    color: '#f5f4f0',
                  }}
                >
                  <div
                    className="flex items-center justify-between gap-3 px-4 py-3 sm:px-5"
                    style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[14px] sm:text-[15px] font-bold truncate">
                          {activeProof.label}
                        </span>
                        {activeProof.meta && (
                          <span className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-mono font-semibold bg-blue-500/20 text-blue-300 border border-blue-400/30">
                            {activeProof.meta}
                          </span>
                        )}
                      </div>
                      <p className="text-[11.5px] text-white/60 truncate mt-0.5">
                        {activeProof.subtitle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setLightbox(null)}
                      aria-label="Close proof preview"
                      className="h-9 w-9 rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-colors hover:bg-white/15"
                      style={{ background: 'rgba(255,255,255,0.08)', color: '#fff' }}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div
                    className="relative flex items-center justify-center p-3 sm:p-5 max-h-[72vh] overflow-auto"
                    style={{ background: activeProof.bg ?? '#0b0b0f' }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={activeProof.src}
                      alt={activeProof.label}
                      className="max-h-[66vh] w-auto max-w-full rounded-lg object-contain shadow-lg"
                    />
                  </div>

                  {lightbox.proofs.length > 1 && (
                    <div
                      className="flex items-center justify-between gap-3 px-4 py-2.5 sm:px-5"
                      style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}
                    >
                      <span className="text-[11.5px] font-mono text-white/60 tabular-nums">
                        {lightbox.index + 1} / {lightbox.proofs.length} · {lightbox.entryTitle}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setLightbox((prev) =>
                              prev
                                ? {
                                    ...prev,
                                    index: (prev.index - 1 + prev.proofs.length) % prev.proofs.length,
                                  }
                                : null
                            )
                          }
                          aria-label="Previous proof"
                          className="h-8 w-8 rounded-full flex items-center justify-center cursor-pointer transition-colors hover:bg-white/15"
                          style={{ background: 'rgba(255,255,255,0.08)', color: '#fff' }}
                        >
                          <ArrowLeft className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setLightbox((prev) =>
                              prev ? { ...prev, index: (prev.index + 1) % prev.proofs.length } : null
                            )
                          }
                          aria-label="Next proof"
                          className="h-8 w-8 rounded-full flex items-center justify-center cursor-pointer transition-colors hover:bg-white/15"
                          style={{ background: 'rgba(255,255,255,0.08)', color: '#fff' }}
                        >
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </SectionFrame>
  );

  if (embedded) return inner;

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 relative z-10">{inner}</div>
    </section>
  );
}
