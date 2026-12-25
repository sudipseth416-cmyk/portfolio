'use client';

import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';

export type LampMood = 'sleep' | 'idle' | 'ok' | 'error' | 'sent';

export interface LampColorTheme {
  id: string;
  label: string;
  glow: string;
  core: string;
  shadeRim: string;
}

// Warm Light (tungsten) is default — looks like a real glowing lamp bulb.
export const LAMP_THEMES: LampColorTheme[] = [
  {
    id: 'warm',
    label: 'Warm Light',
    glow: '#f59e0b',
    core: '#fff7d6',
    shadeRim: '#fcd34d',
  },
  {
    id: 'emerald',
    label: 'Emerald',
    glow: '#14b86a',
    core: '#d1fae5',
    shadeRim: '#34d399',
  },
  {
    id: 'cyan',
    label: 'Moonlight',
    glow: '#38bdf8',
    core: '#e0f2fe',
    shadeRim: '#7dd3fc',
  },
  {
    id: 'rose',
    label: 'Soft Rose',
    glow: '#f43f5e',
    core: '#ffe4e6',
    shadeRim: '#fb7185',
  },
];

interface LampPullStageProps {
  isOn: boolean;
  mood: LampMood;
  theme: LampColorTheme;
  onToggle: () => void;
  onThemeChange: (theme: LampColorTheme) => void;
  heroOnly?: boolean;
}

const PULL_THRESHOLD = 40;

export default function LampPullStage({
  isOn,
  mood,
  theme,
  onToggle,
  onThemeChange,
  heroOnly = false,
}: LampPullStageProps) {
  const dragDistance = useMotionValue(0);
  const springPull = useSpring(dragDistance, {
    stiffness: 420,
    damping: 18,
    mass: 0.7,
  });
  const didDragToggleRef = useRef(false);
  const [flicker, setFlicker] = useState(false);

  const cordBase = heroOnly ? 92 : 66;
  const cordHeight = useTransform(springPull, (v) => cordBase + Math.max(0, v));
  const shadeScaleY = useTransform(springPull, [0, 75], [1, 1.035]);
  // Subtle warm light preview brightens live right inside the shade while pulling down!
  const pullGlowOpacity = useTransform(springPull, [0, PULL_THRESHOLD], [0, 0.85]);

  const effectiveGlow = mood === 'error' && isOn ? '#ef4444' : theme.glow;
  const effectiveCore = mood === 'error' && isOn ? '#fecaca' : theme.core;
  const effectiveRim = mood === 'error' && isOn ? '#f87171' : theme.shadeRim;

  const triggerToggle = () => {
    const turningOn = !isOn;
    onToggle();
    if (turningOn) {
      setFlicker(true);
      window.setTimeout(() => setFlicker(false), 320);
    }
  };

  const statusText = !isOn
    ? 'Pull the cord to light up the contact form'
    : mood === 'sent'
      ? 'Message ready!'
      : mood === 'error'
        ? 'Check your email'
        : mood === 'ok'
          ? 'Looks great!'
          : 'Lights on · Say hello';

  return (
    <div
      data-on={isOn ? 'true' : 'false'}
      data-mood={mood}
      className={`relative flex flex-col items-center justify-between w-full overflow-hidden select-none transition-all duration-500 ${
        heroOnly
          ? 'min-h-[460px] sm:min-h-[520px] px-4 pb-8 pt-0 bg-transparent'
          : 'min-h-[300px] lg:min-h-[450px] rounded-3xl border px-4 pb-5 pt-0'
      }`}
      style={
        heroOnly
          ? undefined
          : {
              background: isOn
                ? `radial-gradient(ellipse 85% 68% at 50% 34%, ${effectiveGlow}2e 0%, #0d0c09 66%, #050507 100%)`
                : '#030406',
              borderColor: isOn ? `${effectiveGlow}58` : 'rgba(255,255,255,0.1)',
              boxShadow: isOn
                ? `0 26px 68px -26px ${effectiveGlow}72, inset 0 1px 0 rgba(255,255,255,0.12)`
                : 'none',
            }
      }
    >
      {/* Volumetric light cone fanning down from the shade */}
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: isOn ? (flicker ? [0.15, 0.95, 0.38, 1] : 0.95) : 0,
          scaleY: isOn ? 1 : 0.85,
        }}
        transition={{
          duration: flicker ? 0.32 : 0.45,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="pointer-events-none absolute top-[156px] sm:top-[168px] left-1/2 -translate-x-1/2 w-[155%] h-[74%] origin-top"
        style={{
          clipPath: 'polygon(35% 0%, 65% 0%, 100% 100%, 0% 100%)',
          background: `linear-gradient(180deg, ${effectiveGlow}66 0%, ${effectiveGlow}2b 42%, ${effectiveGlow}0c 74%, transparent 100%)`,
          filter: 'blur(8px)',
        }}
      />

      {/* Live subtle glow while dragging cord downward in dark room */}
      {!isOn && (
        <motion.div
          aria-hidden="true"
          style={{
            opacity: pullGlowOpacity,
            clipPath: 'polygon(35% 0%, 65% 0%, 100% 100%, 0% 100%)',
            background: `linear-gradient(180deg, ${theme.glow}66 0%, ${theme.glow}24 45%, transparent 100%)`,
            filter: 'blur(10px)',
          }}
          className="pointer-events-none absolute top-[170px] sm:top-[190px] left-1/2 -translate-x-1/2 w-[140%] h-[65%]"
        />
      )}

      {/* Ceiling mount, wire & lamp assembly */}
      <div className="relative z-10 flex flex-col items-center w-full">
        <div
          className="h-2.5 w-20 rounded-b-full"
          style={{
            background: 'linear-gradient(180deg, #2b2f38 0%, #12141a 100%)',
          }}
        />
        <div
          className={`w-[2.5px] ${heroOnly ? 'h-14 sm:h-18' : 'h-10 sm:h-12'}`}
          style={{
            background: 'linear-gradient(180deg, #4b5563 0%, #1f2937 100%)',
          }}
        />

        <motion.div
          style={{ scaleY: shadeScaleY, transformOrigin: 'top center' }}
          className="relative flex flex-col items-center"
        >
          {/* Brass socket */}
          <div
            className="h-4 w-11 rounded-t-md"
            style={{
              background: 'linear-gradient(90deg, #78623b 0%, #e5c687 48%, #6d5834 100%)',
            }}
          />

          {/* Sculpted Trapezoid Lamp Shade */}
          <div
            className={`relative flex items-center justify-center overflow-hidden ${
              heroOnly
                ? 'w-[224px] sm:w-[272px] h-[118px] sm:h-[140px]'
                : 'w-[172px] sm:w-[194px] h-[92px] sm:h-[104px]'
            }`}
            style={{
              clipPath: 'polygon(18% 0%, 82% 0%, 100% 100%, 0% 100%)',
              background: isOn
                ? `linear-gradient(180deg, #241f18 0%, #3a2d1a 42%, ${effectiveGlow}75 100%)`
                : 'linear-gradient(180deg, #16181e 0%, #20242c 62%, #111318 100%)',
              boxShadow: isOn ? `inset 0 -22px 40px ${effectiveGlow}70` : 'none',
              transition: 'background 450ms ease, box-shadow 450ms ease',
            }}
          >
            {/* Dynamic warm light wash while pulling cord down */}
            {!isOn && (
              <motion.div
                style={{
                  opacity: pullGlowOpacity,
                  background: `linear-gradient(180deg, transparent 0%, ${theme.glow}66 100%)`,
                }}
                className="pointer-events-none absolute inset-0"
              />
            )}

            {/* Gloss highlight */}
            <div
              className="pointer-events-none absolute inset-y-0 left-[12%] w-[20%] opacity-20"
              style={{
                background: 'linear-gradient(100deg, transparent, rgba(255,255,255,0.75), transparent)',
              }}
            />

            {/* Expressive SVG Face */}
            <svg
              viewBox="0 0 120 60"
              className={`h-auto mt-3 relative z-10 ${heroOnly ? 'w-[132px] sm:w-[152px]' : 'w-[100px] sm:w-[112px]'}`}
              aria-hidden="true"
            >
              <motion.ellipse
                cx="30"
                cy="36"
                rx="7"
                ry="4"
                fill={mood === 'error' ? '#f87171' : effectiveRim}
                animate={{ opacity: isOn && (mood === 'ok' || mood === 'sent') ? 0.55 : 0.14 }}
                transition={{ duration: 0.3 }}
              />
              <motion.ellipse
                cx="90"
                cy="36"
                rx="7"
                ry="4"
                fill={mood === 'error' ? '#f87171' : effectiveRim}
                animate={{ opacity: isOn && (mood === 'ok' || mood === 'sent') ? 0.55 : 0.14 }}
                transition={{ duration: 0.3 }}
              />

              {!isOn ? (
                <>
                  <path
                    d="M32 25 Q40 31 48 25"
                    fill="none"
                    stroke="rgba(255,244,214,0.46)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M72 25 Q80 31 88 25"
                    fill="none"
                    stroke="rgba(255,244,214,0.46)"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </>
              ) : mood === 'ok' || mood === 'sent' ? (
                <>
                  <path
                    d="M33 27 Q40 19 47 27"
                    fill="none"
                    stroke={effectiveCore}
                    strokeWidth="3.6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M73 27 Q80 19 87 27"
                    fill="none"
                    stroke={effectiveCore}
                    strokeWidth="3.6"
                    strokeLinecap="round"
                  />
                </>
              ) : mood === 'error' ? (
                <>
                  <path d="M32 16 L46 21" stroke="#fecaca" strokeWidth="2.8" strokeLinecap="round" />
                  <path d="M88 16 L74 21" stroke="#fecaca" strokeWidth="2.8" strokeLinecap="round" />
                  <circle cx="40" cy="27" r="4" fill="#fee2e2" />
                  <circle cx="80" cy="27" r="4" fill="#fee2e2" />
                </>
              ) : (
                <>
                  <motion.circle
                    cx="40"
                    cy="25"
                    r="4.2"
                    fill={effectiveCore}
                    animate={{ scaleY: [1, 1, 0.14, 1] }}
                    transition={{ repeat: Infinity, duration: 4.6, times: [0, 0.88, 0.93, 0.98] }}
                    style={{ transformOrigin: '40px 25px' }}
                  />
                  <motion.circle
                    cx="80"
                    cy="25"
                    r="4.2"
                    fill={effectiveCore}
                    animate={{ scaleY: [1, 1, 0.14, 1] }}
                    transition={{ repeat: Infinity, duration: 4.6, times: [0, 0.88, 0.93, 0.98] }}
                    style={{ transformOrigin: '80px 25px' }}
                  />
                </>
              )}

              {!isOn ? (
                <path
                  d="M54 41 Q60 44 66 41"
                  fill="none"
                  stroke="rgba(255,244,214,0.34)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              ) : mood === 'error' ? (
                <path
                  d="M49 45 Q60 36 71 45"
                  fill="none"
                  stroke="#fecaca"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              ) : mood === 'sent' ? (
                <path
                  d="M45 36 Q60 54 75 36 Z"
                  fill={effectiveCore}
                  stroke={effectiveCore}
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
              ) : mood === 'ok' ? (
                <path
                  d="M46 37 Q60 50 74 37"
                  fill="none"
                  stroke={effectiveCore}
                  strokeWidth="3.4"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M50 39 Q60 46 70 39"
                  fill="none"
                  stroke={effectiveCore}
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </div>

          {/* Warm Glowing Shade Rim */}
          <div
            className={`h-2.5 -mt-[1px] rounded-full transition-all duration-300 ${
              heroOnly ? 'w-[228px] sm:w-[276px]' : 'w-[174px] sm:w-[196px]'
            }`}
            style={{
              background: isOn
                ? `linear-gradient(90deg, ${effectiveGlow} 0%, ${effectiveCore} 50%, ${effectiveGlow} 100%)`
                : 'linear-gradient(90deg, #1b2029 0%, #3d3528 50%, #1b2029 100%)',
              boxShadow: isOn
                ? `0 4px 28px 6px ${effectiveGlow}bb, 0 0 10px ${effectiveCore}`
                : 'none',
            }}
          />

          {/* Glowing Bulb */}
          <motion.div
            animate={{
              opacity: isOn ? (flicker ? [0.2, 1, 0.35, 1] : 1) : 0.3,
              scale: isOn ? 1 : 0.9,
            }}
            transition={{ duration: flicker ? 0.3 : 0.35 }}
            className={`-mt-1.5 rounded-b-full ${heroOnly ? 'h-7 w-14' : 'h-5 w-11'}`}
            style={{
              background: isOn
                ? `radial-gradient(circle at 50% 30%, #ffffff 0%, ${effectiveCore} 52%, ${effectiveGlow} 100%)`
                : 'radial-gradient(circle at 50% 30%, #4b4232 0%, #1f1b15 100%)',
              boxShadow: isOn ? `0 10px 42px 10px ${effectiveGlow}cc` : 'none',
            }}
          />

          {/* Floating Zzz while asleep */}
          <AnimatePresence>
            {!isOn && (
              <motion.div
                key="zzz"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="pointer-events-none absolute -top-2 -right-8 flex flex-col items-end font-mono font-bold text-amber-200/55"
              >
                <motion.span
                  animate={{ y: [0, -10, -20], opacity: [0, 0.9, 0], x: [0, 6, 11] }}
                  transition={{ repeat: Infinity, duration: 2.6, delay: 0 }}
                  className={heroOnly ? 'text-[16px]' : 'text-[13px]'}
                >
                  z
                </motion.span>
                <motion.span
                  animate={{ y: [0, -10, -20], opacity: [0, 0.7, 0], x: [0, 4, 8] }}
                  transition={{ repeat: Infinity, duration: 2.6, delay: 1.1 }}
                  className={heroOnly ? 'text-[12px] -mt-2 mr-3' : 'text-[10px] -mt-2 mr-3'}
                >
                  z
                </motion.span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Draggable / Clickable Pull Cord */}
          <div
            className={`absolute flex flex-col items-center z-20 ${
              heroOnly
                ? 'right-[30px] sm:right-[38px] top-[128px] sm:top-[150px]'
                : 'right-[22px] sm:right-[26px] top-[98px] sm:top-[110px]'
            }`}
            style={{ touchAction: 'none' }}
          >
            <motion.div
              style={{ height: cordHeight }}
              className="w-[2.5px] rounded-full origin-top"
              animate={{
                background: isOn
                  ? `linear-gradient(180deg, ${effectiveRim} 0%, #fff7d6 100%)`
                  : 'linear-gradient(180deg, #9ca3af 0%, #f59e0b 100%)',
              }}
            />

            <motion.button
              type="button"
              drag="y"
              dragConstraints={{ top: 0, bottom: 84 }}
              dragElastic={{ top: 0.05, bottom: 0.25 }}
              dragSnapToOrigin
              onDragStart={() => {
                didDragToggleRef.current = false;
              }}
              onDrag={(_, info) => {
                dragDistance.set(Math.max(0, info.offset.y));
              }}
              onDragEnd={(_, info) => {
                const pulled = Math.max(0, info.offset.y);
                dragDistance.set(0);
                if (pulled >= PULL_THRESHOLD) {
                  didDragToggleRef.current = true;
                  triggerToggle();
                }
              }}
              onClick={() => {
                if (didDragToggleRef.current) {
                  didDragToggleRef.current = false;
                  return;
                }
                triggerToggle();
              }}
              whileHover={{ scale: 1.14 }}
              whileTap={{ scale: 0.94 }}
              aria-label={isOn ? 'Pull cord to turn lamp off' : 'Pull cord to turn lamp on'}
              aria-pressed={isOn}
              className={`relative -mt-1 flex items-center justify-center rounded-full cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 ${
                heroOnly ? 'h-10 w-10' : 'h-8 w-8'
              }`}
            >
              {!isOn && (
                <span
                  className="pointer-events-none absolute inset-0 rounded-full animate-ping opacity-60"
                  style={{ background: theme.glow }}
                />
              )}
              <span
                className={`relative rounded-full border shadow-lg ${
                  heroOnly ? 'h-6 w-6' : 'h-5 w-5'
                }`}
                style={{
                  background: isOn
                    ? `radial-gradient(circle at 32% 28%, #ffffff 0%, ${effectiveRim} 55%, ${effectiveGlow} 100%)`
                    : 'radial-gradient(circle at 32% 28%, #fff7d6 0%, #f59e0b 55%, #92400e 100%)',
                  borderColor: 'rgba(255,255,255,0.55)',
                  boxShadow: isOn
                    ? `0 0 22px ${effectiveGlow}`
                    : `0 0 18px ${theme.glow}88`,
                }}
              />
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Minimal Command while OFF · Status + Swatches while ON */}
      <div
        className={`relative z-10 flex flex-col items-center gap-3 w-full ${
          heroOnly ? 'mt-28 sm:mt-32' : 'mt-16 sm:mt-20'
        }`}
      >
        {heroOnly ? (
          <motion.button
            type="button"
            onClick={triggerToggle}
            animate={{ y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
            className="inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-[12.5px] sm:text-[13px] font-mono uppercase tracking-[0.18em] font-semibold cursor-pointer transition-colors hover:bg-amber-400/15"
            style={{
              background: 'rgba(245,158,11,0.1)',
              border: '1px solid rgba(245,158,11,0.38)',
              color: '#fde68a',
            }}
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{
                background: theme.glow,
                boxShadow: `0 0 10px ${theme.glow}`,
              }}
            />
            <span>Pull the cord ↓</span>
          </motion.button>
        ) : (
          <>
            <button
              type="button"
              onClick={triggerToggle}
              className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[10.5px] font-mono uppercase tracking-[0.16em] font-semibold cursor-pointer transition-all hover:scale-[1.03]"
              style={{
                background: `${effectiveGlow}22`,
                border: `1px solid ${effectiveGlow}58`,
                color: effectiveCore,
              }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{
                  background: effectiveGlow,
                  boxShadow: `0 0 10px ${effectiveGlow}`,
                }}
              />
              <span>{statusText}</span>
            </button>

            <div
              className="flex items-center gap-2.5 px-3 py-1.5 rounded-full"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.1)',
              }}
              role="group"
              aria-label="Choose lamp glow color"
            >
              {LAMP_THEMES.map((swatch) => {
                const active = swatch.id === theme.id;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    onClick={() => onThemeChange(swatch)}
                    title={swatch.label}
                    aria-label={`Set lamp color to ${swatch.label}`}
                    aria-pressed={active}
                    className="relative h-5 w-5 rounded-full cursor-pointer transition-transform hover:scale-110"
                    style={{
                      background: swatch.glow,
                      boxShadow: active
                        ? `0 0 0 2px #090d16, 0 0 0 3.5px ${swatch.core}, 0 0 12px ${swatch.glow}`
                        : 'none',
                    }}
                  />
                );
              })}
            </div>

            <p className="text-[10.5px] font-mono text-white/45 text-center">
              Pull or tap knob to turn off
            </p>
          </>
        )}
      </div>
    </div>
  );
}
