"use client"

import { type ReactElement, type ReactNode, useEffect, useRef, useState } from "react"
import About from "@/components/About"
import Skills from "@/components/Skills"
import Projects from "@/components/Projects"
import Experience from "@/components/Experience"
import Contact from "@/components/Contact"

/* ------------------------------------------------------------------ data */

type Kind = "disc" | "bust" | "waves" | "stripes" | "burst" | "dots" | "skyline" | "pills"

export type OrbitSection = {
  /** Card label and opened panel heading. */
  title: string
  /** Short poster headline drawn on the card artwork. */
  head: string
  /** Card frame background colour. */
  frame: string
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
  /** object-position for the photo, e.g. "50% 30%". */
  focus?: string
  /** Any React component or element rendered inside the opened panel. */
  content: ReactNode
}

// Add new entries to this array to grow the orbit with more sections.
export const PORTFOLIO_SECTIONS: OrbitSection[] = [
  {
    title: "About",
    head: "My story",
    frame: "#6a3df0",
    from: "#ff9f1c",
    to: "#e8268f",
    ink: "#f2ecff",
    hot: "#1b1055",
    kind: "bust",
    side: true,
    content: <About embedded />,
  },
  {
    title: "Skills",
    head: "Tech stack",
    frame: "#18c3d6",
    from: "#c9f7ff",
    to: "#14a0c9",
    ink: "#022a33",
    hot: "#022a33",
    kind: "dots",
    side: false,
    content: <Skills embedded />,
  },
  {
    title: "Projects",
    head: "Built work",
    frame: "#e5241d",
    from: "#ff5a3c",
    to: "#8f0d0d",
    ink: "#fff3ea",
    hot: "#ffd2b8",
    kind: "disc",
    side: false,
    content: <Projects embedded />,
  },
  {
    title: "Experience",
    head: "Timeline",
    frame: "#f5d90a",
    from: "#fff2a8",
    to: "#e08a1e",
    ink: "#1a1300",
    hot: "#6b2a00",
    kind: "stripes",
    side: true,
    content: <Experience embedded />,
  },
  {
    title: "Contact",
    head: "Say hello",
    frame: "#14b86a",
    from: "#d6ffc4",
    to: "#1f9e5b",
    ink: "#04210f",
    hot: "#04210f",
    kind: "waves",
    side: true,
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
  ".kc-root{position:relative;width:100%;overflow:hidden;isolation:isolate;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;background:var(--kc-bg);color:var(--kc-fg);transition:background-color .7s ease,color .7s ease;outline:none;user-select:none;-webkit-user-select:none;touch-action:pan-y;--kc-gut:clamp(16px,3.2vw,48px)}" +
  ".kc-dark{--kc-bg:#050507;--kc-fg:#f4f2ee;--kc-dim:rgba(244,242,238,.55);--kc-pill:rgba(255,255,255,.09);--kc-pillb:rgba(255,255,255,.16);--kc-btn:#f4f2ee;--kc-btnfg:#0b0b0d;--kc-ray:rgba(255,255,255,.5);--kc-glow:rgba(255,255,255,.95)}" +
  ".kc-light{--kc-bg:#e9e8e5;--kc-fg:#0d0d0f;--kc-dim:rgba(13,13,15,.55);--kc-pill:rgba(255,255,255,.7);--kc-pillb:rgba(0,0,0,.08);--kc-btn:#0d0d0f;--kc-btnfg:#f4f2ee;--kc-ray:rgba(255,255,255,.95);--kc-glow:rgba(255,255,255,1)}" +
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
  ".kc-head{position:absolute;pointer-events:none;font-family:Impact,'Arial Narrow Bold','Haettenschweiler',sans-serif;font-weight:400;line-height:.88;letter-spacing:.01em;text-transform:uppercase}" +
  ".kc-head-side{left:2.4%;top:6%;bottom:5.5%;width:23%;writing-mode:vertical-rl;transform:rotate(180deg);font-size:2.15em;line-height:.86;display:flex;align-items:center;justify-content:flex-start;text-transform:uppercase;overflow:hidden}" +
  ".kc-head-over{left:4%;top:3.4%;height:15%;max-width:64%;font-size:1.85em;line-height:1;text-transform:none;display:flex;align-items:center;white-space:nowrap;letter-spacing:-.005em}" +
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
  ".kc-brand b{font-family:Impact,'Arial Narrow Bold',sans-serif;font-weight:400;font-size:calc(var(--kc-s)*24px);line-height:1;letter-spacing:.01em}" +
  ".kc-brand b sup{font-size:.5em;vertical-align:top;margin-left:.1em}" +
  ".kc-brand span{font-size:calc(var(--kc-s)*10.5px);color:var(--kc-dim);line-height:1.2}" +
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
  ".kc-foot{position:absolute;left:var(--kc-gut);right:var(--kc-gut);bottom:calc(env(safe-area-inset-bottom,0px) + 68px);z-index:20;display:flex;align-items:flex-end;justify-content:space-between;gap:12px;pointer-events:none;transition:opacity .35s cubic-bezier(.22,1,.36,1) .08s,transform .35s cubic-bezier(.22,1,.36,1) .08s}" +
  ".kc-open-on .kc-foot{opacity:0;transform:translateY(10px);transition:opacity .2s ease,transform .2s ease}" +
  ".kc-meta{display:flex;flex-direction:column;gap:calc(var(--kc-s)*6px);transition:opacity .2s ease,transform .2s ease;min-width:0}" +
  ".kc-meta.kc-swap{opacity:0;transform:translateY(8px);transition-duration:.16s}" +
  ".kc-meta.kc-in{transition:opacity .35s cubic-bezier(.22,1,.36,1),transform .35s cubic-bezier(.22,1,.36,1)}" +
  ".kc-count{font-size:calc(var(--kc-s)*10.5px);font-weight:700;letter-spacing:.04em;font-variant-numeric:tabular-nums}" +
  ".kc-count span{color:var(--kc-dim);font-weight:500}" +
  ".kc-title{display:flex;align-items:center;gap:calc(var(--kc-s)*12px);font-family:Impact,'Arial Narrow Bold','Haettenschweiler',sans-serif;font-weight:400;font-size:clamp(38px,calc(var(--kc-s)*82px),84px);line-height:.95;letter-spacing:-.005em;margin:0}" +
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
  ".kc-detail{position:absolute;z-index:25;display:flex;flex-direction:column;overflow:hidden;pointer-events:none;visibility:hidden;opacity:0;transform:translate3d(0,16px,0);transition:opacity .22s cubic-bezier(.22,1,.36,1),transform .28s cubic-bezier(.22,1,.36,1),visibility 0s linear .24s;user-select:text;-webkit-user-select:text;will-change:transform,opacity}" +
  ".kc-d-on{pointer-events:auto;visibility:visible;opacity:1;transform:translate3d(0,0,0);transition:opacity .42s cubic-bezier(.22,1,.36,1) .16s,transform .46s cubic-bezier(.22,1,.36,1) .16s,visibility 0s linear 0s}" +
  ".kc-dhead{display:flex;align-items:center;justify-content:space-between;gap:12px;flex:none;padding-bottom:calc(var(--kc-s)*14px);border-bottom:1px solid var(--kc-pillb);margin-bottom:calc(var(--kc-s)*14px)}" +
  ".kc-h2{font-family:Impact,'Arial Narrow Bold','Haettenschweiler',sans-serif;font-weight:400;font-size:clamp(28px,calc(var(--kc-s)*52px),56px);line-height:1;margin:0;letter-spacing:-.005em;display:flex;align-items:center;gap:10px;min-width:0}" +
  ".kc-h2 i{width:.24em;height:.24em;border-radius:50%;display:block;flex:none}" +
  ".kc-arrows{display:flex;gap:calc(var(--kc-s)*8px);flex:none}" +
  ".kc-scroll{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y;padding:2px 6px calc(20px + env(safe-area-inset-bottom,0px)) 0;user-select:text;-webkit-user-select:text;will-change:scroll-position}" +
  ".kc-scroll::-webkit-scrollbar{width:6px}" +
  ".kc-scroll::-webkit-scrollbar-track{background:transparent}" +
  ".kc-scroll::-webkit-scrollbar-thumb{background:var(--kc-pillb);border-radius:9999px}" +
  "@media (max-width:768px){.kc-scroll .glass{backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}.kc-root .kc-shade{filter:blur(1em)}}" +
  ".kc-light .kc-scroll .glass{background:rgba(255,255,255,.78);border-color:rgba(13,13,15,.12);box-shadow:0 8px 24px rgba(13,13,15,.06)}" +
  ".kc-light .kc-scroll .glass-hover:hover{background:rgba(255,255,255,.94);border-color:rgba(13,13,15,.22);box-shadow:0 10px 28px rgba(13,13,15,.1)}" +
  ".kc-light .kc-scroll .text-white,.kc-light .kc-scroll .text-slate-200{color:#0d0d0f}" +
  ".kc-light .kc-scroll .text-slate-300{color:#27272a}" +
  ".kc-light .kc-scroll .text-slate-400{color:#52525b}" +
  ".kc-light .kc-scroll .text-cyan-400,.kc-light .kc-scroll .text-cyan-300{color:#0e7490}" +
  ".kc-light .kc-scroll .text-indigo-400{color:#4338ca}" +
  ".kc-light .kc-scroll .bg-white\\/5{background-color:rgba(13,13,15,.05)}" +
  ".kc-light .kc-scroll .border-white\\/5,.kc-light .kc-scroll .border-white\\/10{border-color:rgba(13,13,15,.12)}" +
  ".kc-light .kc-scroll .bg-slate-800{background-color:rgba(13,13,15,.18)}" +
  ".kc-light .kc-scroll .bg-\\[\\#030712\\]{background-color:#e9e8e5}" +
  ".kc-light .kc-scroll .bg-\\[\\#030712\\]\\/90{background-color:rgba(244,242,238,.94)}" +
  ".kc-light .kc-scroll .border-slate-700{border-color:rgba(13,13,15,.24)}" +
  ".kc-light .kc-scroll input,.kc-light .kc-scroll textarea{background:rgba(255,255,255,.9);color:#0d0d0f;border-color:rgba(13,13,15,.18)}" +
  ".kc-light .kc-scroll input::placeholder,.kc-light .kc-scroll textarea::placeholder{color:#71717a}" +
  ".kc-light .kc-scroll .skill-invert-light{filter:none}" +
  "@media (prefers-reduced-motion:reduce){.kc-root,.kc-detail,.kc-meta,.kc-nav,.kc-close,.kc-foot,.kc-chip{transition:none!important}.kc-rays{animation:none!important}}"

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
  subtitle = "Frontend Developer & AI Enthusiast",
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
  const [active, setActive] = useState(0)
  const [shown, setShown] = useState(0)
  const [metaPhase, setMetaPhase] = useState("")
  const [open, setOpen] = useState(-1)
  const [dIdx, setDIdx] = useState(0)
  const [dOn, setDOn] = useState(false)

  const goTo = (i: number) => {
    const s = st.current
    const base = Math.round(s.pos)
    s.target = base + wrap(i - base, N)
  }
  const openSection = (i: number) => {
    const s = st.current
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
    if (s.open >= 0) openSection((s.open + dir + N) % N)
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

  // detail swap & scroll reset
  useEffect(() => {
    if (open < 0) {
      const t = setTimeout(() => setDOn(false), 0)
      return () => clearTimeout(t)
    }
    if (open === dIdx) {
      const t = setTimeout(() => {
        setDOn(true)
        if (scrollRef.current) scrollRef.current.scrollTop = 0
      }, 0)
      return () => clearTimeout(t)
    }
    const start = setTimeout(() => setDOn(false), 0)
    const a = setTimeout(() => {
      setDIdx(open)
      setDOn(true)
      if (scrollRef.current) scrollRef.current.scrollTop = 0
    }, st.current.reduced ? 0 : 220)
    return () => {
      clearTimeout(start)
      clearTimeout(a)
    }
  }, [open, dIdx])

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

    const lay = { cw: 560, ch: 360, gut: 40, narrow: false, sc: 0.5, reach: 300, cx: 0, cy: 0, top: 80 }
    const measure = (w: number, h: number) => {
      s.w = w; s.h = h
      // stacked phone layout for portrait / narrow screens; side-by-side for desktop & landscape
      const narrow = w < 640 || (w < 780 && h > w)
      const gut = clamp(w * 0.032, 16, 48)
      const sv = clamp(Math.min(w / 1440, h / 820), narrow ? 0.62 : 0.55, 1.5)
      const top = Math.round((22 + 44) * sv + (narrow ? 10 : 12))
      const room = h - top - 34
      let cw = narrow ? w - gut * 2 : Math.min(w * 0.44, room * 1.25)
      let ch = cw * 0.64
      if (narrow) {
        const maxMobileCh = Math.max(150, h * 0.27)
        if (ch > maxMobileCh) {
          ch = maxMobileCh
          cw = Math.min(w - gut * 2, ch / 0.64)
        }
      } else if (ch > room) {
        ch = room
        cw = ch / 0.64
      }
      Object.assign(lay, { cw, ch, gut, narrow, top })
      const ex = narrow ? 0 : Math.max(0, sv / Math.min(w / 1440, h / 820) - 1)
      const activeW = narrow ? Math.min(w * 0.52, cw * 0.85) : Math.min(w * 0.27, h * 0.46) / (1 + ex)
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
          det.style.top = Math.round(top + ch + 16) + "px"
          det.style.bottom = "16px"
        } else {
          det.style.left = Math.round(gut + cw + Math.max(32, gut * 1.2)) + "px"
          det.style.right = gut + "px"
          det.style.top = top + "px"
          det.style.bottom = "28px"
        }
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
        const ox = lay.narrow ? 0 : -w / 2 + lay.gut + cw / 2
        const oy = lay.narrow ? -h / 2 + lay.top + ch / 2 : (lay.top - 28) / 2
        x += (ox - x) * o; y += (oy - y) * o
        rY *= 1 - o; rX *= 1 - o; rZ *= 1 - o
        scale += (1 - scale) * o
        if (s.open !== i || s.openAmt[i] === 0) opacity *= 1 - (lay.narrow ? 0.97 : 0.88) * dimG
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
      if ((e.target as HTMLElement).closest(".kc-top,.kc-ticks,.kc-controls,.kc-detail,.kc-close")) return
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
      if ((e.target as HTMLElement).closest(".kc-top,.kc-ticks,.kc-controls,.kc-detail,.kc-close")) return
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
  const chipMove = (e: { nativeEvent: PointerEvent; currentTarget: HTMLElement }) => {
    const chip = e.currentTarget.querySelector(".kc-chip") as HTMLElement | null
    if (chip) { chip.style.left = e.nativeEvent.offsetX + "px"; chip.style.top = e.nativeEvent.offsetY + "px" }
  }

  return (
    <div
      ref={rootRef}
      className={"kc-root " + (theme === "dark" ? "kc-dark" : "kc-light") + (open >= 0 ? " kc-open-on" : "") + (className ? " " + className : "")}
      style={{ height }}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Portfolio sections"
    >
      <style>{CSS}</style>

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
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {c.image ? <img className="kc-img" src={c.image} alt="" draggable={false} style={{ maxWidth: "none", objectPosition: c.focus || "50% 50%" }} /> : <Art c={c} uid={i + "-" + k} />}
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

      <div
        className={"kc-detail" + (dOn ? " kc-d-on" : "")}
        ref={detailRef}
        aria-live="polite"
        aria-hidden={open < 0}
        inert={open < 0 ? true : undefined}
      >
        <div className="kc-dhead">
          <h3 className="kc-h2"><i style={{ background: det.frame }} />{det.title}</h3>
          <div className="kc-arrows">
            <button type="button" className="kc-pill kc-round" aria-label="Previous section" onClick={() => step(-1)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
            <button type="button" className="kc-pill kc-round" aria-label="Next section" onClick={() => step(1)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
        <div
          ref={scrollRef}
          className="kc-scroll"
          data-lenis-prevent
          onWheel={(e) => e.stopPropagation()}
        >
          {det.content}
        </div>
      </div>
    </div>
  )
}
