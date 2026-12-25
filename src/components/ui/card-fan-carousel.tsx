"use client";

import { useState, useEffect, useRef, useCallback, type ReactNode } from "react";
import gsap from "gsap";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface CardItem {
  id?: string;
  imgUrl?: string;
  alt?: string;
  linkUrl?: string;
  accent?: string;
  content?: ReactNode;
}

interface CardFanCarouselProps {
  cards: CardItem[];
  activeIndex?: number;
  onActiveChange?: (index: number) => void;
  onCardSelect?: (index: number) => void;
  ariaLabel?: string;
  hint?: string;
}

interface SlotPose {
  rot: number;
  scale: number;
  x: number;
  y: number;
  zIndex: number;
  opacity: number;
}

const MAX_VISIBLE = 5;
const HALF = 2;

// Symmetric fan poses around center (offset 0). Offsets are in px scaled by container width.
// Wide zIndex gaps (30 / 20 / 10) guarantee center card always renders cleanly on top.
const SLOT_MAP: Record<number, SlotPose> = {
  [-2]: { rot: -15, scale: 0.78, x: -372, y: 46, zIndex: 10, opacity: 0.92 },
  [-1]: { rot: -7.5, scale: 0.89, x: -206, y: 18, zIndex: 20, opacity: 1 },
  [0]: { rot: 0, scale: 1.0, x: 0, y: 0, zIndex: 30, opacity: 1 },
  [1]: { rot: 7.5, scale: 0.89, x: 206, y: 18, zIndex: 20, opacity: 1 },
  [2]: { rot: 15, scale: 0.78, x: 372, y: 46, zIndex: 10, opacity: 0.92 },
};

function getSpreadMultiplier(containerWidth: number) {
  if (containerWidth < 380) return 0.19;
  if (containerWidth < 480) return 0.25;
  if (containerWidth < 640) return 0.36;
  if (containerWidth < 768) return 0.52;
  if (containerWidth < 940) return 0.70;
  if (containerWidth < 1140) return 0.88;
  return 1.02;
}

function getCircularOffset(index: number, active: number, total: number): number {
  let diff = (index - active) % total;
  if (diff > total / 2) diff -= total;
  if (diff < -total / 2) diff += total;
  return diff;
}

const ARROW_STYLE: React.CSSProperties = {
  background: "var(--pf-surface-strong)",
  border: "1.5px solid var(--pf-border-strong)",
  color: "var(--pf-text)",
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
};

export default function CardFanCarousel({
  cards,
  activeIndex: controlledIndex,
  onActiveChange,
  onCardSelect,
  ariaLabel = "Experience card carousel",
  hint = "Swipe, click any card, or use arrows",
}: CardFanCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isAnimating = useRef(false);
  const hasEntered = useRef(false);
  const directionRef = useRef<"left" | "right" | null>(null);
  const prevVisibleRef = useRef<Set<number>>(new Set());
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const didSwipeRef = useRef(false);

  const totalCards = cards.length;
  const [internalIndex, setInternalIndex] = useState(0);
  const activeIndex = controlledIndex !== undefined ? controlledIndex : internalIndex;

  const selectIndex = useCallback(
    (next: number, dir?: "left" | "right") => {
      if (totalCards <= 1 || isAnimating.current) return;
      const wrapped = ((next % totalCards) + totalCards) % totalCards;
      if (wrapped === activeIndex) return;
      directionRef.current =
        dir ?? (getCircularOffset(wrapped, activeIndex, totalCards) > 0 ? "right" : "left");
      if (controlledIndex === undefined) setInternalIndex(wrapped);
      onActiveChange?.(wrapped);
    },
    [activeIndex, controlledIndex, onActiveChange, totalCards]
  );

  const cycle = useCallback(
    (dir: "left" | "right") => {
      selectIndex(dir === "right" ? activeIndex + 1 : activeIndex - 1, dir);
    },
    [activeIndex, selectIndex]
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !totalCards) return;

    const cardElements = Array.from(container.querySelectorAll<HTMLElement>(".fan-card"));
    if (!cardElements.length) return;

    const visibleMap = new Map<number, number>();
    if (totalCards <= MAX_VISIBLE) {
      cards.forEach((_, i) => {
        visibleMap.set(i, getCircularOffset(i, activeIndex, totalCards));
      });
    } else {
      for (let offset = -HALF; offset <= HALF; offset++) {
        const idx = ((activeIndex + offset) % totalCards + totalCards) % totalCards;
        visibleMap.set(idx, offset);
      }
    }

    const previouslyVisible = prevVisibleRef.current;
    const direction = directionRef.current;
    const isFirstMount = !hasEntered.current;
    const spread = getSpreadMultiplier(container.clientWidth || window.innerWidth);

    if (isFirstMount) isAnimating.current = true;

    let completedCount = 0;
    const visibleCount = visibleMap.size;
    const onCardDone = () => {
      completedCount += 1;
      if (completedCount >= visibleCount) {
        isAnimating.current = false;
        if (isFirstMount) hasEntered.current = true;
      }
    };

    cardElements.forEach((card, cardIndex) => {
      const offset = visibleMap.get(cardIndex);
      const wasVisible = previouslyVisible.has(cardIndex);

      if (offset !== undefined) {
        const base = SLOT_MAP[Math.max(-2, Math.min(2, offset))];
        // Always apply zIndex immediately — never tween it inside gsap.to()
        gsap.set(card, { zIndex: base.zIndex, pointerEvents: "auto" });

        const target = {
          x: base.x * spread,
          y: base.y,
          rotation: base.rot,
          scale: base.scale,
          opacity: base.opacity,
        };

        if (isFirstMount) {
          gsap.set(card, {
            x: 0,
            y: 96,
            rotation: 0,
            scale: 0.62,
            opacity: 0,
            zIndex: base.zIndex,
          });
          gsap.to(card, {
            ...target,
            duration: 0.95,
            ease: "elastic.out(1.02, 0.8)",
            delay: 0.08 + Math.abs(offset) * 0.06,
            onComplete: onCardDone,
          });
        } else if (!wasVisible) {
          const enterDir = direction === "right" ? 1 : -1;
          gsap.set(card, {
            x: enterDir * 290 * spread,
            y: base.y + 18,
            rotation: enterDir * 22,
            scale: 0.62,
            opacity: 0,
            zIndex: base.zIndex,
          });
          gsap.to(card, {
            ...target,
            duration: 0.48,
            ease: "power3.out",
            onComplete: onCardDone,
          });
        } else {
          gsap.to(card, {
            ...target,
            duration: 0.44,
            ease: "power3.out",
            onComplete: onCardDone,
          });
        }
      } else if (wasVisible) {
        const exitDir = direction === "right" ? -1 : 1;
        gsap.set(card, { zIndex: 1, pointerEvents: "none" });
        gsap.to(card, {
          x: exitDir * 290 * spread,
          y: 44,
          opacity: 0,
          scale: 0.62,
          rotation: exitDir * 22,
          duration: 0.34,
          ease: "power2.in",
        });
      } else {
        gsap.set(card, {
          opacity: 0,
          scale: 0.55,
          x: 0,
          y: 28,
          rotation: 0,
          zIndex: 0,
          pointerEvents: "none",
        });
      }
    });

    prevVisibleRef.current = new Set(visibleMap.keys());

    // Magnetic hover fan on desktop pointers
    const visibleEntries: { el: HTMLElement; offset: number }[] = [];
    cardElements.forEach((el, i) => {
      const off = visibleMap.get(i);
      if (off !== undefined) visibleEntries.push({ el, offset: off });
    });

    let hoveredOffset: number | null = null;
    let leaveTimer: ReturnType<typeof setTimeout> | null = null;

    const applyHover = (targetOffset: number | null) => {
      const curSpread = getSpreadMultiplier(container.clientWidth || window.innerWidth);
      visibleEntries.forEach(({ el, offset }) => {
        const base = SLOT_MAP[Math.max(-2, Math.min(2, offset))];
        let tx = base.x * curSpread;
        let ty = base.y;
        let trot = base.rot;
        let tscale = base.scale;
        let tz = base.zIndex;

        if (targetOffset !== null) {
          if (offset === targetOffset) {
            ty -= 18;
            tscale *= 1.045;
            tz = 40;
          } else {
            const dist = Math.abs(offset - targetOffset);
            const push = (offset < targetOffset ? -1 : 1) * (36 / dist) * curSpread;
            tx += push;
            trot += (offset < targetOffset ? -1 : 1) * (2.5 / dist);
          }
        }

        gsap.to(el, {
          x: tx,
          y: ty,
          rotation: trot,
          scale: tscale,
          duration: 0.42,
          ease: "elastic.out(1, 0.78)",
          overwrite: "auto",
        });
        gsap.set(el, { zIndex: tz });
      });
    };

    const enterHandlers = visibleEntries.map(({ el, offset }) => {
      const handler = () => {
        if (isAnimating.current) return;
        if (window.matchMedia && !window.matchMedia("(hover: hover)").matches) return;
        if (leaveTimer) {
          clearTimeout(leaveTimer);
          leaveTimer = null;
        }
        if (hoveredOffset !== offset) {
          hoveredOffset = offset;
          applyHover(offset);
        }
      };
      el.addEventListener("mouseenter", handler);
      return { el, handler };
    });

    const onMouseLeave = () => {
      if (isAnimating.current) return;
      if (leaveTimer) clearTimeout(leaveTimer);
      leaveTimer = setTimeout(() => {
        hoveredOffset = null;
        applyHover(null);
      }, 45);
    };
    container.addEventListener("mouseleave", onMouseLeave);

    const onResize = () => {
      if (!isAnimating.current) applyHover(hoveredOffset);
    };
    window.addEventListener("resize", onResize);

    return () => {
      enterHandlers.forEach(({ el, handler }) => el.removeEventListener("mouseenter", handler));
      container.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("resize", onResize);
      if (leaveTimer) clearTimeout(leaveTimer);
    };
  }, [activeIndex, cards, totalCards]);

  // Pointer & touch swipe handlers
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    didSwipeRef.current = false;
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    dragStartRef.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      didSwipeRef.current = true;
      cycle(dx < 0 ? "right" : "left");
    }
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      cycle("right");
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      cycle("left");
    } else if (e.key === "Enter" || e.key === " ") {
      if (onCardSelect) {
        e.preventDefault();
        onCardSelect(activeIndex);
      }
    }
  };

  if (!totalCards) return null;

  return (
    <div
      className="flex flex-col items-center w-full relative z-20 outline-none"
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <div
        className="flex items-center justify-center w-full overflow-x-clip py-2"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          dragStartRef.current = null;
        }}
      >
        <div
          ref={containerRef}
          className="fan-layout flex relative justify-center items-center w-full"
        >
          {cards.map((card, index) => {
            const isActive = index === activeIndex;
            const inner = card.content ? (
              <div className="relative w-full h-full overflow-hidden">{card.content}</div>
            ) : (
              <div className="relative w-full h-full overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={card.imgUrl}
                  loading="lazy"
                  alt={card.alt || `Card ${index + 1}`}
                  draggable={false}
                  className="absolute inset-0 w-full h-full object-cover z-10 pointer-events-none"
                />
              </div>
            );

            const relOffset = getCircularOffset(index, activeIndex, totalCards);
            const slotPose =
              Math.abs(relOffset) <= HALF ? SLOT_MAP[relOffset] : undefined;
            const frameStyle: React.CSSProperties = {
              zIndex: slotPose ? slotPose.zIndex : 0,
              border: isActive
                ? `1.5px solid ${card.accent ? `${card.accent}d0` : "var(--sec-accent)"}`
                : "1px solid rgba(255,255,255,0.16)",
              boxShadow: isActive
                ? `0 32px 72px -18px ${card.accent ? `${card.accent}88` : "rgba(0,0,0,0.85)"}, 0 18px 40px -16px rgba(0,0,0,0.72), inset 0 1px 0 rgba(255,255,255,0.28)`
                : "0 20px 44px -18px rgba(0,0,0,0.78), inset 0 1px 0 rgba(255,255,255,0.14)",
            };

            if (card.linkUrl && isActive) {
              return (
                <a
                  key={card.id ?? index}
                  href={card.linkUrl}
                  target={card.linkUrl.startsWith("http") ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  className="fan-card block cursor-pointer"
                  style={frameStyle}
                  onClick={(e) => {
                    if (didSwipeRef.current) e.preventDefault();
                  }}
                >
                  {inner}
                </a>
              );
            }

            return (
              <button
                key={card.id ?? index}
                type="button"
                aria-label={card.alt || `Show card ${index + 1}`}
                aria-current={isActive ? "true" : undefined}
                onClick={() => {
                  if (didSwipeRef.current) {
                    didSwipeRef.current = false;
                    return;
                  }
                  if (!isActive) {
                    selectIndex(index);
                  } else if (onCardSelect) {
                    onCardSelect(index);
                  }
                }}
                className="fan-card text-left cursor-pointer"
                style={frameStyle}
              >
                {inner}
              </button>
            );
          })}
        </div>
      </div>

      {/* Controls: Prev · Dots · Next */}
      {totalCards > 1 && (
        <div className="flex flex-col items-center gap-2.5 mt-2 sm:mt-3 z-30">
          <div className="flex items-center justify-center gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={() => cycle("left")}
              aria-label="Previous experience"
              className="h-10 w-10 sm:h-11 sm:w-11 rounded-full flex items-center justify-center cursor-pointer transition-transform hover:scale-105 active:scale-95"
              style={ARROW_STYLE}
            >
              <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>

            <div className="flex items-center gap-2" role="tablist" aria-label="Choose card">
              {cards.map((card, i) => {
                const active = i === activeIndex;
                return (
                  <button
                    key={card.id ?? i}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-label={card.alt || `Card ${i + 1}`}
                    onClick={() => selectIndex(i)}
                    className="h-2 rounded-full transition-all duration-300 cursor-pointer"
                    style={{
                      width: active ? "22px" : "8px",
                      background: active
                        ? card.accent ?? "var(--sec-accent)"
                        : "var(--pf-border-strong)",
                    }}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => cycle("right")}
              aria-label="Next experience"
              className="h-10 w-10 sm:h-11 sm:w-11 rounded-full flex items-center justify-center cursor-pointer transition-transform hover:scale-105 active:scale-95"
              style={ARROW_STYLE}
            >
              <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
          </div>
          <span
            className="text-[11px] sm:text-[11.5px] font-mono tracking-wide"
            style={{ color: "var(--pf-muted)" }}
          >
            {hint}
          </span>
        </div>
      )}
    </div>
  );
}
