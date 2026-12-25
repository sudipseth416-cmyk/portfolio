"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Props for the InteractiveTravelCard component.
 */
export interface InteractiveTravelCardProps {
  /** The main title for the card, e.g., "Sapa Valley" */
  title: string;
  /** A subtitle or location, e.g., "Vietnam" */
  subtitle: string;
  /** Optional eyebrow/kicker label rendered above the title. */
  eyebrow?: string;
  /** Optional rank or badge pill rendered beside the action link. */
  badge?: string;
  /** Optional short summary rendered cleanly over the bottom gradient. */
  description?: string;
  /** Optional accent color for border glow and badge tint. */
  accent?: string;
  /** The URL for the background image. */
  imageUrl: string;
  /** Object fit mode for the background image (default: cover). */
  imageFit?: "cover" | "contain";
  /** Object position for the background image (default: center). */
  imagePosition?: string;
  /** Background color behind the image when using contain fit. */
  imageBg?: string;
  /** The text for the primary action button, e.g., "Book your trip" */
  actionText: string;
  /** Optional destination URL for the top-right link. */
  href?: string;
  /** Callback function when the primary action button is clicked. */
  onActionClick: () => void;
  /** Optional additional class names for custom styling. */
  className?: string;
}

/**
 * A responsive and theme-adaptive card with a 3D tilt effect on hover.
 */
export const InteractiveTravelCard = React.forwardRef<
  HTMLDivElement,
  InteractiveTravelCardProps
>(
  (
    {
      title,
      subtitle,
      eyebrow,
      badge,
      description,
      accent,
      imageUrl,
      imageFit = "cover",
      imagePosition = "center",
      imageBg = "#090d16",
      actionText,
      href,
      onActionClick,
      className,
    },
    ref
  ) => {
    // --- 3D Tilt Animation Logic ---
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 16, stiffness: 160 };
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    const rotateX = useTransform(springY, [-0.5, 0.5], ["8.5deg", "-8.5deg"]);
    const rotateY = useTransform(springX, [-0.5, 0.5], ["-8.5deg", "8.5deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      if (typeof window !== "undefined" && window.matchMedia && !window.matchMedia("(hover: hover)").matches) {
        return;
      }
      const rect = e.currentTarget.getBoundingClientRect();
      const { width, height, left, top } = rect;
      mouseX.set((e.clientX - left) / width - 0.5);
      mouseY.set((e.clientY - top) / height - 0.5);
    };

    const handleMouseLeave = () => {
      mouseX.set(0);
      mouseY.set(0);
    };

    return (
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          borderColor: accent ? `${accent}5c` : undefined,
          boxShadow: accent
            ? `0 38px 80px -28px ${accent}66, 0 24px 50px -24px rgba(0,0,0,0.85)`
            : undefined,
        }}
        className={cn(
          "relative h-[26rem] w-80 rounded-[1.75rem] bg-black/25 shadow-2xl border border-white/15 backdrop-blur-sm",
          className
        )}
      >
        <div
          style={{
            transform: "translateZ(38px)",
            transformStyle: "preserve-3d",
            background: imageBg,
          }}
          className="absolute inset-2.5 sm:inset-4 grid rounded-[1.25rem] overflow-hidden shadow-xl ring-1 ring-inset ring-white/15"
        >
          {/* Background Image */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl}
            alt={`${title}, ${subtitle}`}
            draggable={false}
            style={{ objectPosition: imagePosition }}
            className={cn(
              "absolute inset-0 h-full w-full rounded-[1.25rem] pointer-events-none",
              imageFit === "contain" ? "object-contain p-5 sm:p-8" : "object-cover"
            )}
          />

          {/* Layered darkening & accent scrim for crisp contrast without muting subjects */}
          <div
            className="absolute inset-0 h-full w-full rounded-[1.25rem] pointer-events-none"
            style={{
              background: accent
                ? `linear-gradient(180deg, rgba(6,8,14,0.82) 0%, rgba(6,8,14,0.34) 24%, rgba(6,8,14,0.06) 44%, rgba(6,8,14,0.52) 68%, rgba(6,8,14,0.92) 86%, rgba(6,8,14,0.97) 100%)`
                : "linear-gradient(180deg, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.12) 42%, rgba(0,0,0,0.92) 100%)",
            }}
          />
          {accent && (
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full blur-3xl opacity-35"
              style={{ background: accent }}
            />
          )}

          {/* Card Content (Header & Footer) */}
          <div className="relative z-10 flex h-full min-h-0 flex-col justify-between p-4 sm:p-7 text-white">
            {/* Header section with text and link */}
            <div className="flex items-start justify-between gap-3 sm:gap-4">
              <div className="min-w-0">
                {eyebrow && (
                  <motion.div
                    style={{ transform: "translateZ(30px)" }}
                    className="inline-flex items-center gap-1.5 sm:gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.2em] font-semibold mb-1.5 sm:mb-2 text-white/80 max-w-full"
                  >
                    <span
                      className="h-2 w-2 rounded-full shrink-0"
                      style={{ background: accent ?? "#60a5fa" }}
                    />
                    <span className="truncate">{eyebrow}</span>
                  </motion.div>
                )}
                <motion.h2
                  style={{
                    transform: "translateZ(46px)",
                    textShadow: "0 4px 20px rgba(0,0,0,0.55)",
                  }}
                  className="font-display text-[20px] sm:text-[32px] lg:text-[36px] font-extrabold tracking-[-0.03em] leading-[1.08] text-white"
                >
                  {title}
                </motion.h2>
                <motion.p
                  style={{
                    transform: "translateZ(36px)",
                    color: accent ? `color-mix(in srgb, ${accent} 32%, #ffffff)` : "rgba(255,255,255,0.88)",
                    textShadow: "0 2px 12px rgba(0,0,0,0.55)",
                  }}
                  className="text-[12.5px] sm:text-[15.5px] font-semibold mt-1 sm:mt-1.5 leading-snug"
                >
                  {subtitle}
                </motion.p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {badge && (
                  <motion.span
                    style={{
                      transform: "translateZ(42px)",
                      background: accent ? `${accent}30` : "rgba(255,255,255,0.16)",
                      borderColor: accent ? `${accent}88` : "rgba(255,255,255,0.3)",
                    }}
                    className="hidden sm:inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-mono font-semibold uppercase tracking-wider text-white backdrop-blur-md whitespace-nowrap"
                  >
                    {badge}
                  </motion.span>
                )}
                {href ? (
                  <motion.a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.08, rotate: "2.5deg" }}
                    whileTap={{ scale: 0.92 }}
                    aria-label={`Learn more about ${title}`}
                    style={{ transform: "translateZ(56px)" }}
                    className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-white/18 backdrop-blur-md ring-1 ring-inset ring-white/30 transition-colors hover:bg-white/28"
                  >
                    <ArrowUpRight className="h-5 w-5 text-white" />
                  </motion.a>
                ) : (
                  <motion.button
                    type="button"
                    onClick={onActionClick}
                    whileHover={{ scale: 1.08, rotate: "2.5deg" }}
                    whileTap={{ scale: 0.92 }}
                    aria-label={`Inspect ${title}`}
                    style={{ transform: "translateZ(56px)" }}
                    className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-white/18 backdrop-blur-md ring-1 ring-inset ring-white/30 transition-colors hover:bg-white/28 cursor-pointer"
                  >
                    <ArrowUpRight className="h-5 w-5 text-white" />
                  </motion.button>
                )}
              </div>
            </div>

            {/* Footer Description & Action Button */}
            <div className="space-y-2.5 sm:space-y-4">
              {badge && (
                <div className="sm:hidden">
                  <span
                    className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-white backdrop-blur-md"
                    style={{
                      background: accent ? `${accent}30` : "rgba(255,255,255,0.16)",
                      borderColor: accent ? `${accent}88` : "rgba(255,255,255,0.3)",
                    }}
                  >
                    {badge}
                  </span>
                </div>
              )}

              {description && (
                <motion.p
                  style={{ transform: "translateZ(26px)" }}
                  className="text-[12.5px] sm:text-[15.5px] leading-[1.45] sm:leading-[1.6] text-white/85 max-w-[54ch] line-clamp-2 sm:line-clamp-3"
                >
                  {description}
                </motion.p>
              )}

              <motion.button
                type="button"
                onClick={onActionClick}
                whileHover={{ scale: 1.018 }}
                whileTap={{ scale: 0.975 }}
                style={{ transform: "translateZ(38px)" }}
                className={cn(
                  "w-full rounded-xl py-2.5 sm:py-3.5 text-center text-[13px] sm:text-[14.5px] font-semibold text-white transition-colors cursor-pointer",
                  "bg-white/14 backdrop-blur-md ring-1 ring-inset ring-white/28 hover:bg-white/24"
                )}
              >
                {actionText}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }
);
InteractiveTravelCard.displayName = "InteractiveTravelCard";
