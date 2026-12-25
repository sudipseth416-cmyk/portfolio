"use client"

import { type ReactElement, type ReactNode, useEffect, useRef, useState } from "react"
import { AnimatePresence, MotionConfig, motion } from "framer-motion"
import About from "@/components/About"
import Skills from "@/components/Skills"
import Projects from "@/components/Projects"
import Experience from "@/components/Experience"
import Achievements from "@/components/Achievements"
import Contact from "@/components/Contact"
import { AccentRule, EDITORIAL_EASE, SPRING_SNAPPY, ScrollProgressContext, ScrollRootContext } from "@/components/ui/section-motion"

/* ------------------------------------------------------------------ data */

type Kind = "disc" | "bust" | "waves" | "stripes" | "burst" | "dots" | "skyline" | "pills"

export type OrbitSection = {
  /** Card label and opened panel heading. */
  title: string
  /** Short poster headline drawn on the card artwork. */
  head: string
  /** Concise subtitle shown in the open section rail. */
  tagline?: string
  /** Card frame background colour. */
  frame: string
  /** Accessible accent ink for dark-mode panel text/icons. */
  accentDark?: string
  /** Accessible accent ink for light-mode panel text/icons. */
  accentLight?: string
  /** Artwork gradient start colour. */
  from: string
  /** Artwork gradient end colour. */
  to: string
  /** Card text colour. */
  ink: string
  /** Artwork accent colour. */
  hot: string
  /** Built-in SVG poster illustration style. */
  kind: Kind
  /** True puts the headline vertically on the side; false puts it across the top. */
  side: boolean
  /** Optional photo (URL or data URI). Without one the card draws its own poster art. */
  image?: string
  /** Optional slideshow of photos crossfading inside the card banner. */
  images?: string[]
  /** Per-slide object-position values matching `images`. */
  imageFocuses?: string[]
  /** Slide interval in milliseconds (defaults to 7000). */
  imageInterval?: number
  /** object-position for the photo, e.g. "50% 30%". */
  focus?: string
  /** True keeps the section header/hero pinned on desktop while inner chapters scroll. */
  pinned?: boolean
  /** Any React component or element rendered inside the opened panel. */
  content: ReactNode
}

// Add new entries to this array to grow the orbit with more sections.
export const PORTFOLIO_SECTIONS: OrbitSection[] = [
  {
    title: "About",
    head: "My story",
    tagline: "Identity, education & philosophy",
    frame: "#6a3df0",
    accentDark: "#a78bfa",
    accentLight: "#5b21b6",
    from: "#ff9f1c",
    to: "#e8268f",
    ink: "#f2ecff",
    hot: "#1b1055",
    kind: "bust",
    side: true,
    pinned: true,
    images: ["/img1.jpeg", "/img2.jpeg", "/img3.jpeg", "/img4.jpeg", "/img5.jpeg"],
    imageFocuses: ["50% 34%", "50% 34%", "50% 18%", "46% 36%", "48% 30%"],
    imageInterval: 7000,
    content: <About embedded />,
  },
  {
    title: "Skills",
    head: "Tech stack",
    tagline: "Languages, frameworks & core CS",
    frame: "#18c3d6",
    accentDark: "#22d3ee",
    accentLight: "#0e7490",
    from: "#c9f7ff",
    to: "#14a0c9",
    ink: "#022a33",
    hot: "#022a33",
    kind: "dots",
    side: false,
    image: "/techstack-banner.jpg",
    focus: "68% 50%",
    content: <Skills embedded />,
  },
  {
    title: "Projects",
    head: "Built work",
    tagline: "AI systems, awards & live apps",
    frame: "#e5241d",
    accentDark: "#fb7185",
    accentLight: "#b91c1c",
    from: "#ff5a3c",
    to: "#8f0d0d",
    ink: "#fff3ea",
    hot: "#ffd2b8",
    kind: "disc",
    side: false,
    image: "/projects-banner.jpg",
    focus: "52% 48%",
    content: <Projects embedded />,
  },
  {
    title: "Experience",
    head: "Timeline",
    tagline: "Leadership, roles & milestones",
    frame: "#f5d90a",
    accentDark: "#facc15",
    accentLight: "#b45309",
    from: "#fff2a8",
    to: "#e08a1e",
    ink: "#1a1300",
    hot: "#6b2a00",
    kind: "stripes",
    side: true,
    image: "/experience-banner.jpg",
    focus: "52% 52%",
    content: <Experience embedded />,
  },
  {
    title: "Achievements",
    head: "Honors",
    tagline: "Hackathons, awards & scholars",
    frame: "#2b6ef5",
    accentDark: "#60a5fa",
    accentLight: "#1d4ed8",
    from: "#7dd3fc",
    to: "#1d4ed8",
    ink: "#f4f8ff",
    hot: "#0b1e5b",
    kind: "burst",
    side: false,
    pinned: true,
    image: "/achievements-banner.jpg",
    focus: "62% 50%",
    content: <Achievements embedded />,
  },
  {
    title: "Contact",
    head: "Say hello",
    tagline: "Availability, email & message",
    frame: "#14b86a",
    accentDark: "#34d399",
    accentLight: "#047857",
    from: "#d6ffc4",
    to: "#1f9e5b",
    ink: "#04210f",
    hot: "#04210f",
    kind: "waves",
    side: true,
    image: "/contact-banner.jpg",
    focus: "50% 50%",
    content: <Contact embedded />,
  },
]

/* ------------------------------------------------------------------ art */

function Art({ c, uid }: { c: OrbitSection; uid: string }) {
  const g = "kc-g" + uid
  const h = c.hot
  let body: ReactElement
  switch (c.kind) {
    case "disc":
      body = (
        <g>
          <circle cx="58" cy="34" r="25" fill={"url(#" + g + "d)"} />
          {[31, 37, 43].map((r) => <circle key={r} cx="58" cy="34" r={r - 20} fill="none" stroke={h} strokeOpacity={0.35} strokeWidth="0.7" />)}
          <ellipse cx="50" cy="25" rx="7" ry="3.2" fill="#fff" fillOpacity={0.55} transform="rotate(-30 50 25)" />
          <path d="M12 58 Q40 46 70 56 T100 50 L100 66 L12 66Z" fill={h} fillOpacity={0.35} />
        </g>
      )
      break
    case "bust":
      body = (
        <g>
          <circle cx="62" cy="32" r="22" fill={h} fillOpacity={0.22} />
          <path d="M34 66 C34 50 46 46 62 46 C78 46 90 50 90 66Z" fill="#12082e" />
          <ellipse cx="62" cy="30" rx="10.5" ry="12.5" fill="#12082e" />
          <path d="M51 26 C52 18 60 14 68 16 C74 18 74 24 72 28" fill="none" stroke={h} strokeOpacity={0.55} strokeWidth="1.2" />
          <circle cx="53.5" cy="30" r="5.2" fill="none" stroke="#ff7a3c" strokeWidth="1.6" />
        </g>
      )
      break
    case "waves":
      body = (
        <g>
          {[0, 1, 2, 3, 4].map((k) => <path key={k} d={"M0 " + (28 + k * 9) + " Q20 " + (18 + k * 9) + " 40 " + (28 + k * 9) + " T80 " + (28 + k * 9) + " T120 " + (28 + k * 9) + " V70 H0Z"} fill={k % 2 ? "#0b6f8a" : "#46e0d2"} fillOpacity={0.5 + k * 0.1} />)}
          <circle cx="76" cy="20" r="8" fill="#fff" fillOpacity={0.35} />
          <circle cx="76" cy="20" r="3" fill="#fff" fillOpacity={0.8} />
        </g>
      )
      break
    case "stripes":
      body = (
        <g>
          {[0, 1, 2, 3, 4, 5].map((k) => <rect key={k} x={36 + k * 11} y="-10" width="5.5" height="90" fill={k % 2 ? "#ff5a1f" : "#fff6c9"} transform="rotate(24 60 33)" />)}
          <circle cx="68" cy="30" r="11" fill="#1a1300" />
          <path d="M60 40 L68 22 L76 40Z" fill="#fff2a8" />
        </g>
      )
      break
    case "burst": {
      const pts = Array.from({ length: 24 }, (_, k) => {
        const a = (k / 24) * Math.PI * 2
        const r = k % 2 ? 13 : 28
        return (60 + Math.cos(a) * r).toFixed(1) + "," + (34 + Math.sin(a) * r).toFixed(1)
      }).join(" ")
      body = (
        <g>
          <polygon points={pts} fill={h} fillOpacity={0.9} />
          <circle cx="60" cy="34" r="9" fill="#fff" />
        </g>
      )
      break
    }
    case "dots":
      body = (
        <g>
          {Array.from({ length: 45 }, (_, k) => {
            const cx = 12 + (k % 9) * 10.5
            const cy = 10 + Math.floor(k / 9) * 11
            const r = 0.8 + 3.6 * Math.max(0, 1 - Math.hypot(cx - 66, cy - 30) / 38)
            return <circle key={k} cx={cx} cy={cy} r={r} fill={h} fillOpacity={0.9} />
          })}
        </g>
      )
      break
    case "skyline":
      body = (
        <g>
          <circle cx="70" cy="24" r="14" fill="#fff6e8" fillOpacity={0.85} />
          {[[30, 30], [40, 20], [50, 36], [60, 16], [72, 28], [84, 38]].map(([x, t], k) => <rect key={k} x={x} y={t + 8} width="9" height={66 - t - 8} fill="#2a0f00" fillOpacity={0.88 - k * 0.04} />)}
          <path d="M20 14 L26 4 L32 14 Z" fill="#2a0f00" />
        </g>
      )
      break
    default:
      body = (
        <g>
          {[0, 1, 2, 3].map((k) => <rect key={k} x={26 + k * 5} y={8 + k * 14} width={56 - k * 5} height="10" rx="5" fill={k % 2 ? "#04210f" : "#fff"} fillOpacity={k % 2 ? 0.85 : 0.9} />)}
        </g>
      )
  }
  return (
    <svg viewBox="0 0 100 66" preserveAspectRatio="xMidYMid slice" className="kc-svg" aria-hidden="true">
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={c.from} /><stop offset="1" stopColor={c.to} /></linearGradient>
        <radialGradient id={g + "d"} cx="0.38" cy="0.32" r="0.8"><stop offset="0" stopColor={c.ink} /><stop offset="0.5" stopColor={c.from} /><stop offset="1" stopColor={c.to} /></radialGradient>
      </defs>
      <rect width="100" height="66" fill={"url(#" + g + ")"} />
      {body}
    </svg>
  )
}

/* ------------------------------------------------------------------ css */

const CSS =
  ".kc-root{position:relative;width:100%;overflow:hidden;isolation:isolate;font-family:var(--font-sans-display),system-ui,-apple-system,'Segoe UI',sans-serif;background:var(--kc-bg);color:var(--kc-fg);transition:background-color .7s ease,color .7s ease;outline:none;user-select:none;-webkit-user-select:none;touch-action:pan-y;--kc-gut:clamp(16px,3.2vw,48px)}" +
  ".kc-dark{--kc-bg:#050507;--kc-fg:#f4f2ee;--kc-dim:rgba(244,242,238,.58);--kc-pill:rgba(255,255,255,.09);--kc-pillb:rgba(255,255,255,.16);--kc-btn:#f4f2ee;--kc-btnfg:#0b0b0d;--kc-ray:rgba(255,255,255,.5);--kc-glow:rgba(255,255,255,.95);--pf-panel-bg:rgba(12,13,18,.90);--pf-surface:rgba(255,255,255,.048);--pf-surface-strong:rgba(255,255,255,.085);--pf-surface-hover:rgba(255,255,255,.10);--pf-border:rgba(255,255,255,.11);--pf-border-strong:rgba(255,255,255,.22);--pf-text:#f5f4f0;--pf-text-secondary:rgba(245,244,240,.78);--pf-muted:rgba(245,244,240,.56);--pf-subtle:rgba(245,244,240,.36);--pf-chip-bg:rgba(255,255,255,.065);--pf-input-bg:rgba(255,255,255,.055);--pf-contrast-bg:#f5f4f0;--pf-contrast-fg:#0b0b0e;--pf-shadow:0 24px 52px -24px rgba(0,0,0,.85);--pf-invert-icon:invert(1)}" +
  ".kc-light{--kc-bg:#e9e8e5;--kc-fg:#0d0d0f;--kc-dim:rgba(13,13,15,.58);--kc-pill:rgba(255,255,255,.78);--kc-pillb:rgba(0,0,0,.1);--kc-btn:#0d0d0f;--kc-btnfg:#f4f2ee;--kc-ray:rgba(255,255,255,.95);--kc-glow:rgba(255,255,255,1);--pf-panel-bg:rgba(252,251,248,.93);--pf-surface:rgba(255,255,255,.84);--pf-surface-strong:rgba(255,255,255,.96);--pf-surface-hover:#ffffff;--pf-border:rgba(13,13,16,.11);--pf-border-strong:rgba(13,13,16,.20);--pf-text:#0d0d10;--pf-text-secondary:rgba(13,13,16,.76);--pf-muted:rgba(13,13,16,.56);--pf-subtle:rgba(13,13,16,.38);--pf-chip-bg:rgba(13,13,16,.06);--pf-input-bg:rgba(255,255,255,.96);--pf-contrast-bg:#0d0d10;--pf-contrast-fg:#f5f4f0;--pf-shadow:0 20px 44px -24px rgba(13,13,16,.22);--pf-invert-icon:invert(0)}" +
  ".kc-root .pf-card{background:var(--pf-surface);border:1px solid var(--pf-border);box-shadow:0 1px 0 rgba(255,255,255,.04) inset;transition:background-color .22s cubic-bezier(.22,1,.36,1),border-color .22s cubic-bezier(.22,1,.36,1),box-shadow .22s cubic-bezier(.22,1,.36,1),transform .22s cubic-bezier(.22,1,.36,1)}" +
  ".kc-root .pf-card:hover{background:var(--pf-surface-hover);border-color:var(--pf-border-strong);box-shadow:var(--pf-shadow)}" +
  ".kc-root .pf-card-static{background:var(--pf-surface);border:1px solid var(--pf-border);box-shadow:0 1px 0 rgba(255,255,255,.04) inset}" +
  ".kc-root .pf-chip{background:var(--pf-chip-bg);border:1px solid var(--pf-border);color:var(--pf-text-secondary)}" +
  ".kc-root .pf-input{background:var(--pf-input-bg);border:1px solid var(--pf-border);color:var(--pf-text);transition:border-color .2s ease,box-shadow .2s ease,background-color .2s ease}" +
  ".kc-root .pf-input::placeholder{color:var(--pf-subtle)}" +
  ".kc-root .pf-input:focus{outline:none;border-color:var(--sec-accent);box-shadow:0 0 0 3px var(--sec-soft)}" +
  ".kc-root[data-density='compact'] .kc-scroll .pf-card,.kc-root[data-density='compact'] .kc-scroll .pf-card-static{padding:12px 14px!important}" +
  ".kc-stage{position:absolute;inset:0;perspective:1400px;z-index:1}" +
  ".kc-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}" +
  ".kc-light-wrap{position:absolute;left:0;top:0;width:0;height:0;pointer-events:none;z-index:2;will-change:transform,opacity;transform:translateZ(0)}" +
  ".kc-bloom{position:absolute;width:var(--kc-lw);height:var(--kc-lw);left:calc(var(--kc-lw)/-2);top:calc(var(--kc-lw)/-2);border-radius:50%;background:radial-gradient(closest-side,var(--kc-glow) 0,rgba(255,236,244,.42) 5%,rgba(255,220,236,.12) 18%,rgba(255,255,255,.03) 45%,rgba(255,255,255,0) 100%)}" +
  ".kc-rays-wrap{position:absolute;left:0;top:0;will-change:transform;transform:translateZ(0)}" +
  ".kc-rays{position:absolute;width:var(--kc-lw);height:var(--kc-lw);left:calc(var(--kc-lw)/-2);top:calc(var(--kc-lw)/-2);border-radius:50%;background:repeating-conic-gradient(from 0deg,var(--kc-ray) 0deg,rgba(255,255,255,0) 1.6deg,rgba(255,255,255,0) 15deg,var(--kc-ray) 15deg);-webkit-mask-image:radial-gradient(closest-side,#000 0,rgba(0,0,0,.4) 18%,transparent 62%);mask-image:radial-gradient(closest-side,#000 0,rgba(0,0,0,.4) 18%,transparent 62%);opacity:.3;backface-visibility:hidden}" +
  ".kc-rays2{transform:rotate(7deg) scale(.72);opacity:.2;background:repeating-conic-gradient(from 0deg,var(--kc-ray) 0deg,rgba(255,255,255,0) 1.4deg,rgba(255,255,255,0) 23deg,var(--kc-ray) 23deg)}" +
  ".kc-core{position:absolute;width:calc(var(--kc-lw)*.03);height:calc(var(--kc-lw)*.03);left:calc(var(--kc-lw)*-.015);top:calc(var(--kc-lw)*-.015);border-radius:50%;background:#fff;box-shadow:0 0 calc(var(--kc-lw)*.02) calc(var(--kc-lw)*.012) rgba(255,250,252,.95),0 0 calc(var(--kc-lw)*.09) calc(var(--kc-lw)*.03) rgba(255,214,232,.35)}" +
  ".kc-card{position:absolute;left:50%;top:50%;width:var(--kc-cw);height:var(--kc-ch);margin:calc(var(--kc-ch)/-2) 0 0 calc(var(--kc-cw)/-2);font-size:calc(var(--kc-cw)/20);transform-origin:50% 50%;transform-style:preserve-3d;visibility:hidden;will-change:transform}" +
  ".kc-slice{position:absolute;top:0;height:100%;overflow:hidden;opacity:var(--kc-o,0);backface-visibility:hidden;-webkit-backface-visibility:hidden}" +
  ".kc-face{position:absolute;top:0;height:100%;width:var(--kc-cw);border-radius:.75em;overflow:hidden;box-shadow:inset 0 0 0 .08em rgba(255,255,255,.2)}" +
  ".kc-veil{position:absolute;inset:0;background:var(--kc-bg);opacity:var(--kc-v,0);pointer-events:none;transition:background-color .7s ease}" +
  ".kc-shade{position:absolute;left:8%;right:8%;top:14%;bottom:-6%;border-radius:2em;background:rgba(0,0,0,.55);filter:blur(1.6em);opacity:0;pointer-events:none}" +
  ".kc-light .kc-shade{background:rgba(40,30,20,.32)}" +
  ".kc-hit{position:absolute;inset:0;border:0;padding:0;margin:0;background:transparent;cursor:pointer;border-radius:.75em;color:inherit;font:inherit;text-align:left;transform:translateZ(2px)}" +
  ".kc-hit:focus-visible{outline:.25em solid #fff;outline-offset:.2em}" +
  ".kc-light .kc-hit:focus-visible{outline-color:#0d0d0f}" +
  ".kc-art{position:absolute;overflow:hidden;border-radius:.42em;pointer-events:none;background:rgba(0,0,0,.2)}" +
  ".kc-svg,.kc-img{position:absolute;inset:0;width:100%;height:100%;max-width:none;display:block}.kc-img{object-fit:cover}" +
  ".kc-slide{opacity:0;transform:scale(1.06);transition:opacity 1.15s cubic-bezier(.22,1,.36,1),transform 7.2s ease-out;will-change:opacity,transform}" +
  ".kc-slide.is-on{opacity:1;transform:scale(1)}" +
  ".kc-art-scrim{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(12,6,30,.48) 0%,rgba(12,6,30,0) 32%,rgba(12,6,30,0) 70%,rgba(12,6,30,.52) 100%)}" +
  ".kc-slide-bars{position:absolute;left:5%;right:5%;bottom:4.5%;display:flex;gap:3px;z-index:2;pointer-events:none}" +
  ".kc-slide-bar{flex:1;height:2.2px;border-radius:99em;background:rgba(255,255,255,.32);overflow:hidden}" +
  ".kc-slide-bar i{display:block;height:100%;width:100%;background:#fff;transform-origin:left center;transform:scaleX(0)}" +
  ".kc-slide-bar.is-done i{transform:scaleX(1)}" +
  ".kc-slide-bar.is-live i{animation:kcSlideFill linear forwards}" +
  "@keyframes kcSlideFill{from{transform:scaleX(0)}to{transform:scaleX(1)}}" +
  ".kc-head{position:absolute;pointer-events:none;font-family:var(--font-syne),var(--font-sans-display),sans-serif;font-weight:800;line-height:.92;letter-spacing:-.03em;text-transform:uppercase}" +
  ".kc-head-side{left:2.8%;top:6%;bottom:5.5%;width:22.5%;writing-mode:vertical-rl;transform:rotate(180deg);font-size:1.58em;line-height:.88;display:flex;align-items:center;justify-content:flex-start;text-transform:uppercase;overflow:hidden}" +
  ".kc-head-over{left:4%;top:3.8%;height:14.5%;max-width:65%;font-size:1.48em;line-height:1;text-transform:uppercase;display:flex;align-items:center;white-space:nowrap;letter-spacing:-.025em}" +
  ".kc-badge{position:absolute;right:5.5%;top:8%;color:#fff;display:flex;align-items:center;gap:.35em;font-size:.62em;font-weight:800;letter-spacing:-.01em;pointer-events:none;white-space:nowrap;text-shadow:0 .05em .4em rgba(0,0,0,.45)}" +
  ".kc-band .kc-badge{top:6.2%;right:4.6%;color:inherit;text-shadow:none}" +
  ".kc-badge i{width:.72em;height:.72em;border-radius:50%;border:.2em solid currentColor;display:block;box-sizing:border-box}" +
  ".kc-sheen{position:absolute;inset:0;pointer-events:none;border-radius:inherit;background:linear-gradient(100deg,rgba(0,0,0,.22) 0,rgba(255,255,255,.0) 18%,rgba(255,255,255,.16) 46%,rgba(255,255,255,0) 62%,rgba(0,0,0,.18) 100%);mix-blend-mode:soft-light}" +
  ".kc-chip{position:absolute;left:0;top:0;display:flex;align-items:center;gap:.5em;padding:.45em .9em .45em .7em;border-radius:99em;background:#fff;color:#0b0b0d;font-size:.95em;font-weight:700;pointer-events:none;opacity:0;transform:translate(-50%,-160%);transition:opacity .18s ease;box-shadow:0 .4em 1.2em rgba(0,0,0,.3);white-space:nowrap}" +
  ".kc-chip i{width:.7em;height:.7em;border-radius:50%;display:block}" +
  ".kc-chip b{font-weight:500;opacity:.5}" +
  ".kc-hit:hover .kc-chip{opacity:1}" +
  ".kc-open-on .kc-hit:hover .kc-chip{opacity:0}" +
  ".kc-top{position:absolute;left:var(--kc-gut);right:var(--kc-gut);top:calc(env(safe-area-inset-top,0px) + var(--kc-s)*22px);height:calc(var(--kc-s)*44px);display:flex;align-items:flex-start;justify-content:space-between;z-index:30;pointer-events:none}" +
  ".kc-brand{display:flex;flex-direction:column;gap:calc(var(--kc-s)*3px);pointer-events:auto;text-decoration:none;color:inherit}" +
  ".kc-brand b{font-family:var(--font-syne),var(--font-sans-display),sans-serif;font-weight:800;font-size:calc(var(--kc-s)*24px);line-height:1;letter-spacing:-.03em}" +
  ".kc-brand b sup{font-size:.5em;vertical-align:top;margin-left:.1em}" +
  ".kc-brand span{font-size:calc(var(--kc-s)*11.5px);color:var(--kc-dim);line-height:1.25;letter-spacing:-.005em}" +
  ".kc-nav{display:flex;gap:calc(var(--kc-s)*8px);align-items:center;transition:opacity .45s ease,transform .45s ease;pointer-events:auto}" +
  ".kc-open-on .kc-nav{opacity:0;transform:translateY(-8px);pointer-events:none}" +
  ".kc-pill{height:calc(var(--kc-s)*32px);padding:0 calc(var(--kc-s)*14px);border-radius:99em;border:0;background:var(--kc-pill);color:inherit;font:inherit;font-size:calc(var(--kc-s)*12px);font-weight:700;display:inline-flex;align-items:center;gap:.35em;cursor:pointer;text-decoration:none;box-shadow:inset 0 0 0 1px var(--kc-pillb);transition:background-color .3s ease,transform .3s ease}" +
  ".kc-pill:hover{transform:translateY(-1px)}" +
  ".kc-pill:focus-visible{outline:2px solid var(--kc-fg);outline-offset:2px}" +
  ".kc-pill sup{font-size:.62em;opacity:.6;margin-top:-.5em}" +
  ".kc-round{width:calc(var(--kc-s)*32px);height:calc(var(--kc-s)*32px);padding:0;justify-content:center}" +
  ".kc-round svg{width:calc(var(--kc-s)*15px);height:calc(var(--kc-s)*15px);display:block}" +
  ".kc-close{position:absolute;right:var(--kc-gut);top:calc(env(safe-area-inset-top,0px) + var(--kc-s)*22px);z-index:40;opacity:0;pointer-events:none;transform:scale(.85);transition:opacity .35s cubic-bezier(.22,1,.36,1) .08s,transform .35s cubic-bezier(.22,1,.36,1) .08s}" +
  ".kc-open-on .kc-close{opacity:1;pointer-events:auto;transform:none}" +
  "@media (min-width:781px){.kc-open-on .kc-close{opacity:0;pointer-events:none}}" +
  ".kc-foot{position:absolute;left:var(--kc-gut);right:var(--kc-gut);bottom:calc(env(safe-area-inset-bottom,0px) + 68px);z-index:20;display:flex;align-items:flex-end;justify-content:space-between;gap:12px;pointer-events:none;transition:opacity .35s cubic-bezier(.22,1,.36,1) .08s,transform .35s cubic-bezier(.22,1,.36,1) .08s}" +
  ".kc-open-on .kc-foot{opacity:0;transform:translateY(10px);transition:opacity .2s ease,transform .2s ease}" +
  ".kc-meta{display:flex;flex-direction:column;gap:calc(var(--kc-s)*6px);transition:opacity .2s ease,transform .2s ease;min-width:0}" +
  ".kc-meta.kc-swap{opacity:0;transform:translateY(8px);transition-duration:.16s}" +
  ".kc-meta.kc-in{transition:opacity .35s cubic-bezier(.22,1,.36,1),transform .35s cubic-bezier(.22,1,.36,1)}" +
  ".kc-count{font-size:calc(var(--kc-s)*10.5px);font-weight:700;letter-spacing:.04em;font-variant-numeric:tabular-nums}" +
  ".kc-count span{color:var(--kc-dim);font-weight:500}" +
  ".kc-title{display:flex;align-items:center;gap:calc(var(--kc-s)*14px);font-family:var(--font-syne),var(--font-sans-display),sans-serif;font-weight:800;font-size:clamp(36px,calc(var(--kc-s)*74px),78px);line-height:.95;letter-spacing:-.035em;margin:0;text-transform:uppercase}" +
  ".kc-title i{width:calc(var(--kc-s)*13px);height:calc(var(--kc-s)*13px);border-radius:50%;display:block;flex:none;align-self:center;margin-top:calc(var(--kc-s)*6px)}" +
  ".kc-hint{display:flex;align-items:center;gap:calc(var(--kc-s)*10px);font-size:calc(var(--kc-s)*10px);color:var(--kc-dim);margin-top:calc(var(--kc-s)*6px)}" +
  ".kc-hint:before{content:'';width:calc(var(--kc-s)*18px);height:1px;background:currentColor;display:block;flex:none}" +
  ".kc-hint-m{display:none}" +
  ".kc-controls{display:flex;flex-direction:column;align-items:flex-end;gap:10px;pointer-events:auto;flex:none}" +
  ".kc-step-row{display:flex;align-items:center;gap:6px}" +
  ".kc-ticks{display:flex;align-items:flex-end;gap:calc(var(--kc-s)*7px);height:calc(var(--kc-s)*24px);pointer-events:auto}" +
  "@media (max-width:768px){.kc-foot{bottom:calc(env(safe-area-inset-bottom,0px) + 28px);right:calc(var(--kc-gut) + 68px)}.kc-hint-d{display:none}.kc-hint-m{display:inline}.kc-controls{gap:8px}}" +
  ".kc-tick{width:2px;height:calc(var(--kc-s)*8px);background:var(--kc-dim);opacity:.55;border-radius:1px;padding:0;border:0;position:relative;cursor:pointer;transform-origin:50% 100%}" +
  ".kc-tick:before{content:'';position:absolute;left:-5px;right:-5px;top:-10px;bottom:-4px}" +
  ".kc-detail{position:absolute;z-index:25;display:flex;flex-direction:column;overflow:hidden;pointer-events:none;visibility:hidden;opacity:0;transform:translate3d(0,18px,0) scale(.985);transition:opacity .22s cubic-bezier(.22,1,.36,1),transform .28s cubic-bezier(.22,1,.36,1),visibility 0s linear .24s,background-color .34s ease,border-color .34s ease,box-shadow .34s ease;user-select:text;-webkit-user-select:text;will-change:transform,opacity;background:var(--pf-panel-bg);border:1px solid var(--pf-border-strong);border-radius:24px;backdrop-filter:blur(28px);-webkit-backdrop-filter:blur(28px);box-shadow:0 32px 80px -28px rgba(0,0,0,.65),inset 0 1px 0 rgba(255,255,255,.08);padding:clamp(18px,2.2vw,28px) clamp(18px,2.4vw,30px) 0}" +
  ".kc-detail:has([data-frameless='true']){background:transparent!important;border-color:transparent!important;box-shadow:none!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}" +
  ".kc-detail:has([data-frameless='true']) .kc-scroll{display:flex;flex-direction:column;overflow:hidden;padding:0}" +
  ".kc-detail:has([data-frameless='true']) .kc-scroll-inner{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;height:100%;padding-right:0}" +
  ".kc-detail:has([data-frameless='true']) .kc-pin-motion{flex:1;min-height:0;display:flex;flex-direction:column;height:100%}" +
  ".kc-detail:has([data-frameless='true']) .kc-scroll-prog{opacity:0;pointer-events:none;margin-bottom:4px}" +
  ".kc-root:has([data-dark-room='true']) .kc-aura{opacity:.08!important}" +
  ".kc-detail:has([data-dark-room='true']){background:#020306!important;border-color:rgba(255,255,255,.06)!important;box-shadow:0 36px 96px -24px rgba(0,0,0,.98)!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important}" +
  ".kc-light .kc-detail{box-shadow:0 28px 64px -28px rgba(13,13,16,.24),inset 0 1px 0 rgba(255,255,255,.9)}" +
  ".kc-d-on{pointer-events:auto;visibility:visible;opacity:1;transform:translate3d(0,0,0) scale(1);transition:opacity .38s cubic-bezier(.22,1,.36,1) .14s,transform .44s cubic-bezier(.22,1,.36,1) .14s,visibility 0s linear 0s}" +
  ".kc-dhead{display:flex;align-items:flex-end;justify-content:space-between;gap:14px;flex:none;padding-bottom:10px}" +
  ".kc-dkicker{font-family:var(--font-jetbrains),ui-monospace,SFMono-Regular,monospace;font-size:10.5px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:var(--sec-accent);margin-bottom:4px;display:flex;align-items:center;gap:8px;font-variant-numeric:tabular-nums}" +
  ".kc-h2{font-family:var(--font-syne),var(--font-sans-display),sans-serif;font-weight:800;font-size:clamp(26px,calc(var(--kc-s)*42px),46px);line-height:.98;margin:0;letter-spacing:-.035em;display:flex;align-items:center;gap:10px;min-width:0;text-transform:uppercase}" +
  ".kc-h2 i{width:.22em;height:.22em;border-radius:50%;display:block;flex:none;box-shadow:0 0 16px currentColor}" +
  ".kc-arrows{display:flex;gap:6px;flex:none;align-items:center}" +
  ".kc-tool-sep{width:1px;height:18px;background:var(--pf-border-strong);margin:0 2px;flex:none}" +
  ".kc-density-btn{height:30px;padding:0 10px;border-radius:99em;border:1px solid var(--pf-border);background:var(--pf-chip-bg);color:var(--pf-text-secondary);font:inherit;font-size:10.5px;font-weight:600;display:inline-flex;align-items:center;gap:5px;cursor:pointer;transition:border-color .2s ease,color .2s ease,background-color .2s ease;white-space:nowrap}" +
  ".kc-density-btn:hover{border-color:var(--sec-accent);color:var(--pf-text)}" +
  ".kc-density-btn.is-compact{background:var(--sec-soft);border-color:var(--sec-border);color:var(--sec-accent)}" +
  ".kc-dclose{display:inline-flex}" +
  "@media (max-width:780px){.kc-detail{border-radius:20px;padding:12px 12px 0}.kc-dhead{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-areas:'kicker arrows' 'title title';align-items:center;column-gap:8px;row-gap:6px;padding-bottom:8px}.kc-dhead>div:first-child{display:contents}.kc-dkicker{grid-area:kicker;margin-bottom:0;font-size:10px;letter-spacing:.14em;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.kc-arrows{grid-area:arrows;gap:4px}.kc-arrows .kc-pill.kc-round{width:28px;height:28px}.kc-arrows .kc-pill.kc-round svg{width:13px;height:13px}.kc-arrows .kc-tool-sep{height:14px;margin:0 1px}.kc-h2{grid-area:title;font-size:clamp(19px,5.8vw,28px);line-height:1;gap:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.kc-dclose{display:none}.kc-density-btn{height:28px;padding:0 7px}.kc-density-btn span{display:none}.kc-deck-scroll{scrollbar-width:none}.kc-deck-scroll::-webkit-scrollbar{display:none}}" +
  ".kc-aura{position:absolute;inset:0;pointer-events:none;z-index:0;overflow:hidden;opacity:0;transition:opacity .7s cubic-bezier(.22,1,.36,1)}" +
  ".kc-open-on .kc-aura{opacity:1}" +
  ".kc-aura-grid{position:absolute;inset:0;background-image:linear-gradient(to right,rgba(255,255,255,.04) 1px,transparent 1px),linear-gradient(to bottom,rgba(255,255,255,.04) 1px,transparent 1px);background-size:64px 64px;-webkit-mask-image:radial-gradient(ellipse 80% 75% at 50% 48%,#000 10%,transparent 92%);mask-image:radial-gradient(ellipse 80% 75% at 50% 48%,#000 10%,transparent 92%);opacity:.65}" +
  ".kc-light .kc-aura-grid{background-image:linear-gradient(to right,rgba(13,13,16,.055) 1px,transparent 1px),linear-gradient(to bottom,rgba(13,13,16,.055) 1px,transparent 1px);opacity:.7}" +
  ".kc-orb{position:absolute;border-radius:50%;filter:blur(95px);will-change:transform;transition:background .85s ease}" +
  ".kc-orb1{width:54vmax;height:54vmax;left:-14vmax;top:-16vmax;opacity:.34;animation:kcFloat1 18s ease-in-out infinite alternate}" +
  ".kc-orb2{width:46vmax;height:46vmax;right:-12vmax;bottom:-14vmax;opacity:.28;animation:kcFloat2 22s ease-in-out infinite alternate}" +
  ".kc-orb3{width:34vmax;height:34vmax;left:36%;top:22%;opacity:.18;animation:kcFloat3 16s ease-in-out infinite alternate}" +
  ".kc-light .kc-orb1{opacity:.24}.kc-light .kc-orb2{opacity:.20}.kc-light .kc-orb3{opacity:.14}" +
  ".kc-aura-sweep{position:absolute;left:50%;top:50%;width:120vmax;height:120vmax;margin:-60vmax 0 0 -60vmax;background:conic-gradient(from 0deg,transparent 0deg,rgba(255,255,255,.04) 40deg,transparent 90deg,transparent 180deg,rgba(255,255,255,.035) 220deg,transparent 270deg);animation:kcSpinSlow 42s linear infinite;pointer-events:none}" +
  ".kc-light .kc-aura-sweep{background:conic-gradient(from 0deg,transparent 0deg,rgba(255,255,255,.32) 45deg,transparent 95deg,transparent 180deg,rgba(255,255,255,.26) 225deg,transparent 275deg)}" +
  "@keyframes kcFloat1{0%{transform:translate3d(0,0,0) scale(1)}100%{transform:translate3d(9vw,7vh,0) scale(1.14)}}" +
  "@keyframes kcFloat2{0%{transform:translate3d(0,0,0) scale(1.06)}100%{transform:translate3d(-8vw,-6vh,0) scale(.94)}}" +
  "@keyframes kcFloat3{0%{transform:translate3d(-4vw,3vh,0) scale(.95)}100%{transform:translate3d(6vw,-5vh,0) scale(1.12)}}" +
  "@keyframes kcSpinSlow{to{transform:rotate(360deg)}}" +
  ".pf-marquee-track{animation:pfMarquee 28s linear infinite;will-change:transform}" +
  ".pf-marquee:hover .pf-marquee-track{animation-play-state:paused}" +
  "@keyframes pfMarquee{0%{transform:translate3d(0,0,0)}100%{transform:translate3d(-50%,0,0)}}" +
  ".kc-scroll-prog{position:relative;height:2px;width:100%;background:var(--pf-border);overflow:hidden;border-radius:99em;flex:none;margin-bottom:10px}" +
  ".kc-scroll-prog-fill{height:100%;width:100%;transform-origin:left center;background:linear-gradient(90deg,var(--sec-accent),#ffffffaa);box-shadow:0 0 12px var(--sec-accent);will-change:transform;transition:transform .08s linear}" +
  ".kc-rail-prog{height:2px;width:100%;background:var(--pf-border);border-radius:99em;overflow:hidden}" +
  ".kc-rail-prog-fill{height:100%;width:100%;transform-origin:left center;background:var(--sec-accent);box-shadow:0 0 10px var(--sec-accent);transition:transform .08s linear}" +
  ".kc-scroll-inner{width:100%;max-width:100%;padding-right:6px}" +
  ".kc-rail{position:absolute;z-index:26;pointer-events:none;opacity:0;transform:translate3d(0,14px,0);transition:opacity .32s cubic-bezier(.22,1,.36,1),transform .38s cubic-bezier(.22,1,.36,1);display:flex;flex-direction:column;gap:12px;background:var(--pf-panel-bg);border:1px solid var(--pf-border-strong);border-radius:20px;padding:14px;backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);box-shadow:0 24px 60px -24px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.07)}" +
  ".kc-light .kc-rail{box-shadow:0 20px 44px -24px rgba(13,13,16,.2),inset 0 1px 0 rgba(255,255,255,.85)}" +
  ".kc-open-on .kc-rail{opacity:1;pointer-events:auto;transform:translate3d(0,0,0);transition-delay:.22s}" +
  ".kc-rail-meta{display:flex;align-items:baseline;justify-content:space-between;gap:10px;padding:0 2px}" +
  ".kc-rail-tag{font-size:11px;color:var(--pf-muted);font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
  ".kc-rail-nav{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}" +
  ".kc-rail-btn{position:relative;height:36px;border-radius:10px;border:1px solid var(--pf-border);background:var(--pf-surface);color:var(--pf-text-secondary);font:inherit;font-size:11.5px;font-weight:600;display:flex;align-items:center;gap:6px;padding:0 9px;cursor:pointer;overflow:hidden;transition:border-color .2s ease,color .2s ease,background-color .2s ease;white-space:nowrap;text-align:left;letter-spacing:-.01em}" +
  ".kc-rail-btn:hover{border-color:var(--pf-border-strong);color:var(--pf-text);background:var(--pf-surface-hover)}" +
  ".kc-rail-btn.is-active{color:var(--pf-text);border-color:var(--sec-border)}" +
  ".kc-rail-dot{width:6px;height:6px;border-radius:50%;flex:none}" +
  ".kc-rail-bg{position:absolute;inset:0;background:var(--sec-soft);z-index:0}" +
  ".kc-rail-label{position:relative;z-index:1;overflow:hidden;text-overflow:ellipsis}" +
  ".kc-rail-idx{position:relative;z-index:1;margin-left:auto;font-family:var(--font-jetbrains),ui-monospace,monospace;font-size:9.5px;color:var(--pf-muted);font-variant-numeric:tabular-nums}" +
  ".kc-rail-mobile{display:none}" +
  "@media (max-width:780px){.kc-rail{display:none}.kc-rail-mobile{display:flex;gap:6px;overflow-x:auto;padding-bottom:6px;margin-bottom:6px;scrollbar-width:none;flex:none}.kc-rail-mobile::-webkit-scrollbar{display:none}.kc-rail-mpill{position:relative;flex:none;height:30px;padding:0 11px;border-radius:99em;border:1px solid var(--pf-border);background:var(--pf-surface);color:var(--pf-text-secondary);font:inherit;font-size:11px;font-weight:600;display:inline-flex;align-items:center;gap:6px;cursor:pointer;white-space:nowrap}.kc-rail-mpill.is-active{color:var(--pf-text);border-color:var(--sec-border);background:var(--sec-soft)}}" +
  ".kc-scroll{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y;scroll-behavior:smooth;padding:8px 14px calc(56px + env(safe-area-inset-bottom,0px)) 0;user-select:text;-webkit-user-select:text;will-change:scroll-position}" +
  "@media (min-width:781px){.kc-scroll-pinned{overflow:hidden;display:flex;flex-direction:column;padding:4px 0 18px 0}.kc-scroll-pinned .kc-scroll-inner,.kc-scroll-pinned .kc-pin-motion{flex:1;min-height:0;display:flex;flex-direction:column;height:100%;padding-right:0}}" +
  ".kc-deck-scroll::-webkit-scrollbar{width:6px}" +
  ".kc-deck-scroll::-webkit-scrollbar-track{background:transparent}" +
  ".kc-deck-scroll::-webkit-scrollbar-thumb{background:var(--kc-pillb);border-radius:9999px}" +
  ".kc-deck-scroll::-webkit-scrollbar-thumb:hover{background:var(--sec-accent)}" +
  ".kc-scroll::-webkit-scrollbar{width:6px}" +
  ".kc-scroll::-webkit-scrollbar-track{background:transparent}" +
  ".kc-scroll::-webkit-scrollbar-thumb{background:var(--kc-pillb);border-radius:9999px}" +
  ".kc-scroll::-webkit-scrollbar-thumb:hover{background:var(--sec-accent)}" +
  "@media (prefers-reduced-motion:reduce){.kc-root,.kc-detail,.kc-meta,.kc-nav,.kc-close,.kc-foot,.kc-chip,.kc-rail,.kc-aura,.kc-slide{transition:none!important}.kc-rays,.kc-orb,.kc-aura-sweep,.pf-marquee-track,.kc-slide-bar.is-live i{animation:none!important}}"

/* ------------------------------------------------------------------ component */

export type LightwellCaseOrbitProps = {
  /** Stage height. Give it a definite length: it never reads a parent's height. */
  height?: number | string
  /** "dark" or "light". The sun / moon button in the header flips it. */
  defaultTheme?: "dark" | "light"
  /** Name shown in the header. */
  name?: string
  /** Short subtitle shown beneath the name. */
  subtitle?: string
  /** Contact address used as fallback if no Contact section exists. */
  email?: string
  /** Portfolio sections rendered as orbit cards. Defaults to PORTFOLIO_SECTIONS. */
  sections?: OrbitSection[]
  className?: string
}

// #region maths
const wrap = (d: number, n: number) => ((((d + n / 2) % n) + n) % n) - n / 2
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)
/** Place on the spiral: 0 = the active card, 1..N-1 = upcoming (winding into the light),
 *  -1..0 = the card that just left (flying out past the viewer). */
const spiralD = (i: number, pos: number, n: number) => {
  const d = (((i - pos) % n) + n) % n
  return d > n - 1 ? d - n : d
}
const snapTo = (t: number, dir: number) => {
  const f = t - Math.floor(t)
  if (dir > 0) return f > 0.12 ? Math.ceil(t) : Math.floor(t)
  return f < 0.88 ? Math.floor(t) : Math.ceil(t)
}
const A0 = (222 * Math.PI) / 180
// the ring is a circle tilted in depth: its near side (lower left) is bigger and wider than its far side (upper right)
const A_NEAR = (140 * Math.PI) / 180
const TILT = 0.31
// With smaller sets (e.g. 5 sections), open the spiral span slightly so every card remains clear.
const span = (n: number) => Math.min(8.4, n <= 6 ? n + 0.6 : n - 0.6)
const ringAt = (d: number, n: number) => {
  const T = span(n)
  const a = A0 - (d * Math.PI * 2) / T
  const f = 1 / (1 - TILT * Math.cos(a - A_NEAR))
  // the active card lifts off the ring towards the viewer
  const l = clamp(1 - d, 0, 1)
  const L = l * l * (3 - 2 * l)
  // the last few wind back into the light, where the next ones come from
  const inward = clamp((d - (T - 2.6)) / 2.6, 0, 1)
  const r = f * (1 - 0.6 * inward) * (1 + 0.55 * L)
  const s = f * (1 - 0.55 * inward) * (1 + 1.25 * L)
  const tail = clamp((T + 0.4 - d) / 1.6, 0, 1)
  // far cards sit a little deeper in the dark; the active card is always at full strength
  const depth = 0.8 + 0.2 * clamp((f - 0.76) / 0.69, 0, 1)
  const o = (L + (1 - L) * 0.88 * depth) * tail * tail * (3 - 2 * tail)
  return { a, r, s, o, z: Math.round(40 + f * 8 + L * 20 - inward * 10) }
}
const S0 = ringAt(0, 14).s
/** Pose on the ring: 0 = the active card, 1..N-1 = the ones after it, -1..0 = the card that just left. */
const spiral = (d: number, n: number) => {
  if (d < 0) {
    // leaving: carries on past the viewer, up and out, growing as it fades
    const k = -d
    const p = ringAt(0, n)
    const a = p.a + k * 0.32
    const r = p.r * (1 + 0.55 * k)
    const fade = 1 - k / 0.85
    return { x: Math.cos(a) * r, y: Math.sin(a) * r, s: (p.s / S0) * (1 + 0.7 * k), o: fade <= 0 ? 0 : fade * fade * (3 - 2 * fade), z: 70 }
  }
  const p = ringAt(d, n)
  return { x: Math.cos(p.a) * p.r, y: Math.sin(p.a) * p.r, s: p.s / S0, o: p.o, z: p.z }
}
// #endregion

// SIDE widens the spiral horizontally on wide stages.
const SIDE = 1.08
// Each card is NS hinged slices laid on a cylinder segment: BEND radians of arc in the ring, nearly flat when open.
const NS = 6
const BEND_RING = 0.7
const BEND_OPEN = 0.1

const pad = (n: number) => (n < 10 ? "0" + n : "" + n)

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false
  const tag = target.tagName
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable
}

export default function LightwellCaseOrbit({
  height = "100svh",
  defaultTheme = "dark",
  name = "Sudip Seth",
  subtitle = "Full-Stack Developer & AI Enthusiast",
  email = "sudipseth416@gmail.com",
  sections = PORTFOLIO_SECTIONS,
  className = "",
}: LightwellCaseOrbitProps) {
  const N = sections.length
  const rootRef = useRef(null as HTMLDivElement | null)
  const cardRefs = useRef([] as (HTMLDivElement | null)[])
  const lightRef = useRef(null as HTMLDivElement | null)
  const tickRefs = useRef([] as (HTMLButtonElement | null)[])
  const raysRef = useRef(null as HTMLDivElement | null)
  const detailRef = useRef(null as HTMLDivElement | null)
  const railRef = useRef(null as HTMLDivElement | null)
  const scrollRef = useRef(null as HTMLDivElement | null)
  const closeBtnRef = useRef(null as HTMLButtonElement | null)
  const sliceRefs = useRef([] as (HTMLDivElement | null)[][])
  const shadeRefs = useRef([] as (HTMLDivElement | null)[])
  const hitRefs = useRef([] as (HTMLButtonElement | null)[])

  const st = useRef({
    pos: 0, target: 0, open: -1, openAmt: [] as number[], w: 1200, h: 700, snap: 0, drag: 0, dragging: false,
    reduced: false, visible: true, active: 0, dim: 0, lastOp: [] as string[], lastOv: [] as number[], lastBend: [] as string[],
  })

  const [theme, setTheme] = useState(defaultTheme)
  const [density, setDensity] = useState<"comfortable" | "compact">("comfortable")
  const [scrollPct, setScrollPct] = useState(0)
  const [active, setActive] = useState(0)
  const [shown, setShown] = useState(0)
  const [metaPhase, setMetaPhase] = useState("")
  const [open, setOpen] = useState(-1)
  const [dIdx, setDIdx] = useState(0)
  const [direction, setDirection] = useState(1)
  const [dOn, setDOn] = useState(false)
  const [slideTick, setSlideTick] = useState(0)

  // Synchronized 7-second slideshow tick for any card with multiple banner images.
  const hasSlideshow = sections.some((sec) => sec.images && sec.images.length > 1)
  const slideIntervalMs = sections.find((sec) => sec.images && sec.images.length > 1)?.imageInterval ?? 7000
  useEffect(() => {
    if (!hasSlideshow) return
    const id = window.setInterval(() => {
      setSlideTick((n) => n + 1)
    }, slideIntervalMs)
    return () => window.clearInterval(id)
  }, [hasSlideshow, slideIntervalMs])

  const goTo = (i: number) => {
    const s = st.current
    const base = Math.round(s.pos)
    s.target = base + wrap(i - base, N)
  }
  const openSection = (i: number, explicitDir?: number) => {
    const s = st.current
    if (explicitDir !== undefined) {
      setDirection(explicitDir)
    } else if (s.open >= 0 && i !== s.open) {
      setDirection(wrap(i - s.open, N) >= 0 ? 1 : -1)
    } else {
      setDirection(1)
    }
    s.open = i
    goTo(i)
    setOpen(i)
  }
  const closeSection = () => {
    const prev = st.current.open
    st.current.open = -1
    setOpen(-1)
    if (prev >= 0) hitRefs.current[prev]?.focus({ preventScroll: true })
  }
  const step = (dir: number) => {
    const s = st.current
    if (s.open >= 0) openSection((s.open + dir + N) % N, dir)
    else s.target = Math.round(s.target) + dir
  }

  const contactIndex = sections.findIndex((sec) => sec.title.toLowerCase() === "contact")

  // Allow other site navigation (e.g. CommandPalette) to open a section card by title.
  useEffect(() => {
    const onOpenSection = (e: Event) => {
      const requested = (e as CustomEvent<string>).detail?.toLowerCase()
      if (!requested) return
      const idx = sections.findIndex((sec) => sec.title.toLowerCase() === requested)
      if (idx < 0) return
      rootRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
      const s = st.current
      s.open = idx
      const base = Math.round(s.pos)
      s.target = base + wrap(idx - base, N)
      setOpen(idx)
    }
    window.addEventListener("orbit:open-section", onOpenSection)
    return () => window.removeEventListener("orbit:open-section", onOpenSection)
  }, [sections, N])

  // title swap: blur out, change, blur in
  useEffect(() => {
    if (active === shown) return
    const start = setTimeout(() => setMetaPhase("kc-swap"), 0)
    const a = setTimeout(() => {
      setShown(active)
      setMetaPhase("kc-in kc-swap")
      requestAnimationFrame(() => requestAnimationFrame(() => setMetaPhase("kc-in")))
    }, st.current.reduced ? 0 : 190)
    return () => {
      clearTimeout(start)
      clearTimeout(a)
    }
  }, [active, shown])

  // detail swap & scroll reset (instant handoff into Framer Motion AnimatePresence)
  useEffect(() => {
    if (open < 0) {
      const t = setTimeout(() => setDOn(false), 0)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => {
      setDIdx(open)
      setDOn(true)
      setScrollPct(0)
      if (scrollRef.current) scrollRef.current.scrollTop = 0
    }, 0)
    return () => clearTimeout(t)
  }, [open])

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const s = st.current
    s.openAmt = sections.map(() => 0)
    s.lastOp = sections.map(() => "")
    s.lastOv = sections.map(() => 0)
    s.lastBend = sections.map(() => "")
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    s.reduced = mq.matches
    const onMq = () => { s.reduced = mq.matches }
    mq.addEventListener("change", onMq)

    const lay = { cw: 560, ch: 360, openCh: 360, openScale: 1, gut: 40, narrow: false, sc: 0.5, reach: 300, cx: 0, cy: 0, top: 80, leftX: 40, openTop: 80 }
    const measure = (w: number, h: number) => {
      s.w = w; s.h = h
      // stacked phone layout for portrait / narrow screens; centered balanced studio split for desktop & ultrawide
      const narrow = w < 780 || (w < 920 && h > w)
      const gut = clamp(w * 0.032, 16, 48)
      const sv = clamp(Math.min(w / 1440, h / 820), narrow ? 0.62 : 0.62, 1.3)
      const top = Math.round((22 + 44) * sv + (narrow ? 10 : 18))
      const bottomPad = narrow ? 14 : 26
      const room = h - top - bottomPad

      // Keep the entire open two-pane workspace wide, bold, and commanding across laptop & ultrawide screens
      const workspaceW = narrow ? w - gut * 2 : Math.min(w - gut * 2, 1620)
      const leftX = narrow ? gut : Math.round((w - workspaceW) / 2)
      const gap = narrow ? 0 : clamp(workspaceW * 0.02, 22, 34)

      // Sleek left card + dock column so the right editorial stage owns ~78% of the screen
      let cw = narrow ? workspaceW : clamp(workspaceW * 0.21, 255, 325)
      let ch = cw * 0.64
      if (narrow) {
        const maxMobileCh = Math.max(132, h * 0.22)
        if (ch > maxMobileCh) {
          ch = maxMobileCh
          cw = Math.min(workspaceW, ch / 0.64)
        }
      } else if (ch > room - 210) {
        ch = Math.max(176, room - 210)
        cw = ch / 0.64
      }
      const openCh = narrow ? clamp(h * 0.13, 92, 118) : ch
      const openScale = narrow ? openCh / ch : 1
      const openTop = narrow ? top : top + Math.max(0, Math.round((room - (ch + 18 + 180)) * 0.28))

      Object.assign(lay, { cw, ch, openCh, openScale, gut, narrow, top, leftX, openTop })
      const ex = narrow ? 0 : Math.max(0, sv / Math.min(w / 1440, h / 820) - 1)
      const activeW = narrow ? Math.min(w * 0.52, cw * 0.85) : Math.min(w * 0.27, h * 0.45) / (1 + ex)
      lay.sc = activeW / cw
      const d0 = narrow ? Math.min(w * 0.23, h * 0.18) : Math.min(w * 0.145, h * 0.225) / (1 + ex * 0.6)
      lay.reach = d0
      lay.cx = w * (narrow ? 0.55 : 0.55 + 0.22 * ex)
      lay.cy = h * (narrow ? 0.44 : 0.46)
      root.style.setProperty("--kc-cw", cw.toFixed(1) + "px")
      root.style.setProperty("--kc-ch", ch.toFixed(1) + "px")
      root.style.setProperty("--kc-s", sv.toFixed(3))
      root.style.setProperty("--kc-gut", gut.toFixed(1) + "px")
      root.style.setProperty("--kc-lw", (Math.min(w, h * 1.5) * (narrow ? 0.9 : 0.62)).toFixed(0) + "px")
      const det = detailRef.current
      if (det) {
        if (narrow) {
          det.style.left = gut + "px"
          det.style.right = gut + "px"
          det.style.top = Math.round(top + openCh + 10) + "px"
          det.style.bottom = bottomPad + "px"
          det.style.width = "auto"
        } else {
          const detLeft = Math.round(leftX + cw + gap)
          const detWidth = Math.round(leftX + workspaceW - detLeft)
          det.style.left = detLeft + "px"
          det.style.right = "auto"
          det.style.width = detWidth + "px"
          det.style.top = top + "px"
          det.style.bottom = bottomPad + "px"
        }
      }
      const rail = railRef.current
      if (rail && !narrow) {
        rail.style.left = leftX + "px"
        rail.style.width = cw.toFixed(1) + "px"
        rail.style.top = Math.round(openTop + ch + 18) + "px"
      }
    }
    const ro = new ResizeObserver((entries) => {
      const r = entries[0].contentRect
      if (r.width > 0 && r.height > 0) measure(r.width, r.height)
    })
    ro.observe(root)

    // focus moving inside the clipped stage must never scroll it
    const onScroll = () => { if (root.scrollTop || root.scrollLeft) { root.scrollTop = 0; root.scrollLeft = 0 } }
    root.addEventListener("scroll", onScroll)

    const io = new IntersectionObserver((e) => { s.visible = e[0].isIntersecting })
    io.observe(root)

    let raf = 0
    let last = performance.now()
    const t0 = last

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      if (!s.visible) { last = now; return }
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const intro = s.reduced ? 1 : clamp((now - t0) / 1000 / (1.6 + N * 0.07), 0, 1)
      const followRate = s.dragging ? 12 : 6.2
      s.pos += (s.target - s.pos) * (s.reduced ? 1 : 1 - Math.exp(-dt * followRate))
      if (Math.abs(s.target - s.pos) < 0.0005) s.pos = s.target
      const act = ((Math.round(s.pos) % N) + N) % N
      if (act !== s.active) { s.active = act; setActive(act) }
      // the ring dims fast when a section opens (~0.25 s) and comes back as it closes
      const dimGoal = s.open >= 0 ? 1 : 0
      s.dim = dimGoal > s.dim ? Math.min(1, s.dim + (s.reduced ? 1 : dt / 0.25)) : Math.max(0, s.dim - (s.reduced ? 1 : dt / 0.6))
      const dimG = s.dim * s.dim * (3 - 2 * s.dim)
      const openG = dimG
      const { cw, ch, w, h } = { cw: lay.cw, ch: lay.ch, w: s.w, h: s.h }
      let busy = false
      for (let i = 0; i < N; i++) if (i !== s.open && s.openAmt[i] > 0.3) busy = true
      for (let i = 0; i < N; i++) {
        const el = cardRefs.current[i]
        if (!el) continue
        const goal = s.open === i ? 1 : 0
        const stepO = s.reduced ? 1 : dt / 0.75
        const switching = s.open >= 0 && s.open !== i
        if (goal > s.openAmt[i]) { if (!busy || s.openAmt[i] > 0) s.openAmt[i] = Math.min(goal, s.openAmt[i] + stepO) }
        else s.openAmt[i] = Math.max(goal, s.openAmt[i] - stepO * (switching ? 2.6 : 1.15))
        const o = ease(clamp((s.openAmt[i] - (goal ? 0.18 : 0)) / (goal ? 0.82 : 0.9), 0, 1))

        const local = s.reduced ? 1 : easeOut(clamp(((now - t0) / 1000 - i * 0.07) / 1.1, 0, 1))
        const p = spiral(spiralD(i, s.pos, N), N)
        const sx = p.x * lay.reach * (lay.narrow ? 0.92 : SIDE)
        const sy = p.y * lay.reach
        let x = lay.cx - w / 2 + sx * local
        let y = lay.cy - h / 2 + sy * local
        const len = Math.hypot(sx, sy) || 1
        const nx = sx / len
        const ny = sy / len
        let rY = -nx * 34
        let rX = ny * 22
        let rZ = -nx * ny * 18 - 5
        let scale = lay.sc * p.s * (0.2 + 0.8 * local)
        let opacity = p.o * local
        let z = p.z

        // open pose: the ring dims first, then the card flattens and flies to its frame
        const ox = lay.narrow ? 0 : -w / 2 + lay.leftX + cw / 2
        const oy = lay.narrow ? -h / 2 + lay.top + lay.openCh / 2 : -h / 2 + lay.openTop + ch / 2
        x += (ox - x) * o; y += (oy - y) * o
        rY *= 1 - o; rX *= 1 - o; rZ *= 1 - o
        scale += (lay.openScale - scale) * o
        if (s.open !== i || s.openAmt[i] === 0) opacity *= 1 - (lay.narrow ? 0.98 : 0.95) * dimG
        if (o > 0.001 || (s.open === i && s.openAmt[i] > 0)) {
          const solid = s.open >= 0 && s.open !== i ? s.openAmt[i] * s.openAmt[i] : Math.min(1, s.openAmt[i] * 2.2)
          opacity = opacity + (1 - opacity) * solid
          z = 70
        }
        el.style.transform = "translate3d(" + x.toFixed(2) + "px," + y.toFixed(2) + "px,0) rotateY(" + rY.toFixed(2) + "deg) rotateX(" + rX.toFixed(2) + "deg) rotateZ(" + rZ.toFixed(2) + "deg) scale(" + scale.toFixed(4) + ")"
        el.style.zIndex = "" + z
        el.style.visibility = opacity < 0.005 ? "hidden" : "visible"
        const ov = Math.min(12, Math.ceil(1.5 / Math.max(0.05, scale)))
        if (ov !== s.lastOv[i]) { s.lastOv[i] = ov; el.style.setProperty("--kc-ov", ov + "px") }
        const op = opacity.toFixed(3)
        if (op !== s.lastOp[i]) {
          s.lastOp[i] = op
          const a = Math.min(1, opacity * 10)
          el.style.setProperty("--kc-o", a.toFixed(3))
          el.style.setProperty("--kc-v", (a > 0 ? 1 - opacity / a : 0).toFixed(3))
          const sh = shadeRefs.current[i]
          if (sh) sh.style.opacity = (opacity * opacity * 0.9).toFixed(3)
        }
        const hit = hitRefs.current[i]
        if (hit) {
          const blocked = opacity < 0.25 || (s.open >= 0 && s.open !== i)
          hit.style.pointerEvents = blocked ? "none" : "auto"
          hit.tabIndex = blocked ? -1 : 0
        }
        const bend = BEND_RING + (BEND_OPEN - BEND_RING) * o
        const key = bend.toFixed(3) + "|" + cw.toFixed(1)
        if (key !== s.lastBend[i]) {
          s.lastBend[i] = key
          const R = cw / bend
          const sl = sliceRefs.current[i] || []
          for (let k = 0; k < NS; k++) {
            const e = sl[k]
            if (!e) continue
            const f = (k + 0.5) / NS - 0.5
            const phi = f * bend
            const dx = R * Math.sin(phi) - f * cw
            const dz = R * Math.cos(phi) - R
            e.style.transform = "translate3d(" + dx.toFixed(2) + "px,0," + dz.toFixed(2) + "px) rotateY(" + ((phi * 180) / Math.PI).toFixed(3) + "deg)"
          }
        }
      }
      const lt = lightRef.current
      if (lt) {
        lt.style.transform = "translate3d(" + lay.cx.toFixed(1) + "px," + lay.cy.toFixed(1) + "px,0)"
        lt.style.opacity = ((1 - openG * 0.92) * clamp(intro * 3, 0, 1)).toFixed(3)
      }
      if (raysRef.current) raysRef.current.style.transform = "translate3d(0,0,0) rotate(" + (s.pos * 11 + (now - t0) * 0.002).toFixed(2) + "deg)"
      for (let i = 0; i < N; i++) {
        const t = tickRefs.current[i]
        if (!t) continue
        const d = Math.abs(wrap(i - s.pos, N))
        const k = Math.max(0, 1 - d)
        t.style.transform = "scaleY(" + (1 + 1.4 * k).toFixed(3) + ")"
        t.style.opacity = (0.45 + 0.55 * k).toFixed(3)
      }
    }
    raf = requestAnimationFrame(frame)

    let leavingUntil = 0
    let lastCardIdx = 0
    let edgeReachedAt = 0

    const scheduleSnap = (dir: number, minTarget?: number, delay = 180) => {
      window.clearTimeout(s.snap)
      s.snap = window.setTimeout(() => {
        const next = snapTo(s.target, dir)
        s.target = minTarget !== undefined ? Math.max(minTarget, next) : next
      }, delay)
    }

    const onWheel = (e: WheelEvent) => {
      if (s.open >= 0) return
      if ((e.target as HTMLElement | null)?.closest(".kc-detail")) return
      const now = e.timeStamp
      const k = e.deltaMode === 1 ? 16 : 1
      const rawX = e.deltaX * k
      const rawY = e.deltaY * k
      const isHoriz = Math.abs(rawX) > Math.abs(rawY)
      const dy = clamp((isHoriz ? rawX : rawY), -140, 140)
      if (dy === 0) return

      const rect = root.getBoundingClientRect()

      // Horizontal wheel / trackpad swipe browses the orbit while visible.
      if (isHoriz) {
        if (rect.bottom < 80 || rect.top > window.innerHeight - 80) return
        e.preventDefault()
        e.stopPropagation()
        s.target += dy * 0.0032
        scheduleSnap(dy > 0 ? 1 : -1)
        return
      }

      // If already scrolling back up to the landing page, don't spin cards at the same time.
      if (now < leavingUntil) return

      // Only capture vertical wheel when the orbit fills the viewport cleanly (no sliver).
      const parked = Math.abs(rect.top) <= 20
      if (!parked) return

      const curIdx = ((Math.round(s.pos) % N) + N) % N
      if (curIdx !== lastCardIdx) {
        lastCardIdx = curIdx
        edgeReachedAt = now
      }

      // Downward scrolling always cycles continuously through all cards and repeats.
      if (dy > 0) {
        if (Math.abs(rect.top) > 1) {
          window.scrollTo({ top: Math.round(window.scrollY + rect.top), behavior: "instant" })
        }
        e.preventDefault()
        e.stopPropagation()
        s.target += dy * 0.0029
        scheduleSnap(1)
        return
      }

      // Upward scrolling moves back toward the starting card (index 0) and locks there;
      // scrolling up again from the starting card returns cleanly to the landing page.
      const cycleFloor = curIdx === 0 ? Math.round(s.pos) : Math.floor(s.pos / N) * N
      const settledAtStart = curIdx === 0 && Math.abs(s.target - cycleFloor) < 0.08 && Math.abs(s.pos - cycleFloor) < 0.18
      const edgeReady = now - edgeReachedAt > 250

      if (settledAtStart && edgeReady) {
        s.target = cycleFloor
        leavingUntil = now + 600
        return
      }

      if (Math.abs(rect.top) > 1) {
        window.scrollTo({ top: Math.round(window.scrollY + rect.top), behavior: "instant" })
      }
      e.preventDefault()
      e.stopPropagation()
      s.target = Math.max(cycleFloor, s.target + dy * 0.0029)
      scheduleSnap(-1, cycleFloor)
    }
    root.addEventListener("wheel", onWheel, { passive: false })

    // Mouse pointer drag (desktop)
    let dragX = 0
    let dragY = 0
    let dragTime = 0
    let velX = 0
    let dragging = false
    let moved = 0
    let axisLock: "x" | "y" | null = null
    const startDrag = (x: number, y: number, ts: number) => {
      dragging = true
      s.dragging = true
      dragX = x
      dragY = y
      dragTime = ts
      velX = 0
      moved = 0
      axisLock = null
      window.clearTimeout(s.snap)
    }
    const moveDrag = (x: number, y: number, ts: number, onHorizontal?: () => void) => {
      if (!dragging) return
      const dx = x - dragX
      const dy = y - dragY
      const dtMs = Math.max(8, ts - dragTime)
      dragX = x
      dragY = y
      dragTime = ts
      moved += Math.hypot(dx, dy)
      if (!axisLock && moved > 10) {
        axisLock = Math.abs(dx) * 1.15 >= Math.abs(dy) ? "x" : "y"
      }
      if (axisLock === "x") {
        onHorizontal?.()
        if (dx !== 0) {
          const gain = lay.narrow ? 0.0072 : 0.0052
          s.target -= dx * gain
          velX = velX * 0.5 + (dx / dtMs) * 0.5
        }
      }
      s.drag = axisLock === "x" ? moved : 0
    }
    const finishDrag = () => {
      if (!dragging) return
      dragging = false
      s.dragging = false
      if (axisLock === "x") {
        const fling = clamp(-velX * 0.45, -1.2, 1.2)
        if (Math.abs(fling) > 0.14) {
          s.target = Math.round(s.target + fling)
        } else {
          const dir = velX < 0 ? 1 : -1
          s.target = snapTo(s.target, dir)
        }
      }
      axisLock = null
      window.setTimeout(() => { s.drag = 0 }, 0)
    }

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") return
      if (s.open >= 0) return
      if ((e.target as HTMLElement).closest(".kc-top,.kc-ticks,.kc-controls,.kc-detail,.kc-close,.kc-rail")) return
      startDrag(e.clientX, e.clientY, e.timeStamp)
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return
      moveDrag(e.clientX, e.clientY, e.timeStamp)
    }

    // Dedicated touch listeners (mobile) so horizontal swipes browse cards reliably
    // without browser scroll cancellation, while vertical swipes still scroll the page smoothly.
    const onTouchStart = (e: TouchEvent) => {
      if (s.open >= 0 || e.touches.length !== 1) return
      if ((e.target as HTMLElement).closest(".kc-top,.kc-ticks,.kc-controls,.kc-detail,.kc-close,.kc-rail")) return
      const t = e.touches[0]
      startDrag(t.clientX, t.clientY, e.timeStamp)
    }
    const onTouchMove = (e: TouchEvent) => {
      if (!dragging || e.touches.length !== 1) return
      const t = e.touches[0]
      moveDrag(t.clientX, t.clientY, e.timeStamp, () => {
        if (e.cancelable) e.preventDefault()
      })
    }

    root.addEventListener("pointerdown", onDown)
    window.addEventListener("pointermove", onMove, { passive: true })
    window.addEventListener("pointerup", finishDrag)
    window.addEventListener("pointercancel", finishDrag)
    root.addEventListener("touchstart", onTouchStart, { passive: true })
    root.addEventListener("touchmove", onTouchMove, { passive: false })
    root.addEventListener("touchend", finishDrag)
    root.addEventListener("touchcancel", finishDrag)

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && s.open >= 0) {
        const prev = s.open
        s.open = -1
        setOpen(-1)
        hitRefs.current[prev]?.focus({ preventScroll: true })
        return
      }
      if (isEditableTarget(e.target)) return
      if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); step(1) }
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); step(-1) }
    }
    root.addEventListener("keydown", onKey)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      mq.removeEventListener("change", onMq)
      window.clearTimeout(s.snap)
      root.removeEventListener("wheel", onWheel)
      root.removeEventListener("pointerdown", onDown)
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerup", finishDrag)
      window.removeEventListener("pointercancel", finishDrag)
      root.removeEventListener("touchstart", onTouchStart)
      root.removeEventListener("touchmove", onTouchMove)
      root.removeEventListener("touchend", finishDrag)
      root.removeEventListener("touchcancel", finishDrag)
      root.removeEventListener("keydown", onKey)
      root.removeEventListener("scroll", onScroll)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [N])

  const cur = sections[shown] || sections[0]
  const det = sections[dIdx] || sections[0]
  const accentHex =
    theme === "dark"
      ? det.accentDark || det.frame
      : det.accentLight || det.frame
  const hexToRgba = (hex: string, alpha: number) => {
    const clean = hex.replace("#", "")
    if (clean.length !== 6) return `rgba(56, 189, 248, ${alpha})`
    const r = parseInt(clean.slice(0, 2), 16)
    const g = parseInt(clean.slice(2, 4), 16)
    const b = parseInt(clean.slice(4, 6), 16)
    return `rgba(${r}, ${g}, ${b}, ${alpha})`
  }
  const sectionVars = {
    height,
    "--sec-accent": accentHex,
    "--sec-soft": hexToRgba(det.frame, theme === "dark" ? 0.16 : 0.13),
    "--sec-border": hexToRgba(det.frame, theme === "dark" ? 0.36 : 0.28),
  } as React.CSSProperties

  const chipMove = (e: { nativeEvent: PointerEvent; currentTarget: HTMLElement }) => {
    const chip = e.currentTarget.querySelector(".kc-chip") as HTMLElement | null
    if (chip) { chip.style.left = e.nativeEvent.offsetX + "px"; chip.style.top = e.nativeEvent.offsetY + "px" }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={rootRef}
        className={"kc-root " + (theme === "dark" ? "kc-dark" : "kc-light") + (open >= 0 ? " kc-open-on" : "") + (className ? " " + className : "")}
        data-density={density}
        style={sectionVars}
        tabIndex={0}
        role="region"
        aria-roledescription="carousel"
        aria-label="Portfolio sections"
      >
        <style>{CSS}</style>

        {/* Layered animated ambient atmosphere behind the opened section workspace */}
        <div className="kc-aura" aria-hidden="true">
          <div className="kc-orb kc-orb1" style={{ background: `radial-gradient(circle, ${hexToRgba(det.frame, 0.9)} 0%, transparent 68%)` }} />
          <div className="kc-orb kc-orb2" style={{ background: `radial-gradient(circle, ${hexToRgba(det.to, 0.85)} 0%, transparent 70%)` }} />
          <div className="kc-orb kc-orb3" style={{ background: `radial-gradient(circle, ${hexToRgba(det.from, 0.78)} 0%, transparent 70%)` }} />
          <div className="kc-aura-sweep" />
          <div className="kc-aura-grid" />
        </div>

      <div className="kc-stage">
        <div className="kc-light-wrap" ref={lightRef} aria-hidden="true">
          <div className="kc-bloom" />
          <div ref={raysRef} className="kc-rays-wrap">
            <div className="kc-rays" />
            <div className="kc-rays kc-rays2" />
          </div>
          <div className="kc-core" />
        </div>

        {sections.map((c, i) => (
          <div key={c.title} className="kc-card" ref={(el) => { cardRefs.current[i] = el }}>
            <div className="kc-shade" ref={(el) => { shadeRefs.current[i] = el }} style={{ transform: "translateZ(-60px)" }} />
            {Array.from({ length: NS }, (_, k) => (
              <div
                key={k}
                className="kc-slice"
                aria-hidden="true"
                ref={(el) => { (sliceRefs.current[i] = sliceRefs.current[i] || [])[k] = el }}
                style={{ left: "calc(var(--kc-cw) * " + k + " / " + NS + " - var(--kc-ov, 1px))", width: "calc(var(--kc-cw) / " + NS + " + var(--kc-ov, 1px) * 2)" }}
              >
                <div className={"kc-face" + (c.side ? "" : " kc-band")} style={{ left: "calc(var(--kc-cw) * -" + k + " / " + NS + " + var(--kc-ov, 1px))", background: c.frame, color: c.ink }}>
                  <div className="kc-art" style={c.side ? { left: "27%", right: "3.2%", top: "4.8%", bottom: "4.8%" } : { left: "3.2%", right: "3.2%", top: "21.5%", bottom: "4.8%" }}>
                    {c.images && c.images.length > 0 ? (
                      <>
                        {c.images.map((src, sIdx) => {
                          const curSlide = slideTick % c.images!.length
                          const isCurrent = sIdx === curSlide
                          return (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              key={src}
                              className={"kc-img kc-slide" + (isCurrent ? " is-on" : "")}
                              src={src}
                              alt=""
                              draggable={false}
                              style={{
                                maxWidth: "none",
                                objectPosition: c.imageFocuses?.[sIdx] || c.focus || "50% 30%",
                              }}
                            />
                          )
                        })}
                        <span className="kc-art-scrim" aria-hidden="true" />
                        {c.images.length > 1 && (
                          <div className="kc-slide-bars" aria-hidden="true">
                            {c.images.map((src, sIdx) => {
                              const curSlide = slideTick % c.images!.length
                              const isDone = sIdx < curSlide
                              const isLive = sIdx === curSlide
                              const dur = (c.imageInterval ?? 7000) + "ms"
                              return (
                                <span
                                  key={src + "-" + (isLive ? slideTick : "idle")}
                                  className={"kc-slide-bar" + (isDone ? " is-done" : isLive ? " is-live" : "")}
                                >
                                  <i style={isLive ? { animationDuration: dur } : undefined} />
                                </span>
                              )
                            })}
                          </div>
                        )}
                      </>
                    ) : c.image ? (
                      <>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img className="kc-img" src={c.image} alt="" draggable={false} style={{ maxWidth: "none", objectPosition: c.focus || "50% 50%" }} />
                        <span className="kc-art-scrim" aria-hidden="true" />
                      </>
                    ) : (
                      <Art c={c} uid={i + "-" + k} />
                    )}
                  </div>
                  <div className={"kc-head " + (c.side ? "kc-head-side" : "kc-head-over")}>{c.head}</div>
                  <div className="kc-badge"><i />{c.title}</div>
                  <span className="kc-sheen" />
                  <span className="kc-veil" />
                </div>
              </div>
            ))}
            <button
              type="button"
              className="kc-hit"
              ref={(el) => { hitRefs.current[i] = el }}
              aria-label={c.title + ": open section"}
              onPointerMove={chipMove}
              onClick={() => { if (st.current.drag < 8) openSection(i) }}
            >
              <span className="kc-chip"><i style={{ background: c.frame }} />{c.title}<b>Open</b></span>
            </button>
          </div>
        ))}
      </div>

      <div className="kc-top">
        <a className="kc-brand" href="#home">
          <b>{name}</b>
          <span>{subtitle}</span>
        </a>
        <div className="kc-nav" inert={open >= 0 ? true : undefined}>
          <button type="button" className="kc-pill kc-round" aria-label={theme === "dark" ? "Switch to light" : "Switch to dark"} onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" /></svg>
            )}
          </button>
          <button type="button" className="kc-pill" onClick={() => openSection(active)}>Index<sup>{N}</sup></button>
          {contactIndex >= 0 ? (
            <button type="button" className="kc-pill" onClick={() => openSection(contactIndex)}>Contact</button>
          ) : (
            <a className="kc-pill" href={"mailto:" + email}>Contact</a>
          )}
        </div>
      </div>

      <button
        ref={closeBtnRef}
        type="button"
        className="kc-pill kc-round kc-close"
        aria-label="Close section"
        tabIndex={open < 0 ? -1 : 0}
        onClick={closeSection}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
      </button>

      <div className="kc-foot" inert={open >= 0 ? true : undefined}>
        <div className={"kc-meta " + metaPhase}>
          <div className="kc-count">{pad(shown + 1)} <span>/ {pad(N)}</span></div>
          <h2 className="kc-title"><i style={{ background: cur.frame }} />{cur.title}</h2>
          <div className="kc-hint">
            <span className="kc-hint-d">Scroll or drag to browse · click a card to open</span>
            <span className="kc-hint-m">Swipe or tap arrows · tap a card</span>
          </div>
        </div>
        <div className="kc-controls">
          <div className="kc-step-row">
            <button
              type="button"
              className="kc-pill kc-round"
              aria-label="Previous section"
              tabIndex={open >= 0 ? -1 : 0}
              onClick={() => step(-1)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
            <button
              type="button"
              className="kc-pill kc-round"
              aria-label="Next section"
              tabIndex={open >= 0 ? -1 : 0}
              onClick={() => step(1)}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
          <div className="kc-ticks" role="group" aria-label="Sections">
            {sections.map((c, i) => (
              <button
                key={c.title}
                type="button"
                className="kc-tick"
                aria-label={"Go to " + c.title}
                tabIndex={open >= 0 ? -1 : 0}
                ref={(el) => { tickRefs.current[i] = el }}
                style={i === active ? { background: c.frame, opacity: 1 } : undefined}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Desktop quick-jump rail beneath the open card */}
      <div
        ref={railRef}
        className="kc-rail"
        aria-hidden={open < 0}
        inert={open < 0 ? true : undefined}
      >
        <div className="kc-rail-meta">
          <span className="kc-dkicker" style={{ marginBottom: 0 }}>
            {pad(dIdx + 1)} / {pad(N)}
          </span>
          <span className="kc-rail-tag">{Math.round(scrollPct * 100)}% read</span>
        </div>
        <div className="kc-rail-prog" aria-hidden="true">
          <div className="kc-rail-prog-fill" style={{ transform: `scaleX(${scrollPct})` }} />
        </div>
        <div className="kc-rail-nav" role="tablist" aria-label="Jump to portfolio section">
          {sections.map((sec, idx) => {
            const isActive = dIdx === idx
            return (
              <button
                key={sec.title}
                type="button"
                role="tab"
                title={sec.title}
                aria-selected={isActive}
                onClick={() => openSection(idx)}
                className={"kc-rail-btn" + (isActive ? " is-active" : "")}
              >
                {isActive && (
                  <motion.span
                    layoutId="kc-rail-active"
                    transition={SPRING_SNAPPY}
                    className="kc-rail-bg"
                  />
                )}
                <span className="kc-rail-dot" style={{ background: sec.frame }} />
                <span className="kc-rail-label">{sec.title}</span>
                <span className="kc-rail-idx">{pad(idx + 1)}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div
        className={"kc-detail" + (dOn ? " kc-d-on" : "")}
        ref={detailRef}
        aria-live="polite"
        aria-hidden={open < 0}
        inert={open < 0 ? true : undefined}
      >
        {/* Mobile quick-jump pills */}
        <div className="kc-rail-mobile" role="tablist" aria-label="Jump to portfolio section">
          {sections.map((sec, idx) => {
            const isActive = dIdx === idx
            return (
              <button
                key={sec.title}
                type="button"
                role="tab"
                title={sec.title}
                aria-selected={isActive}
                onClick={() => openSection(idx)}
                className={"kc-rail-mpill" + (isActive ? " is-active" : "")}
              >
                <span className="kc-rail-dot" style={{ background: sec.frame }} />
                <span>{sec.title}</span>
              </button>
            )
          })}
        </div>

        <div className="kc-dhead">
          <div style={{ minWidth: 0 }}>
            <div className="kc-dkicker">
              <span>{pad(dIdx + 1)} / {pad(N)}</span>
              <span style={{ opacity: 0.45 }}>·</span>
              <span>{det.head}</span>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.h3
                key={det.title}
                initial={{ opacity: 0, y: direction > 0 ? 12 : -12, filter: "blur(3px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: direction > 0 ? -10 : 10, filter: "blur(2px)" }}
                transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                className="kc-h2"
              >
                <i style={{ background: det.frame, color: det.frame }} />
                {det.title}
              </motion.h3>
            </AnimatePresence>
          </div>
          <div className="kc-arrows">
            <button
              type="button"
              className={"kc-density-btn" + (density === "compact" ? " is-compact" : "")}
              aria-pressed={density === "compact"}
              title={density === "compact" ? "Switch to comfortable spacing" : "Switch to compact spacing"}
              onClick={() => setDensity(density === "compact" ? "comfortable" : "compact")}
            >
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                {density === "compact" ? (
                  <>
                    <path d="M2 3h12M2 6.5h12M2 10h12M2 13.5h12" />
                  </>
                ) : (
                  <>
                    <path d="M2 4h12M2 8h12M2 12h12" />
                  </>
                )}
              </svg>
              <span>{density === "compact" ? "Compact" : "Cozy"}</span>
            </button>
            <button
              type="button"
              className="kc-pill kc-round"
              aria-label={theme === "dark" ? "Switch to light" : "Switch to dark"}
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            >
              {theme === "dark" ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="4" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" /></svg>
              )}
            </button>
            <span className="kc-tool-sep" aria-hidden="true" />
            <button type="button" className="kc-pill kc-round" aria-label="Previous section" onClick={() => step(-1)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
            <button type="button" className="kc-pill kc-round" aria-label="Next section" onClick={() => step(1)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>
            </button>
            <button type="button" className="kc-pill kc-round kc-dclose" aria-label="Close section" onClick={closeSection}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6 6 18" /></svg>
            </button>
          </div>
        </div>

        <AccentRule key={"rule-" + dIdx} className="mb-1 shrink-0" />
        <div className="kc-scroll-prog" aria-hidden="true">
          <div className="kc-scroll-prog-fill" style={{ transform: `scaleX(${scrollPct})` }} />
        </div>

        <div
          ref={scrollRef}
          className={"kc-scroll" + (det.pinned ? " kc-scroll-pinned" : "")}
          data-lenis-prevent
          onWheel={(e) => e.stopPropagation()}
          onScroll={(e) => {
            if (det.pinned && window.innerWidth >= 781) return
            const el = e.currentTarget
            const max = el.scrollHeight - el.clientHeight
            setScrollPct(max > 8 ? clamp(el.scrollTop / max, 0, 1) : 1)
          }}
        >
          <ScrollProgressContext.Provider value={setScrollPct}>
            <ScrollRootContext.Provider value={scrollRef}>
              <div className="kc-scroll-inner">
                <AnimatePresence mode="wait" initial={false} custom={direction}>
                  {dOn && (
                    <motion.div
                      key={det.title}
                      custom={direction}
                      initial={{ opacity: 0, y: 24, x: direction * 18, filter: "blur(4px)" }}
                      animate={{ opacity: 1, y: 0, x: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -12, x: direction * -14, filter: "blur(2px)" }}
                      transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
                      className={det.pinned ? "kc-pin-motion" : undefined}
                    >
                      {det.content}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </ScrollRootContext.Provider>
          </ScrollProgressContext.Provider>
        </div>
      </div>
      </div>
    </MotionConfig>
  )
}
