'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Coffee,
  FileCheck2,
  Gamepad2,
  Globe,
  HeartPulse,
  Keyboard,
  Leaf,
  MapPin,
  Pill,
  PlayCircle,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { EDITORIAL_EASE, SectionFrame } from '@/components/ui/section-motion';
import TeamLanyardRail, { type LanyardMember } from '@/components/ui/team-lanyard-rail';
import { GithubIcon } from './icons';

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  category: 'AI / ML' | 'Full-Stack' | 'Web Apps';
  desc: string;
  note?: string;
  noteLabel?: string;
  highlights: string[];
  tech: string[];
  badge?: string;
  tone: 1 | 2 | 3 | 4 | 5;
  accent: string;
  icon: React.ComponentType<{ className?: string }>;
  image?: string;
  imageFit?: 'cover' | 'contain';
  imageBg?: string;
  liveUrl?: string;
  demoUrl?: string;
  repoUrl?: string;
  relatedLinks?: ProjectLink[];
  drop?: number;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'briefready',
    index: '01',
    title: 'BriefReady',
    tagline: 'Zero-Assumption Project Briefs',
    category: 'AI / ML',
    desc: 'Turn raw client requests into verified, zero-assumption project briefs with Citation-Lock evidence auditing, blind-spot rubrics, and client reply builders. Requirements are grouped as Confirmed, Ambiguous, Missing, and Suggested so clients and freelancers align before work begins.',
    note: 'Use "Explore demo workspace" on the sign-in screen to inspect sample data right in browser memory without creating an account.',
    highlights: [
      'Client Studio: guided multi-step intake covering goals, pages, features, visual direction, tech stack, schedule, budget, and handoff',
      'AI request analysis (Gemini or OpenAI, plus structured fallback) generating categorized requirements, clarification questions, and deliverables',
      'Client & freelancer handoff by email with role-specific views, workspace messaging, drafts, and approval decisions',
      'Brief management with source context editing, PDF export, configured email delivery, and phone/text/WhatsApp links',
    ],
    tech: ['Next.js', 'Supabase', 'Gemini / OpenAI', 'PDF Export'],
    badge: 'Flagship',
    tone: 2,
    accent: '#6366f1',
    icon: FileCheck2,
    image: '/briefready.jpeg',
    imageFit: 'contain',
    imageBg: '#ffffff',
    liveUrl: 'https://briefready-wine.vercel.app',
    repoUrl: 'https://github.com/sudipseth416-cmyk/briefready',
    drop: 8,
  },
  {
    id: 'snooze-criminal',
    index: '02',
    title: 'Snooze Criminal',
    tagline: 'Morning Mystery Browser Game',
    category: 'Web Apps',
    desc: 'A browser game about waking up late. Race through chores, reach college by 11, and solve the mystery of who keeps ruining your mornings.',
    highlights: [
      'Interactive morning chore rush against a ticking 11:00 AM college deadline',
      'Playful mystery storyline woven directly into fast browser gameplay',
      'Instant live play straight in the browser with zero setup required',
    ],
    tech: ['Browser Game', 'JavaScript', 'Interactive UI'],
    badge: 'Live Game',
    tone: 1,
    accent: '#ef4444',
    icon: Gamepad2,
    image: '/snoozecriminal.webp',
    imageFit: 'contain',
    imageBg: '#ffffff',
    liveUrl: 'http://www.snoozecriminal.dev/',
    repoUrl: 'https://github.com/sudipseth416-cmyk/Snooze_Criminal',
    drop: 24,
  },
  {
    id: 'swasthya-setu',
    index: '03',
    title: 'Swasthya Setu',
    tagline: 'Mobile-First Healthcare Platform',
    category: 'Full-Stack',
    desc: 'A mobile-first healthcare platform that helps patients keep medical records, reports, medicines, and visit history in one place and share them securely with authorized doctors.',
    highlights: [
      'Unified patient vault for medical records, lab reports, medicines, and visit history',
      'Role-based workspaces with consent-managed access for authorized doctors',
      'Private document uploads designed for secure clinical sharing',
    ],
    tech: ['HealthTech', 'Role-Based Auth', 'Private Uploads', 'Mobile-First'],
    badge: 'Healthcare',
    tone: 3,
    accent: '#10b981',
    icon: HeartPulse,
    image: '/swasthasetu.jpeg',
    imageFit: 'cover',
    imageBg: '#ffffff',
    liveUrl: 'https://swasthya-setu-sih-71f5.vercel.app',
    repoUrl: 'https://github.com/indranil-noobie/Swasthya-Setu',
    drop: 2,
  },
  {
    id: 'typekaro',
    index: '04',
    title: 'TypeKaro',
    tagline: 'Speed Typing & Performance App',
    category: 'Web Apps',
    desc: 'An interactive typing speed web app built with React and Vite to sharpen typing speed and accuracy through live WPM tracking and clean, distraction-free exercises.',
    highlights: [
      'Built on React + Vite with fast HMR and Oxlint code quality setup',
      'Real-time speed evaluation with instant accuracy feedback',
      'Minimal interface crafted for focused practice sessions',
    ],
    tech: ['React', 'Vite', 'Oxlint', 'CSS'],
    badge: 'Live App',
    tone: 5,
    accent: '#06b6d4',
    icon: Keyboard,
    image: '/Typekaro.svg',
    imageFit: 'cover',
    imageBg: '#0f0f0f',
    liveUrl: 'https://typekaro.vercel.app',
    repoUrl: 'https://github.com/sudipseth416-cmyk/TypeKaro',
    drop: 18,
  },
  {
    id: 'cafe-adda',
    index: '05',
    title: 'Cafe Adda',
    tagline: 'Freelance Client Site & SEO',
    category: 'Full-Stack',
    desc: 'Professional cafe website built while running my own freelance agency, The Ornen Creature. Engineered online presence and SEO to help the cafe attract and convert more real-world customers.',
    highlights: [
      'Built as a freelance engagement through my agency, The Ornen Creature',
      'Executed on-page SEO and digital presence that drove measurable customer growth',
      'Part of a wider cafe & restaurant web portfolio including Cha Khor and Cafe Coutume',
    ],
    tech: ['Client Website', 'SEO', 'Freelance', 'Web Design'],
    badge: 'Agency Client',
    tone: 4,
    accent: '#f59e0b',
    icon: Coffee,
    image: '/cafeadda.jpg',
    imageFit: 'cover',
    imageBg: '#ff0000',
    liveUrl: 'https://thecafeadda.in',
    repoUrl: 'https://github.com/sudipseth416-cmyk/cafe-adda',
    relatedLinks: [
      { label: 'The Ornen Creature (Agency)', href: 'https://ornen-com.vercel.app/' },
      { label: 'Cha Khor', href: 'https://cha-khor.vercel.app' },
      { label: 'Cafe Coutume', href: 'https://cafe-coutume.vercel.app' },
    ],
    drop: 12,
  },
  {
    id: 'dawasetu',
    index: '06',
    title: 'DawaSetu',
    tagline: 'Hyperlocal Medicine Lookup',
    category: 'AI / ML',
    desc: 'Hyperlocal medicine lookup and reservation layer for independent chemists and Jan Aushadhi Kendras — zero-POS pings, salt-level generic matching, 2-shop split routing, and travel-timed holds.',
    highlights: [
      'Top 10 finalist team at Founder’s Kolkata Startup Event (2026), built in a 72+ hour hackathon',
      'Zero-POS chemist pings paired with salt-level generic medicine matching',
      'Smart 2-shop split routing and travel-timed holds for reliable local pickup',
    ],
    tech: ['HealthTech', 'Generic Matching', 'Split Routing', 'Startup Build'],
    badge: 'Top 10 · 2026',
    tone: 1,
    accent: '#ec4899',
    icon: Pill,
    image: '/dawasetu.jpeg',
    imageFit: 'contain',
    imageBg: '#000000',
    liveUrl: 'https://dawasetu-7dvq.onrender.com/',
    repoUrl: 'https://github.com/michaelannipaul/DawaSetu',
    drop: 26,
  },
  {
    id: 'cropcare',
    index: '07',
    title: 'CropCare',
    tagline: 'AI Plant Disease Diagnosis',
    category: 'AI / ML',
    desc: 'CropCare enables farmers to detect plant diseases using AI image analysis. Upload a crop photo to get instant diagnosis, treatment suggestions, expert chat assistance, and voice call support for better farming decisions.',
    highlights: [
      'Instant AI image-based plant disease diagnosis and actionable treatment suggestions',
      'Built-in expert chat assistance and accessible voice call support',
      'Designed for practical, real-world farming decisions',
    ],
    tech: ['AI/ML', 'Image Analysis', 'Expert Chat', 'Voice Support'],
    badge: 'AgTech AI',
    tone: 3,
    accent: '#22c55e',
    icon: Leaf,
    image: '/Cropcare.webp',
    imageFit: 'contain',
    imageBg: '#ffffff',
    liveUrl: 'https://cropcare1.vercel.app',
    repoUrl: 'https://github.com/sudipseth416-cmyk/cropcare.1',
    drop: 6,
  },
  {
    id: 'umangon',
    index: '08',
    title: 'Umangon',
    tagline: 'উমাঙ্গন · তোমার পুজো, তোমার পথ।',
    category: 'Web Apps',
    desc: "A free, bilingual web app built to make Kolkata's Durga Puja pandal-hopping easier and more enjoyable — discover pandals, plan your pandal-hopping routes, and share your live location with friends and family in Bengali or English.",
    noteLabel: 'Milestone',
    note: 'Crossed 60+ users and 50+ registrations — an early milestone with plenty of improvements ahead for Durga Puja.',
    highlights: [
      'Discover Durga Puja pandals across Kolkata from a single web app',
      'Plan personalized pandal-hopping routes for a smoother Puja experience',
      'Share your live location with friends and family while hopping',
      'Explore seamlessly in both Bengali and English (bilingual experience)',
    ],
    tech: ['Web App', 'Bilingual (BN / EN)', 'Route Planning', 'Live Location'],
    badge: '60+ Users',
    tone: 4,
    accent: '#c81e1e',
    icon: MapPin,
    image: '/umangon.jpg',
    imageFit: 'contain',
    imageBg: '#FDF6E6',
    liveUrl: 'https://umangon.web.app/',
    demoUrl: 'https://www.youtube.com/watch?v=Y5Wp34Bqu7I&feature=youtu.be',
    drop: 16,
  },
];

export default function Projects({ embedded = false }: { embedded?: boolean }) {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [activeIdx, setActiveIdx] = useState<number | null>(0);
  const [direction, setDirection] = useState(1);

  // Escape closes the full-screen project card and returns to the lanyard rail.
  useEffect(() => {
    if (selectedIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        setSelectedIdx(null);
      } else if (e.key === 'ArrowRight') {
        setDirection(1);
        setSelectedIdx((prev) => {
          const next = ((prev ?? 0) + 1) % PROJECTS.length;
          setActiveIdx(next);
          return next;
        });
      } else if (e.key === 'ArrowLeft') {
        setDirection(-1);
        setSelectedIdx((prev) => {
          const next = ((prev ?? 0) - 1 + PROJECTS.length) % PROJECTS.length;
          setActiveIdx(next);
          return next;
        });
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [selectedIdx]);

  const lanyardItems: LanyardMember[] = PROJECTS.map((p) => {
    const Icon = p.icon;
    const links: ProjectLink[] = [];
    if (p.liveUrl) links.push({ label: 'Live', href: p.liveUrl });
    if (p.demoUrl) links.push({ label: 'Demo', href: p.demoUrl });
    if (p.repoUrl) links.push({ label: 'Repo', href: p.repoUrl });
    return {
      id: p.id,
      name: p.title,
      role: p.badge || p.category,
      team: `${p.index} · ${p.category}`,
      image: p.image,
      imageFit: p.imageFit,
      imageBg: p.imageBg,
      icon: <Icon className="h-9 w-9" />,
      accentHex: p.accent,
      bio: p.desc,
      tags: p.tech.slice(0, 3),
      links: links.length > 0 ? links : undefined,
      tone: p.tone,
      drop: p.drop,
    };
  });

  const selectedProject = selectedIdx !== null ? PROJECTS[selectedIdx] : null;
  const SelectedIcon = selectedProject?.icon;

  const stepProject = (dir: number) => {
    const cur = selectedIdx ?? activeIdx ?? 0;
    const next = (cur + dir + PROJECTS.length) % PROJECTS.length;
    setDirection(dir);
    setActiveIdx(next);
    setSelectedIdx(next);
  };

  const inner = (
    <SectionFrame
      embedded={embedded}
      className="flex flex-col justify-center min-h-[62vh] sm:min-h-[68vh] pb-6"
    >
      <AnimatePresence mode="wait" initial={false}>
        {selectedProject === null ? (
          /* FULL-SCALE MOVEABLE LANYARD RAIL VIEW */
          <motion.div
            key="lanyard-stage"
            initial={{ opacity: 0, scale: 0.96, y: 18, filter: 'blur(4px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.95, y: -22, filter: 'blur(6px)' }}
            transition={{ duration: 0.42, ease: EDITORIAL_EASE }}
            className="w-full"
          >
            <div className="pf-card-static rounded-3xl overflow-hidden relative py-4 sm:py-6">
              <div
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full blur-3xl opacity-20"
                style={{ background: 'var(--sec-accent)' }}
              />
              <TeamLanyardRail
                items={lanyardItems}
                surface="transparent"
                alwaysCarousel
                showNavButtons
                active={activeIdx}
                onActiveChange={setActiveIdx}
                onBadgeSelect={(idx) => {
                  setActiveIdx(idx);
                  setDirection(1);
                  setSelectedIdx(idx);
                }}
                caption="Swipe or use arrows to browse · Click any card to open full view"
                labels={{
                  flip: 'Click or press Enter to open full project view',
                  back: 'Click again to return',
                  show: 'Show',
                }}
              />
            </div>
          </motion.div>
        ) : (
          /* FULL-SCREEN SINGLE PROJECT CASE-STUDY VIEW */
          <motion.div
            key={`detail-${selectedProject.id}`}
            initial={{ opacity: 0, scale: 0.92, y: 30, x: direction * 28, filter: 'blur(6px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.94, y: -20, x: direction * -24, filter: 'blur(5px)' }}
            transition={{ duration: 0.46, ease: EDITORIAL_EASE }}
            className="w-full"
          >
            <article
              className="pf-card-static rounded-3xl p-6 sm:p-9 lg:p-12 relative overflow-hidden"
              style={{
                borderColor: `${selectedProject.accent}70`,
                boxShadow: `0 30px 70px -28px ${selectedProject.accent}75`,
              }}
            >
              <div
                className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full blur-3xl opacity-28"
                style={{ background: selectedProject.accent }}
              />

              <div className="relative z-10 space-y-7 sm:space-y-8">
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
                    <span>Back to Projects</span>
                  </motion.button>

                  <div className="flex items-center gap-2">
                    <span
                      className="text-[12.5px] font-mono font-semibold tabular-nums mr-1"
                      style={{ color: 'var(--pf-muted)' }}
                    >
                      {selectedProject.index} / {PROJECTS.length < 10 ? `0${PROJECTS.length}` : PROJECTS.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => stepProject(-1)}
                      aria-label="Previous project"
                      className="h-10 w-10 rounded-full pf-chip flex items-center justify-center cursor-pointer transition-colors hover:border-[var(--sec-accent)]"
                      style={{ color: 'var(--pf-text)' }}
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepProject(1)}
                      aria-label="Next project"
                      className="h-10 w-10 rounded-full pf-chip flex items-center justify-center cursor-pointer transition-colors hover:border-[var(--sec-accent)]"
                      style={{ color: 'var(--pf-text)' }}
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Hero Project Identity */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-7">
                  {selectedProject.image ? (
                    <motion.div
                      initial={{ scale: 0.85, rotate: -4 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                      className="h-24 w-24 sm:h-28 sm:w-28 rounded-3xl shrink-0 overflow-hidden border flex items-center justify-center"
                      style={{
                        background: selectedProject.imageBg || 'var(--pf-panel-bg)',
                        borderColor: `${selectedProject.accent}88`,
                        boxShadow: `0 0 36px -10px ${selectedProject.accent}`,
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={selectedProject.image}
                        alt={`${selectedProject.title} logo`}
                        className={`w-full h-full ${
                          selectedProject.imageFit === 'contain' ? 'object-contain p-2' : 'object-cover'
                        }`}
                      />
                    </motion.div>
                  ) : (
                    SelectedIcon && (
                      <motion.div
                        initial={{ scale: 0.8, rotate: -6 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                        className="h-20 w-20 sm:h-24 sm:w-24 rounded-3xl shrink-0 flex items-center justify-center border"
                        style={{
                          background: `radial-gradient(circle at 30% 25%, ${selectedProject.accent}38 0%, var(--pf-panel-bg) 82%)`,
                          borderColor: `${selectedProject.accent}88`,
                          color: selectedProject.accent,
                          boxShadow: `0 0 36px -10px ${selectedProject.accent}`,
                        }}
                      >
                        <SelectedIcon className="h-10 w-10 sm:h-11 sm:w-11" />
                      </motion.div>
                    )
                  )}

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2.5">
                      <span className="pf-chip rounded-full px-3 py-1 text-[12px] font-medium">
                        {selectedProject.category}
                      </span>
                      {selectedProject.badge && (
                        <span
                          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold"
                          style={{
                            background: `${selectedProject.accent}22`,
                            border: `1px solid ${selectedProject.accent}60`,
                            color: selectedProject.accent,
                          }}
                        >
                          {selectedProject.badge.includes('Top 10') && (
                            <Trophy className="h-3.5 w-3.5" />
                          )}
                          {selectedProject.badge}
                        </span>
                      )}
                    </div>

                    <h3
                      className="font-display text-[32px] sm:text-[42px] lg:text-[48px] font-extrabold tracking-[-0.035em] leading-[1.04]"
                      style={{ color: 'var(--pf-text)' }}
                    >
                      {selectedProject.title}
                    </h3>
                    <p
                      className="text-[16px] sm:text-[18.5px] font-medium mt-1.5"
                      style={{ color: selectedProject.accent }}
                    >
                      {selectedProject.tagline}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <p
                  className="text-[17.5px] sm:text-[20px] leading-[1.68] max-w-[65ch]"
                  style={{ color: 'var(--pf-text-secondary)' }}
                >
                  {selectedProject.desc}
                </p>

                {selectedProject.note && (
                  <div
                    className="rounded-2xl px-5 py-3.5 text-[14.5px] leading-relaxed"
                    style={{
                      background: `${selectedProject.accent}14`,
                      border: `1px solid ${selectedProject.accent}42`,
                      color: 'var(--pf-text)',
                    }}
                  >
                    <strong style={{ color: selectedProject.accent }}>
                      {selectedProject.noteLabel ?? 'Demo tip'}:{' '}
                    </strong>
                    {selectedProject.note}
                  </div>
                )}

                {/* Capabilities / Highlights */}
                <div
                  className="rounded-2xl p-5 sm:p-7 space-y-3.5"
                  style={{
                    background: 'var(--pf-chip-bg)',
                    border: '1px solid var(--pf-border)',
                  }}
                >
                  <div
                    className="inline-flex items-center gap-2 text-[12px] font-mono uppercase tracking-[0.2em] font-semibold"
                    style={{ color: selectedProject.accent }}
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>Capabilities &amp; Highlights</span>
                  </div>
                  <div className="space-y-3">
                    {selectedProject.highlights.map((h) => (
                      <div
                        key={h}
                        className="flex items-start gap-3 text-[15.5px] sm:text-[16.5px] leading-relaxed"
                        style={{ color: 'var(--pf-text-secondary)' }}
                      >
                        <span
                          className="mt-[10px] h-2 w-2 rounded-full shrink-0"
                          style={{ background: selectedProject.accent }}
                        />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Related Agency / Client Links (Cafe Adda, etc.) */}
                {selectedProject.relatedLinks && selectedProject.relatedLinks.length > 0 && (
                  <div className="space-y-3">
                    <div
                      className="text-[11.5px] font-mono uppercase tracking-[0.2em] font-semibold"
                      style={{ color: 'var(--pf-muted)' }}
                    >
                      Agency &amp; Other Client Websites
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      {selectedProject.relatedLinks.map((rl) => (
                        <a
                          key={rl.href}
                          href={rl.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold pf-chip transition-colors hover:border-[var(--sec-accent)]"
                          style={{ color: 'var(--pf-text)' }}
                        >
                          <Globe className="h-3.5 w-3.5" style={{ color: selectedProject.accent }} />
                          <span>{rl.label}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* Footer: Tech Chips & Primary CTAs */}
                <div
                  className="flex flex-wrap items-center justify-between gap-4 pt-5"
                  style={{ borderTop: '1px solid var(--pf-border)' }}
                >
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((t) => (
                      <span
                        key={t}
                        className="pf-chip rounded-full px-4 py-1.5 text-[13px] font-mono font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    {selectedProject.demoUrl && (
                      <a
                        href={selectedProject.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-semibold pf-chip transition-colors hover:border-[var(--sec-accent)]"
                        style={{ color: 'var(--pf-text)' }}
                      >
                        <PlayCircle className="h-4 w-4" style={{ color: selectedProject.accent }} />
                        <span>Watch Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                      </a>
                    )}
                    {selectedProject.repoUrl && (
                      <a
                        href={selectedProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-semibold pf-chip transition-colors hover:border-[var(--sec-accent)]"
                        style={{ color: 'var(--pf-text)' }}
                      >
                        <GithubIcon className="h-4 w-4" />
                        <span>GitHub Repo</span>
                      </a>
                    )}
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[14px] font-semibold transition-transform hover:-translate-y-0.5"
                        style={{
                          background: 'var(--pf-contrast-bg)',
                          color: 'var(--pf-contrast-fg)',
                        }}
                      >
                        <Globe className="h-4 w-4" />
                        <span>Live App</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          </motion.div>
        )}
      </AnimatePresence>
    </SectionFrame>
  );

  if (embedded) return inner;

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-6 relative z-10">{inner}</div>
    </section>
  );
}
