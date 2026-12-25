'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {
  ArrowDown,
  ArrowUp,
  BadgeCheck,
  ChevronDown,
  ChevronUp,
  X,
} from 'lucide-react';
import { InteractiveTravelCard } from '@/components/ui/3d-card';
import {
  EDITORIAL_EASE,
  SectionFrame,
} from '@/components/ui/section-motion';
import { ScrollProgressContext } from '@/components/ui/section-motion';
import { useContext } from 'react';

interface ProofAsset {
  label: string;
  subtitle: string;
  src: string;
  fit: 'contain' | 'cover';
  bg?: string;
}

interface HonorItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  event: string;
  year: string;
  category: 'Hackathons' | 'Leadership' | 'Recognition';
  rank: string;
  accent: string;
  imageUrl: string;
  imageFit?: 'cover' | 'contain';
  imagePosition?: string;
  imageBg?: string;
  desc: string;
  actionText: string;
  href?: string;
  hrefLabel?: string;
  highlights?: string[];
  proofs?: ProofAsset[];
}

const honors: HonorItem[] = [
  {
    id: 'sih-2026',
    index: '01',
    title: 'SIH 2026 · Team STRATIX',
    subtitle: 'Team Leader · Nominated by Techno Main Salt Lake',
    event: 'Smart India Hackathon 2026 (Internal College Selection)',
    year: '2026',
    category: 'Hackathons',
    rank: 'Nominated · Leader',
    accent: '#f97316',
    imageUrl: '/sih2026-team.jpg',
    imageFit: 'cover',
    imagePosition: '50% 24%',
    imageBg: '#17100c',
    desc: 'Led Team STRATIX to clear the Smart India Hackathon 2026 internal college selection at Techno Main Salt Lake, earning official institutional nomination for final-round submission.',
    actionText: 'View Nomination Letter',
    proofs: [
      {
        label: 'Official Nomination Letter',
        subtitle: 'Smart India Hackathon 2026 · Signed Oct 28, 2026 · Principal, TMSL',
        src: '/sih2026-nomination.jpg',
        fit: 'contain',
        bg: '#ffffff',
      },
    ],
  },
  {
    id: 'prodx',
    index: '02',
    title: 'Second Runner-Up',
    subtitle: 'MyCity Hackathon 1 (PRODX) · Solo Developer',
    event: 'MyCity Hackathon 1 (PRODX) · MyCity Services',
    year: '2026',
    category: 'Hackathons',
    rank: '3rd Place · Solo',
    accent: '#f59e0b',
    imageUrl: '/mycity-prodx-cert.jpg',
    imageFit: 'contain',
    imagePosition: 'center',
    imageBg: '#120e07',
    desc: 'Secured Second Runner-Up solo in MyCity Hackathon 1 (PRODX) by MyCity Services (18 Jul – 06 Aug 2026), owning problem discovery, engineering, debugging, and prototype delivery end to end.',
    actionText: 'View Certificate',
    proofs: [
      {
        label: 'Second Runner-Up Certificate',
        subtitle: 'MyCity Hackathon 1 (PRODX) · 18 Jul – 06 Aug 2026 · Individual Participation',
        src: '/mycity-prodx-cert.jpg',
        fit: 'contain',
        bg: '#ffffff',
      },
    ],
  },
  {
    id: 'cyphersnova',
    index: '03',
    title: 'Best UI Award · RapidAid',
    subtitle: "CyphersNova Innovation Hackathon '26 · Team HackHeal",
    event: "CyphersNova's Innovation Hackathon 2026 (12-Hour)",
    year: '2026',
    category: 'Hackathons',
    rank: 'Best UI · Winner',
    accent: '#8b5cf6',
    imageUrl: '/cyphersnova-best-ui-cert.jpg',
    imageFit: 'contain',
    imagePosition: 'center',
    imageBg: '#060a14',
    desc: 'Won Best UI in an intense 12-hour hackathon with Team HackHeal (with Poushali Chatterjee) for RapidAid — an AI-powered emergency coordination platform for citizens, ambulances, and hospitals.',
    highlights: [
      'One-tap SOS activation & real-time ambulance tracking',
      'AI-assisted first-aid guidance & early hospital preparedness',
      'Certificate ID: DF9143674957 · Issued June 1, 2026',
    ],
    href: 'https://lnkd.in/g-3etGks',
    hrefLabel: 'View GitHub Repo',
    actionText: 'View Certificate & Details',
    proofs: [
      {
        label: 'Best UI Certificate · CyphersNova 2026',
        subtitle: 'Team HackHeal · Project: RapidAid · ID: DF9143674957 · Issued June 1, 2026',
        src: '/cyphersnova-best-ui-cert.jpg',
        fit: 'contain',
        bg: '#060a14',
      },
    ],
  },
  {
    id: 'hackyard',
    index: '04',
    title: 'National Finalist · BLOOD-Z',
    subtitle: 'Hackyard Build 2026 · IIT Guwahati (24–25 Oct)',
    event: 'Hackyard Build 2026 · IIT Guwahati',
    year: '2026',
    category: 'Hackathons',
    rank: 'In-Person Finalist',
    accent: '#0ea5e9',
    imageUrl: '/iitg-logo.jpg',
    imageFit: 'contain',
    imagePosition: 'center',
    imageBg: '#f8fafc',
    desc: 'Selected from thousands of applicants for the in-person round of Hackyard Build 2026 at IIT Guwahati (24–25 Oct 2026) with Team BLOOD-Z, building PulseBridge — Connecting Every Emergency to the Right Care.',
    highlights: [
      'Selected from thousands of applicants for technical depth, originality & real-world impact',
      'Project: PulseBridge — Connecting Every Emergency to the Right Care',
      'Team BLOOD-Z: Aniruddha Paul, Soham Jana & Debopriyo Ghosh',
    ],
    actionText: 'View Selection Proof',
    proofs: [
      {
        label: 'Hackyard Build 2026 · Selection Notice',
        subtitle: 'In-Person Round at IIT Guwahati · 24–25 October 2026 · Project: BLOOD-Z',
        src: '/hackyard-iitg-proof.jpg',
        fit: 'contain',
        bg: '#0b0e14',
      },
    ],
  },
  {
    id: 'launchx-ju',
    index: '05',
    title: 'LaunchX 2026 · Top 16',
    subtitle: "E-Cell, Jadavpur University · E-Summit '26 · Team BLOOD-Z",
    event: 'LaunchX 2026 · K P Basu Memorial Hall, Jadavpur University',
    year: '2026',
    category: 'Hackathons',
    rank: 'Top 16 Finalist',
    accent: '#dc2626',
    imageUrl: '/ju-logo.jpg',
    imageFit: 'contain',
    imagePosition: 'center',
    imageBg: '#fff8f8',
    desc: "Reached the Top 16 finalist teams at LaunchX 2026 (E-Summit '26 by E-Cell, Jadavpur University) with Team BLOOD-Z, pitching live in a 5-minute presentation followed by a 2-minute rapid-fire Q&A.",
    highlights: [
      'Final Round: 21st November 2026 · K P Basu Memorial Hall, JU',
      'Format: 5-minute live pitch + 2-minute rebuttal / rapid-fire Q&A',
      'Team BLOOD-Z: Aniruddha Paul, Soham Jana & Debopriyo Ghosh',
    ],
    actionText: 'View Selection & Stage Proof',
    proofs: [
      {
        label: 'Selection Email',
        subtitle: 'Jadavpur University Entrepreneurship Cell · LaunchX 2026 Final Round',
        src: '/launchx-ju-proof.jpg',
        fit: 'contain',
        bg: '#0b0e14',
      },
      {
        label: 'Final Round Stage Photo',
        subtitle: "E-Summit '26 · K P Basu Memorial Hall, Jadavpur University",
        src: '/launchx-ju-stage.jpg',
        fit: 'contain',
        bg: '#0b0b0f',
      },
    ],
  },
  {
    id: 'the-escape-2026',
    index: '06',
    title: 'THE ESCAPE 2026 · PulseBridge',
    subtitle: 'Idea to AI Startup · Techno India University · Team Lead',
    event: 'THE ESCAPE – Idea to AI Startup (Techno India University)',
    year: '2026',
    category: 'Hackathons',
    rank: 'Pitching Round',
    accent: '#ec4899',
    imageUrl: '/the-escape-2026.jpg',
    imageFit: 'cover',
    imagePosition: '50% 44%',
    imageBg: '#180c12',
    desc: 'Cleared idea and PPT screening rounds with Team BLOOD-Z to pitch PulseBridge live at THE ESCAPE – Idea to AI Startup (30 Nov – 1 Dec 2026), addressing gaps in hospital management systems.',
    highlights: [
      'Event & Dates: Techno India University · 30 Nov – 1 Dec 2026',
      'Judges from Vapi, IIM Calcutta Innovation Park, Red Hat, Divvy & XJTLU',
      'Team BLOOD-Z: Sudip Seth (Lead), Aniruddha Paul, Soham Jana & Ananya Porel',
    ],
    actionText: 'View Pitching Moment',
    proofs: [
      {
        label: 'Live Pitch at THE ESCAPE 2026',
        subtitle: 'Team BLOOD-Z presenting PulseBridge · Techno India University',
        src: '/the-escape-2026.jpg',
        fit: 'contain',
        bg: '#0b0b0f',
      },
    ],
  },
  {
    id: 'founders-house-2026',
    index: '07',
    title: "Founders' House 2026 · Top 4",
    subtitle: '72+ Hr Residential Startup Sprint · Kolkata · Team BLOOD-Z',
    event: "Founders' House 2026 · Hult Prize TIU, Techno India University & AIC Techno",
    year: '2026',
    category: 'Hackathons',
    rank: 'Top 4 Finalist',
    accent: '#eab308',
    imageUrl: '/founders-house-stage.jpg',
    imageFit: 'cover',
    imagePosition: '50% 42%',
    imageBg: '#191308',
    desc: "Selected among the Top 11 teams nationwide after screening for the 72+ hour residential startup incubation sprint at Founders' House 2026 Kolkata — shipped a live working demo (DawaSetu) and finished in the Top 4.",
    highlights: [
      'National-level startup incubation hackathon: Top 11 selected → Top 4 finish',
      'Organized by Hult Prize TIU, Techno India University & AIC Techno',
      'Team BLOOD-Z: Sudip Seth, Aniruddha Paul, Soham Jana & Ananya Porel',
    ],
    actionText: 'View Event Gallery (5)',
    proofs: [
      {
        label: 'Live Demo',
        subtitle: 'Building & presenting DawaSetu live during the 72+ hour sprint',
        src: '/founders-house-demo.jpg',
        fit: 'contain',
        bg: '#0b0b0f',
      },
      {
        label: 'Jury Review',
        subtitle: 'Feedback & startup evaluation round with mentors and jury',
        src: '/founders-house-jury.jpg',
        fit: 'contain',
        bg: '#0b0b0f',
      },
      {
        label: 'Mentors & Cohort 1',
        subtitle: "Team BLOOD-Z with mentors & fellow builders at Founders' House 2026",
        src: '/founders-house-cohort1.jpg',
        fit: 'contain',
        bg: '#0b0b0f',
      },
      {
        label: 'Mentors & Cohort 2',
        subtitle: "Interactive session & group photo at Founders' House Kolkata",
        src: '/founders-house-cohort2.jpg',
        fit: 'contain',
        bg: '#0b0b0f',
      },
      {
        label: 'Full Cohort',
        subtitle: "All 11 finalist teams, mentors & organizers at Founders' House 2026",
        src: '/founders-house-group.jpg',
        fit: 'contain',
        bg: '#0b0b0f',
      },
    ],
  },
  {
    id: 'gemini',
    index: '08',
    title: 'Gemini Student Ambassador',
    subtitle: 'Google Gemini Campus Program · 2026–27',
    event: 'Google Gemini Campus Program',
    year: '2026–27',
    category: 'Leadership',
    rank: 'GID-12769',
    accent: '#3b82f6',
    imageUrl: '/gemini-logo.jpg',
    imageFit: 'cover',
    imagePosition: 'center',
    imageBg: '#04060b',
    desc: 'Selected as the face of Gemini on campus to drive AI innovation, peer workshops, and student developer community programs.',
    actionText: 'View Proof & Details',
    proofs: [
      {
        label: 'GSA 2026 Selection Email',
        subtitle: 'Google Student Ambassador Program · GID-12769 · Aug 5, 2026',
        src: '/gemni%20student%20ambasadar.jpeg',
        fit: 'contain',
        bg: '#0b0b0f',
      },
    ],
  },
  {
    id: 'iitb',
    index: '09',
    title: 'Campus Ambassador',
    subtitle: 'E-Cell, IIT Bombay · 2026–27',
    event: 'E-Cell, IIT Bombay',
    year: '2026–27',
    category: 'Leadership',
    rank: 'Appointed',
    accent: '#ef4444',
    imageUrl: '/iitb-logo.jpg',
    imageFit: 'contain',
    imagePosition: 'center',
    imageBg: '#f6f6f7',
    desc: 'Official Campus Ambassador for the Entrepreneurship Cell, IIT Bombay — driving outreach and entrepreneurial initiatives.',
    actionText: 'View Offer Letter',
    proofs: [
      {
        label: 'E-Cell IIT Bombay Offer Letter',
        subtitle: 'Campus Ambassador Program · Issued 29 June 2026',
        src: '/IITB%20CA.jpg',
        fit: 'contain',
        bg: '#ffffff',
      },
    ],
  },
  {
    id: 'opensource',
    index: '10',
    title: 'Open Source Contributor',
    subtitle: "GSSoC'26 · SSoC S5 · NSoC · 2026",
    event: 'GSSoC 2026 · SSoC Season 5 · NSoC',
    year: '2026',
    category: 'Recognition',
    rank: '3 Programs',
    accent: '#10b981',
    imageUrl: '/opensource-card.png',
    imageFit: 'contain',
    imagePosition: 'center',
    imageBg: '#16110e',
    desc: 'Selected contributor across GirlScript Summer of Code, Social Summer of Code (Season 5), and NSoC.',
    actionText: 'View Verified Badges',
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
  },
  {
    id: 'yoga-nmmse',
    index: '11',
    title: 'National Yoga Medalist & Scholar',
    subtitle: 'Silver Medalist · 3× Bengal Champion · NMMSE',
    event: 'National & State Yoga · NMMSE Scholarship',
    year: '2021+',
    category: 'Recognition',
    rank: 'Silver · 3×',
    accent: '#14b8a6',
    imageUrl: '/yoga-logo.jpg',
    imageFit: 'cover',
    imagePosition: 'center',
    imageBg: '#1a0c05',
    desc: 'National-Level Silver Medalist in Yoga, 3-Time Bengal Champion mentoring 70+ students, and recipient of the NMMSE Govt. Scholarship.',
    actionText: 'View Honor Details',
  },
];

const emptySubscribe = () => () => {};

function StackedHonorCard({
  item,
  index,
  progress,
  isActive,
  onSelect,
}: {
  item: HonorItem;
  index: number;
  progress: MotionValue<number>;
  isActive: boolean;
  onSelect: () => void;
}) {
  // delta = 0 when active, < 0 when receding backward, > 0 when incoming from below
  const y = useTransform(progress, (p) => {
    const d = index - p;
    if (d >= 0) return `${Math.min(1.2, d) * 108}%`;
    return `${Math.max(-2.2, d) * 38}px`;
  });

  const scale = useTransform(progress, (p) => {
    const d = index - p;
    if (d >= 0) return Math.max(0.94, 1 - d * 0.035);
    return Math.max(0.72, 1 + d * 0.14);
  });

  const opacity = useTransform(progress, (p) => {
    const d = index - p;
    if (d > 1.05) return 0;
    if (d >= 0) return 1;
    return Math.max(0, 1 + d * 0.85);
  });

  const rotateX = useTransform(progress, (p) => {
    const d = index - p;
    if (d >= 0) return 0;
    return Math.max(-12, d * 8);
  });

  const filter = useTransform(progress, (p) => {
    const d = index - p;
    if (d >= 0) return 'none';
    const blur = Math.min(7, Math.abs(d) * 4.5);
    return blur < 0.1 ? 'none' : `blur(${blur.toFixed(1)}px)`;
  });

  return (
    <motion.div
      style={{
        y,
        scale,
        opacity,
        rotateX,
        filter,
        zIndex: 20 + index,
        transformOrigin: 'center top',
        pointerEvents: isActive ? 'auto' : 'none',
      }}
      className="absolute inset-0 flex items-center justify-center px-2.5 pt-1.5 pb-13 sm:px-14 sm:pt-2 sm:pb-12 will-change-transform"
    >
      <div
        className="w-full h-full flex items-center justify-center"
        style={{ perspective: '1200px' }}
      >
        <InteractiveTravelCard
          eyebrow={`${item.index} · ${item.category} · ${item.year}`}
          title={item.title}
          subtitle={item.subtitle}
          badge={item.rank}
          description={item.desc}
          accent={item.accent}
          imageUrl={item.imageUrl}
          imageFit={item.imageFit}
          imagePosition={item.imagePosition}
          imageBg={item.imageBg}
          actionText={item.actionText}
          href={item.href}
          onActionClick={onSelect}
          className="w-full max-w-[390px] h-full max-h-[470px] sm:max-w-[540px] sm:max-h-[520px] lg:max-w-[740px] lg:max-h-[min(74vh,580px)]"
        />
      </div>
    </motion.div>
  );
}

export default function Achievements({ embedded = false }: { embedded?: boolean }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const reportProgress = useContext(ScrollProgressContext);
  const [activeIdx, setActiveIdx] = useState(0);
  const [selected, setSelected] = useState<HonorItem | null>(null);
  const [proofIdx, setProofIdx] = useState(0);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const rawProgress = useMotionValue(0);
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 180,
    damping: 26,
    mass: 0.65,
  });

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setSelected(null);
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [selected]);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const stepH = el.clientHeight || 1;
    const maxScroll = Math.max(1, el.scrollHeight - el.clientHeight);
    const p = Math.max(0, Math.min(honors.length - 1, el.scrollTop / stepH));
    rawProgress.set(p);
    const nearest = Math.round(p);
    if (nearest !== activeIdx) setActiveIdx(nearest);
    reportProgress?.(Math.min(1, Math.max(0, el.scrollTop / maxScroll)));
  };

  const jumpTo = (target: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(honors.length - 1, target));
    el.scrollTo({ top: clamped * el.clientHeight, behavior: 'smooth' });
  };

  const activeProof = selected?.proofs?.[proofIdx];

  const inner = (
    <SectionFrame
      embedded={embedded}
      className={embedded ? 'relative flex flex-col h-full min-h-0' : 'relative flex flex-col'}
    >
      <div
        data-frameless="true"
        className={
          embedded
            ? 'relative w-full h-full min-h-0'
            : 'relative w-full h-[calc(100svh-140px)] min-h-[460px] max-h-[680px]'
        }
      >
        {/* Scroll-snap vertical track driving 1-card-at-a-time 3D stack */}
        <div
          ref={scrollRef}
          data-lenis-prevent
          tabIndex={0}
          onWheel={(e) => e.stopPropagation()}
          onScroll={handleScroll}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown' || e.key === 'PageDown') {
              e.preventDefault();
              jumpTo(activeIdx + 1);
            } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
              e.preventDefault();
              jumpTo(activeIdx - 1);
            }
          }}
          className="relative w-full h-full overflow-y-auto snap-y snap-mandatory kc-deck-scroll outline-none"
          style={{
            scrollBehavior: 'smooth',
            overscrollBehavior: 'contain',
            WebkitOverflowScrolling: 'touch',
          }}
        >
          {/* Exact N× viewport track so CSS percentages match container height on every screen */}
          <div
            className="relative w-full"
            style={{ height: `${honors.length * 100}%` }}
          >
            {/* Invisible scroll-snap stops (each = exactly 1/N of track = 100% of viewport) */}
            <div className="absolute inset-0 flex flex-col pointer-events-none">
              {honors.map((h) => (
                <div
                  key={`snap-${h.id}`}
                  className="w-full flex-1 snap-start snap-always"
                />
              ))}
            </div>

            {/* Sticky 3D Card Stage (1/N of track = exact full viewport height) */}
            <div
              className="sticky top-0 w-full flex items-center justify-center overflow-hidden pointer-events-none"
              style={{ height: `${100 / honors.length}%` }}
            >
            <div className="relative w-full h-full flex items-center justify-center">
              {honors.map((item, idx) => (
                <StackedHonorCard
                  key={item.id}
                  item={item}
                  index={idx}
                  progress={smoothProgress}
                  isActive={idx === activeIdx}
                  onSelect={() => {
                    setProofIdx(0);
                    setSelected(item);
                  }}
                />
              ))}
            </div>

            {/* Right-edge desktop vertical controls */}
            <div className="hidden sm:flex flex-col items-center gap-2.5 absolute right-2 lg:right-4 top-1/2 -translate-y-1/2 z-50 pointer-events-auto">
              <button
                type="button"
                onClick={() => jumpTo(activeIdx - 1)}
                disabled={activeIdx === 0}
                aria-label="Previous achievement"
                className="h-9 w-9 rounded-full flex items-center justify-center cursor-pointer transition-all hover:scale-105 disabled:opacity-30 disabled:cursor-not-allowed"
                style={{
                  background: 'var(--pf-surface-strong)',
                  border: '1px solid var(--pf-border-strong)',
                  color: 'var(--pf-text)',
                  backdropFilter: 'blur(12px)',
                }}
              >
                <ChevronUp className="h-4 w-4" />
              </button>

              <div className="flex flex-col items-center gap-2 py-1" role="tablist" aria-label="Achievements">
                {honors.map((h, i) => {
                  const isAct = i === activeIdx;
                  return (
                    <button
                      key={h.id}
                      type="button"
                      role="tab"
                      aria-selected={isAct}
                      title={h.title}
                      onClick={() => jumpTo(i)}
                      className="rounded-full transition-all duration-300 cursor-pointer w-2"
                      style={{
                        height: isAct ? '22px' : '8px',
                        background: isAct ? h.accent : 'var(--pf-border-strong)',
                      }}
                    />
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => jumpTo(activeIdx + 1)}
                disabled={activeIdx === honors.length - 1}
                aria-label="Next achievement"
                className="h-9 w-9 rounded-full flex items-center justify-center cursor-pointer transition-all hover:scale-105 disabled:opacity-30 disabled:cursor-not-allowed"
                style={{
                  background: 'var(--pf-surface-strong)',
                  border: '1px solid var(--pf-border-strong)',
                  color: 'var(--pf-text)',
                  backdropFilter: 'blur(12px)',
                }}
              >
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>

            {/* Bottom counter & scroll cue */}
            <div className="absolute bottom-2 sm:bottom-3 inset-x-0 flex items-center justify-center gap-2.5 sm:gap-3 z-50 pointer-events-auto">
              <span
                className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-mono font-semibold tabular-nums"
                style={{
                  background: 'var(--pf-panel-bg)',
                  border: '1px solid var(--pf-border-strong)',
                  color: 'var(--pf-text)',
                  backdropFilter: 'blur(12px)',
                }}
              >
                <span style={{ color: honors[activeIdx].accent }}>
                  {honors[activeIdx].index}
                </span>
                <span style={{ color: 'var(--pf-muted)' }}>
                  / {String(honors.length).padStart(2, '0')}
                </span>
                <span className="hidden sm:inline" style={{ color: 'var(--pf-muted)' }}>
                  ·
                </span>
                <span className="hidden sm:inline-flex items-center gap-1" style={{ color: 'var(--pf-muted)' }}>
                  {activeIdx < honors.length - 1 ? (
                    <>
                      Scroll for next
                      <ArrowDown className="h-3 w-3" />
                    </>
                  ) : (
                    <>
                      Scroll up
                      <ArrowUp className="h-3 w-3" />
                    </>
                  )}
                </span>
              </span>

              {/* Mobile compact Prev / Next */}
              <div className="flex sm:hidden items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => jumpTo(activeIdx - 1)}
                  disabled={activeIdx === 0}
                  aria-label="Previous achievement"
                  className="h-8 w-8 rounded-full flex items-center justify-center disabled:opacity-30"
                  style={{
                    background: 'var(--pf-panel-bg)',
                    border: '1px solid var(--pf-border-strong)',
                    color: 'var(--pf-text)',
                  }}
                >
                  <ChevronUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => jumpTo(activeIdx + 1)}
                  disabled={activeIdx === honors.length - 1}
                  aria-label="Next achievement"
                  className="h-8 w-8 rounded-full flex items-center justify-center disabled:opacity-30"
                  style={{
                    background: 'var(--pf-panel-bg)',
                    border: '1px solid var(--pf-border-strong)',
                    color: 'var(--pf-text)',
                  }}
                >
                  <ChevronDown className="h-4 w-4" />
                </button>
              </div>
            </div>
            </div>
          </div>
        </div>
      </div>

      {/* Portaled Detail & Proof Modal */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {selected && (
              <motion.div
                key="honor-detail-modal"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelected(null)}
                className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6"
                style={{
                  background: 'rgba(4, 6, 12, 0.86)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                }}
                role="dialog"
                aria-modal="true"
                aria-label={selected.title}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl border shadow-2xl"
                  style={{
                    background: '#0d1017',
                    borderColor: `${selected.accent}55`,
                    color: '#f5f4f0',
                  }}
                >
                  {/* Header */}
                  <div
                    className="flex items-start justify-between gap-3 p-5 sm:p-6"
                    style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span
                          className="rounded-full px-2.5 py-0.5 text-[10.5px] font-mono font-semibold uppercase tracking-wider"
                          style={{
                            background: `${selected.accent}24`,
                            border: `1px solid ${selected.accent}55`,
                            color: selected.accent,
                          }}
                        >
                          {selected.rank}
                        </span>
                        <span className="text-[11px] font-mono text-white/60">
                          {selected.category} · {selected.year}
                        </span>
                      </div>
                      <h3 className="font-display text-[24px] sm:text-[28px] font-extrabold tracking-[-0.03em] leading-tight">
                        {selected.title}
                      </h3>
                      <p className="text-[13.5px] text-white/70 mt-1">
                        {selected.event}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelected(null)}
                      aria-label="Close achievement details"
                      className="h-9 w-9 rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-colors hover:bg-white/15"
                      style={{ background: 'rgba(255,255,255,0.08)', color: '#fff' }}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Body */}
                  <div className="p-5 sm:p-6 space-y-5">
                    <p className="text-[15.5px] leading-[1.68] text-white/85">
                      {selected.desc}
                    </p>

                    {selected.highlights && selected.highlights.length > 0 && (
                      <div
                        className="rounded-2xl p-4 space-y-2"
                        style={{
                          background: 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(255,255,255,0.1)',
                        }}
                      >
                        {selected.highlights.map((pt) => (
                          <div
                            key={pt}
                            className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-white/75"
                          >
                            <span
                              className="mt-[8px] h-1.5 w-1.5 rounded-full shrink-0"
                              style={{ background: selected.accent }}
                            />
                            <span>{pt}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    {selected.href && (
                      <div>
                        <a
                          href={selected.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[12.5px] font-semibold transition-colors hover:bg-white/18"
                          style={{
                            background: 'rgba(255,255,255,0.1)',
                            border: `1px solid ${selected.accent}55`,
                            color: '#fff',
                          }}
                        >
                          <span>{selected.hrefLabel ?? 'Open Link'}</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      </div>
                    )}

                    {selected.proofs && selected.proofs.length > 0 && activeProof && (
                      <div className="space-y-3">
                        <div className="flex items-center gap-1.5 text-[10.5px] font-mono uppercase tracking-[0.2em] font-semibold text-white/60">
                          <BadgeCheck className="h-3.5 w-3.5" style={{ color: selected.accent }} />
                          <span>Verified Proof</span>
                        </div>

                        {selected.proofs.length > 1 && (
                          <div className="flex flex-wrap gap-2">
                            {selected.proofs.map((pf, i) => (
                              <button
                                key={pf.src}
                                type="button"
                                onClick={() => setProofIdx(i)}
                                className="rounded-full px-3 py-1 text-[11.5px] font-semibold cursor-pointer transition-colors"
                                style={{
                                  background:
                                    i === proofIdx
                                      ? `${selected.accent}28`
                                      : 'rgba(255,255,255,0.08)',
                                  border: `1px solid ${
                                    i === proofIdx
                                      ? `${selected.accent}70`
                                      : 'rgba(255,255,255,0.14)'
                                  }`,
                                  color: i === proofIdx ? '#fff' : 'rgba(255,255,255,0.72)',
                                }}
                              >
                                {pf.label}
                              </button>
                            ))}
                          </div>
                        )}

                        <div
                          className="rounded-2xl overflow-hidden border flex items-center justify-center p-3 sm:p-4"
                          style={{
                            background: activeProof.bg ?? '#0b0b0f',
                            borderColor: 'rgba(255,255,255,0.12)',
                          }}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={activeProof.src}
                            alt={activeProof.label}
                            className="max-h-[48vh] w-auto max-w-full rounded-lg object-contain"
                          />
                        </div>
                        <p className="text-[12px] text-white/60">
                          {activeProof.subtitle}
                        </p>
                      </div>
                    )}
                  </div>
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
    <section id="achievements" className="py-24 relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 relative z-10">{inner}</div>
    </section>
  );
}
