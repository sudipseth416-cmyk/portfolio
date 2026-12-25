'use client';

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from 'react';
import { motion, useInView, type Variants } from 'framer-motion';
import { ArrowDown, LayoutGrid, List } from 'lucide-react';

/** Context providing the active orbit scroll container so nested reveals track it cleanly. */
export const ScrollRootContext = createContext<RefObject<HTMLDivElement | null> | null>(null);

/** Optional callback for inner pinned scrollers to sync the outer panel's progress bar. */
export const ScrollProgressContext = createContext<((pct: number) => void) | null>(null);

/** Editorial expo-out easing shared across all section choreography. */
export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export const SPRING_SNAPPY = {
  type: 'spring' as const,
  stiffness: 440,
  damping: 34,
  mass: 0.78,
};

export const sectionContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.03,
    },
  },
};

export const sectionItemVariants: Variants = {
  hidden: { opacity: 0, y: 20, filter: 'blur(4px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.5,
      ease: EDITORIAL_EASE,
    },
  },
};

/** Scroll-driven reveal block tuned for smooth motion inside the panel scroller. */
export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  once = true,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'up' | 'left' | 'right' | 'scale';
  once?: boolean;
}) {
  const rootRef = useContext(ScrollRootContext);
  const initial =
    direction === 'left'
      ? { opacity: 0, x: -32, y: 0, scale: 1, filter: 'blur(5px)' }
      : direction === 'right'
        ? { opacity: 0, x: 32, y: 0, scale: 1, filter: 'blur(5px)' }
        : direction === 'scale'
          ? { opacity: 0, x: 0, y: 18, scale: 0.94, filter: 'blur(5px)' }
          : { opacity: 0, x: 0, y: 30, scale: 1, filter: 'blur(5px)' };

  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{
        root: rootRef ?? undefined,
        once,
        amount: 0.14,
      }}
      transition={{
        duration: 0.62,
        delay,
        ease: EDITORIAL_EASE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Smooth count-up metric that rolls into place when scrolled into view. */
export function AnimatedCounter({
  value,
  decimals = 0,
  suffix = '',
  duration = 1200,
}: {
  value: number;
  decimals?: number;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const rootRef = useContext(ScrollRootContext);
  const inView = useInView(ref, {
    root: rootRef ?? undefined,
    once: true,
    amount: 0.3,
  });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      // expo-out settle
      const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
      setDisplay(value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/** Slow, GPU-accelerated kinetic marquee strip matching the active section accent. */
export function KineticMarquee({
  items,
  speed = 28,
  className = '',
}: {
  items: string[];
  speed?: number;
  className?: string;
}) {
  const track = [...items, ...items];
  return (
    <div
      className={`pf-marquee relative w-full overflow-hidden rounded-2xl py-2.5 sm:py-3 ${className}`}
      style={{
        background: 'var(--pf-surface)',
        border: '1px solid var(--pf-border)',
        maskImage:
          'linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%)',
      }}
      aria-hidden="true"
    >
      <div
        className="pf-marquee-track flex w-max items-center gap-8"
        style={{ animationDuration: `${speed}s` }}
      >
        {track.map((label, idx) => (
          <span
            key={`${label}-${idx}`}
            className="inline-flex items-center gap-8 text-[12px] sm:text-[13px] font-mono uppercase tracking-[0.22em] font-semibold whitespace-nowrap"
            style={{ color: idx % 2 === 0 ? 'var(--pf-text)' : 'var(--sec-accent)' }}
          >
            <span>{label}</span>
            <span
              className="h-1.5 w-1.5 rounded-full opacity-70"
              style={{ background: 'var(--sec-accent)' }}
            />
          </span>
        ))}
      </div>
    </div>
  );
}

/** Subtle animated cue inviting the visitor to scroll through the section chapters. */
export function ScrollCue({ label = 'Scroll to explore' }: { label?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.35, ease: EDITORIAL_EASE }}
      className="inline-flex items-center gap-2 text-[11px] sm:text-[11.5px] font-mono uppercase tracking-[0.18em] font-semibold whitespace-nowrap"
      style={{ color: 'var(--pf-muted)' }}
    >
      <span>{label}</span>
      <motion.span
        animate={{ y: [0, 4, 0] }}
        transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        className="inline-flex"
        style={{ color: 'var(--sec-accent)' }}
      >
        <ArrowDown className="h-3.5 w-3.5" />
      </motion.span>
    </motion.div>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  description,
  embedded = false,
}: {
  eyebrow: string;
  title: string;
  description: string;
  embedded?: boolean;
}) {
  if (embedded) {
    return (
      <motion.p
        variants={sectionItemVariants}
        className="mb-8 text-[17px] sm:text-[19px] lg:text-[21px] leading-[1.6] max-w-[60ch] font-medium"
        style={{ color: 'var(--pf-text-secondary)' }}
      >
        {description}
      </motion.p>
    );
  }

  return (
    <motion.div
      variants={sectionItemVariants}
      className="mb-14 text-center max-w-2xl mx-auto"
    >
      <div
        className="inline-flex items-center justify-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] font-semibold mb-3"
        style={{ color: 'var(--sec-accent)' }}
      >
        <span
          className="inline-block h-[1px] w-6 rounded-full"
          style={{ background: 'var(--sec-accent)' }}
        />
        <span>{eyebrow}</span>
      </div>
      <h2
        className="text-4xl sm:text-5xl font-bold tracking-tight mb-4"
        style={{ color: 'var(--pf-text)' }}
      >
        {title}
      </h2>
      <p
        className="text-base sm:text-lg leading-relaxed"
        style={{ color: 'var(--pf-text-secondary)' }}
      >
        {description}
      </p>
    </motion.div>
  );
}

export function SectionFrame({
  children,
  embedded = false,
  className = '',
}: {
  children: ReactNode;
  embedded?: boolean;
  className?: string;
}) {
  return (
    <motion.div
      variants={sectionContainerVariants}
      initial="hidden"
      {...(embedded
        ? { animate: 'visible' }
        : { whileInView: 'visible', viewport: { once: true, amount: 0.12 } })}
      className={`w-full ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function AccentRule({ className = '' }: { className?: string }) {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0.35 }}
      animate={{ scaleX: 1, opacity: 1 }}
      transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
      className={`h-[1px] w-full origin-left ${className}`}
      style={{
        background:
          'linear-gradient(90deg, var(--sec-accent) 0%, var(--pf-border-strong) 45%, var(--pf-border) 100%)',
      }}
    />
  );
}

export function ViewToggle({
  mode,
  onChange,
  layoutId,
}: {
  mode: 'grid' | 'list';
  onChange: (next: 'grid' | 'list') => void;
  layoutId: string;
}) {
  const options: { value: 'grid' | 'list'; label: string; Icon: typeof LayoutGrid }[] = [
    { value: 'grid', label: 'Grid view', Icon: LayoutGrid },
    { value: 'list', label: 'List view', Icon: List },
  ];

  return (
    <div
      className="inline-flex items-center p-0.5 rounded-full shrink-0"
      style={{
        background: 'var(--pf-chip-bg)',
        border: '1px solid var(--pf-border)',
      }}
      role="group"
      aria-label="Layout view"
    >
      {options.map(({ value, label, Icon }) => {
        const active = mode === value;
        return (
          <button
            key={value}
            type="button"
            onClick={() => onChange(value)}
            aria-label={label}
            aria-pressed={active}
            title={label}
            className="relative h-8 w-8 rounded-full flex items-center justify-center cursor-pointer transition-colors"
            style={{
              color: active ? 'var(--pf-contrast-fg)' : 'var(--pf-muted)',
            }}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={SPRING_SNAPPY}
                className="absolute inset-0 rounded-full"
                style={{ background: 'var(--pf-contrast-bg)' }}
              />
            )}
            <Icon className="relative z-10 h-3.5 w-3.5" />
          </button>
        );
      })}
    </div>
  );
}
