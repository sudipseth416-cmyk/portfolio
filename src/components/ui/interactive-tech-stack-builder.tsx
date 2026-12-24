"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  MotionValue,
  useAnimation,
  useMotionTemplate,
  useMotionValue,
} from "framer-motion";
import {
  Bot,
  Code2,
  Cpu,
  Layers,
  RotateCcw,
  Sparkles,
  User,
} from "lucide-react";

/* ------------------------------------------------------------------ icons */

const IconReact = ({ className, size = 20 }: { className?: string; size?: number }) => (
  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height={size} width={size} className={className} aria-hidden="true">
    <path d="M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z" />
  </svg>
);

const IconNext = ({ className, size = 20 }: { className?: string; size?: number }) => (
  <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height={size} width={size} className={className} aria-hidden="true">
    <path d="M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z" />
  </svg>
);

const deviconImg = (url: string, alt: string, size = 20, invert = false) =>
  function DeviconMark({ className }: { className?: string }) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={url}
        alt={alt}
        width={size}
        height={size}
        className={`object-contain ${invert ? "brightness-0 invert" : ""} ${className || ""}`}
        style={{ width: size, height: size }}
        draggable={false}
      />
    );
  };

const IconPython = deviconImg(
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg",
  "Python",
  22
);
const IconTypeScript = deviconImg(
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
  "TypeScript",
  18
);
const IconJS = deviconImg(
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  "JavaScript",
  18
);
const IconNode = deviconImg(
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
  "Node.js",
  19
);
const IconFlask = deviconImg(
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/flask/flask-original.svg",
  "Flask",
  18,
  true
);
const IconFirebase = deviconImg(
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg",
  "Firebase",
  18
);
const IconCpp = deviconImg(
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg",
  "C++",
  18
);
const IconJava = deviconImg(
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
  "Java",
  19
);
const IconGit = deviconImg(
  "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg",
  "Git",
  18
);

const IconAgentic = ({ className, size = 18 }: { className?: string; size?: number }) => (
  <Bot className={className} size={size} />
);

/* ------------------------------------------------------------------ grid & themes */

const GRID_CONSTANTS = {
  STUD_WIDTH: 58,
  ROW_HEIGHT: 72,
  MAX_ROWS: 12,
  COLS: 6,
  APEX_HEIGHT: 120,
};

const STUD_THEMES = {
  green: {
    wall: "linear-gradient(90deg, #065f46 0%, #059669 22%, #10b981 45%, #34d399 52%, #10b981 62%, #059669 82%, #065f46 100%)",
    cap: "linear-gradient(135deg, #6ee7b7 0%, #34d399 42%, #10b981 74%, #059669 100%)",
    shadow: "radial-gradient(ellipse, rgba(0,40,25,0.6) 0%, transparent 70%)",
    rim: "rgba(255,255,255,0.7)",
  },
  dark: {
    wall: "linear-gradient(90deg, #09090b 0%, #18181b 20%, #27272a 38%, #3f3f46 50%, #27272a 62%, #18181b 80%, #09090b 100%)",
    cap: "linear-gradient(135deg, #52525b 0%, #3f3f46 40%, #27272a 70%, #18181b 100%)",
    shadow: "radial-gradient(ellipse, rgba(0,0,0,0.8) 0%, transparent 70%)",
    rim: "rgba(255,255,255,0.22)",
  },
  yellow: {
    wall: "linear-gradient(90deg, #a16207 0%, #ca8a04 20%, #eab308 38%, #facc15 50%, #eab308 62%, #ca8a04 80%, #a16207 100%)",
    cap: "linear-gradient(135deg, #fef08a 0%, #fde047 40%, #eab308 70%, #ca8a04 100%)",
    shadow: "radial-gradient(ellipse, rgba(80,50,0,0.6) 0%, transparent 70%)",
    rim: "rgba(255,255,255,0.72)",
  },
  blue: {
    wall: "linear-gradient(90deg, #1e3a8a 0%, #1d4ed8 20%, #2563eb 38%, #3b82f6 50%, #2563eb 62%, #1d4ed8 80%, #1e3a8a 100%)",
    cap: "linear-gradient(135deg, #93c5fd 0%, #60a5fa 40%, #3b82f6 70%, #2563eb 100%)",
    shadow: "radial-gradient(ellipse, rgba(0,0,80,0.6) 0%, transparent 70%)",
    rim: "rgba(255,255,255,0.7)",
  },
  red: {
    wall: "linear-gradient(90deg, #7f1d1d 0%, #b91c1c 20%, #dc2626 38%, #ef4444 50%, #dc2626 62%, #b91c1c 80%, #7f1d1d 100%)",
    cap: "linear-gradient(135deg, #fca5a5 0%, #f87171 40%, #ef4444 70%, #dc2626 100%)",
    shadow: "radial-gradient(ellipse, rgba(80,0,0,0.6) 0%, transparent 70%)",
    rim: "rgba(255,255,255,0.7)",
  },
  violet: {
    wall: "linear-gradient(90deg, #4c1d95 0%, #6d28d9 22%, #7c3aed 42%, #8b5cf6 52%, #7c3aed 65%, #6d28d9 82%, #4c1d95 100%)",
    cap: "linear-gradient(135deg, #c4b5fd 0%, #a78bfa 40%, #7c3aed 72%, #5b21b6 100%)",
    shadow: "radial-gradient(ellipse, rgba(45,10,95,0.65) 0%, transparent 70%)",
    rim: "rgba(255,255,255,0.65)",
  },
  orange: {
    wall: "linear-gradient(90deg, #7c2d12 0%, #c2410c 22%, #ea580c 42%, #f97316 52%, #ea580c 65%, #c2410c 82%, #7c2d12 100%)",
    cap: "linear-gradient(135deg, #fdba74 0%, #fb923c 42%, #ea580c 72%, #c2410c 100%)",
    shadow: "radial-gradient(ellipse, rgba(90,25,0,0.6) 0%, transparent 70%)",
    rim: "rgba(255,255,255,0.7)",
  },
  cyan: {
    wall: "linear-gradient(90deg, #155e75 0%, #0e7490 22%, #0891b2 42%, #06b6d4 52%, #0891b2 65%, #0e7490 82%, #155e75 100%)",
    cap: "linear-gradient(135deg, #67e8f9 0%, #22d3ee 42%, #06b6d4 72%, #0e7490 100%)",
    shadow: "radial-gradient(ellipse, rgba(0,45,60,0.6) 0%, transparent 70%)",
    rim: "rgba(255,255,255,0.72)",
  },
};

type StudColor = keyof typeof STUD_THEMES;

export interface TechBrick {
  id: string;
  name: string;
  desc: string;
  group: "Frontend" | "AI & Backend" | "Core CS";
  detail: string;
  xp: number;
  icon: React.ComponentType<{ className?: string; size?: number }>;
  studs: 2 | 4;
  colors: {
    topColor: string;
    faceGradient: string;
    bottomColor: string;
    studColor: StudColor;
    iconBg: string;
    iconColor: string;
  };
}

/** Sudip Seth's authentic stack tailored from resume & shipped builds. */
export const SUDIP_TECH_MODULES: TechBrick[] = [
  {
    id: "python",
    name: "Python",
    desc: "AI & ML",
    group: "AI & Backend",
    detail: "Core language for AI/ML pipelines, Altruist triage, RailSync optimization & Flask backends.",
    xp: 40,
    icon: IconPython,
    studs: 4,
    colors: {
      topColor: "#10b981",
      faceGradient: "linear-gradient(180deg, #10b981 0%, #059669 52%, #047857 100%)",
      bottomColor: "#065f46",
      studColor: "green",
      iconBg: "bg-black/20 shadow-inner",
      iconColor: "text-white",
    },
  },
  {
    id: "react",
    name: "React",
    desc: "UI Library",
    group: "Frontend",
    detail: "Powers modular component UIs across Altruist, interactive dashboards & responsive web apps.",
    xp: 40,
    icon: IconReact,
    studs: 4,
    colors: {
      topColor: "#22d3ee",
      faceGradient: "linear-gradient(180deg, #06b6d4 0%, #0891b2 52%, #0e7490 100%)",
      bottomColor: "#155e75",
      studColor: "cyan",
      iconBg: "bg-black/20 shadow-inner",
      iconColor: "text-white drop-shadow-sm",
    },
  },
  {
    id: "next",
    name: "Next.js",
    desc: "App Router",
    group: "Frontend",
    detail: "Production React framework driving this portfolio with Turbopack, SSR & fluid motion.",
    xp: 35,
    icon: IconNext,
    studs: 4,
    colors: {
      topColor: "#3f3f46",
      faceGradient: "linear-gradient(180deg, #27272a 0%, #18181b 56%, #09090b 100%)",
      bottomColor: "#09090b",
      studColor: "dark",
      iconBg: "bg-white/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]",
      iconColor: "text-white",
    },
  },
  {
    id: "agentic",
    name: "Agentic AI",
    desc: "AI Agents",
    group: "AI & Backend",
    detail: "Currently exploring Deep Learning & Agentic AI for impactful healthcare solutions.",
    xp: 35,
    icon: IconAgentic,
    studs: 2,
    colors: {
      topColor: "#a78bfa",
      faceGradient: "linear-gradient(180deg, #8b5cf6 0%, #7c3aed 52%, #6d28d9 100%)",
      bottomColor: "#4c1d95",
      studColor: "violet",
      iconBg: "bg-black/20 shadow-inner",
      iconColor: "text-white",
    },
  },
  {
    id: "typescript",
    name: "TypeScript",
    desc: "Typed Web",
    group: "Frontend",
    detail: "Strict type-safe interfaces across React components and full-stack app architecture.",
    xp: 30,
    icon: IconTypeScript,
    studs: 2,
    colors: {
      topColor: "#60a5fa",
      faceGradient: "linear-gradient(180deg, #3b82f6 0%, #2563eb 52%, #1d4ed8 100%)",
      bottomColor: "#1e3a8a",
      studColor: "blue",
      iconBg: "bg-white/15 shadow-inner",
      iconColor: "text-white",
    },
  },
  {
    id: "javascript",
    name: "JavaScript",
    desc: "ES6+",
    group: "Frontend",
    detail: "Interactive web logic behind Umangon (60+ live users), TypeKaro & dynamic frontends.",
    xp: 35,
    icon: IconJS,
    studs: 2,
    colors: {
      topColor: "#facc15",
      faceGradient: "linear-gradient(180deg, #eab308 0%, #ca8a04 52%, #a16207 100%)",
      bottomColor: "#713f12",
      studColor: "yellow",
      iconBg: "bg-black/20 shadow-inner",
      iconColor: "text-white",
    },
  },
  {
    id: "node",
    name: "Node.js",
    desc: "REST APIs",
    group: "AI & Backend",
    detail: "Express & Node services handling backend coordination, auth, and live data APIs.",
    xp: 25,
    icon: IconNode,
    studs: 2,
    colors: {
      topColor: "#34d399",
      faceGradient: "linear-gradient(180deg, #16a34a 0%, #15803d 55%, #166534 100%)",
      bottomColor: "#14532d",
      studColor: "green",
      iconBg: "bg-black/20 shadow-inner",
      iconColor: "text-white",
    },
  },
  {
    id: "flask",
    name: "Flask",
    desc: "Py Backend",
    group: "AI & Backend",
    detail: "Powers Smart College Canteen APIs, digital menus, order tracking & SQLite persistence.",
    xp: 25,
    icon: IconFlask,
    studs: 2,
    colors: {
      topColor: "#64748b",
      faceGradient: "linear-gradient(180deg, #475569 0%, #334155 54%, #1e293b 100%)",
      bottomColor: "#0f172a",
      studColor: "dark",
      iconBg: "bg-white/10 shadow-inner",
      iconColor: "text-white",
    },
  },
  {
    id: "firebase",
    name: "Firebase",
    desc: "Realtime",
    group: "AI & Backend",
    detail: "Backs live geolocation navigation & real-time state updates in Umangon.",
    xp: 25,
    icon: IconFirebase,
    studs: 2,
    colors: {
      topColor: "#fb923c",
      faceGradient: "linear-gradient(180deg, #f97316 0%, #ea580c 52%, #c2410c 100%)",
      bottomColor: "#7c2d12",
      studColor: "orange",
      iconBg: "bg-black/20 shadow-inner",
      iconColor: "text-white",
    },
  },
  {
    id: "cpp",
    name: "C / C++",
    desc: "DSA",
    group: "Core CS",
    detail: "Strong foundation for data structures, algorithms, and competitive problem-solving.",
    xp: 30,
    icon: IconCpp,
    studs: 2,
    colors: {
      topColor: "#818cf8",
      faceGradient: "linear-gradient(180deg, #6366f1 0%, #4f46e5 52%, #4338ca 100%)",
      bottomColor: "#312e81",
      studColor: "violet",
      iconBg: "bg-black/20 shadow-inner",
      iconColor: "text-white",
    },
  },
  {
    id: "java",
    name: "Java",
    desc: "OOP",
    group: "Core CS",
    detail: "Object-oriented design, clean abstractions, and core CSE coursework.",
    xp: 25,
    icon: IconJava,
    studs: 2,
    colors: {
      topColor: "#f87171",
      faceGradient: "linear-gradient(180deg, #ef4444 0%, #dc2626 52%, #b91c1c 100%)",
      bottomColor: "#7f1d1d",
      studColor: "red",
      iconBg: "bg-black/20 shadow-inner",
      iconColor: "text-white",
    },
  },
  {
    id: "git",
    name: "Git",
    desc: "Open Src",
    group: "Core CS",
    detail: "Collaborative PR workflows across GSSoC'26, SSoC'26, and hackathon teams.",
    xp: 25,
    icon: IconGit,
    studs: 2,
    colors: {
      topColor: "#fb7185",
      faceGradient: "linear-gradient(180deg, #f43f5e 0%, #e11d48 54%, #be123c 100%)",
      bottomColor: "#881337",
      studColor: "red",
      iconBg: "bg-black/20 shadow-inner",
      iconColor: "text-white",
    },
  },
];

const DEFAULT_EQUIPPED = ["python", "typescript", "react", "agentic"];

/* ------------------------------------------------------------------ primitives */

const LegoStud = ({ color = "green", yOffset = 10 }: { color?: StudColor; yOffset?: number }) => {
  const t = STUD_THEMES[color];
  return (
    <div className="flex-1 flex items-end justify-center relative" style={{ transform: `translateY(${yOffset}px)` }}>
      <div
        className="absolute bottom-[-3px] left-1/2 -translate-x-1/2 w-[75%] rounded-[50%] z-0"
        style={{ height: "9px", background: t.shadow }}
      />
      <div className="relative z-10" style={{ width: "70%", maxWidth: "38px", marginBottom: "-1px" }}>
        <div
          className="w-full relative overflow-hidden"
          style={{ height: "14px", borderRadius: "50% / 20%", background: t.wall }}
        >
          <div
            className="absolute top-0 h-full w-[25%] left-[20%]"
            style={{ background: "linear-gradient(to right, transparent, rgba(255,255,255,0.28), transparent)" }}
          />
        </div>
        <div
          className="absolute left-0 w-full rounded-[50%] flex items-center justify-center overflow-hidden"
          style={{
            top: "-7px",
            height: "14px",
            background: t.cap,
            boxShadow:
              "inset 0px 2px 3px rgba(255,255,255,0.58), inset 0px -2px 3px rgba(0,0,0,0.22), 0px 1px 1px rgba(0,0,0,0.4)",
            borderTop: `1px solid ${t.rim}`,
          }}
        >
          <span
            className="text-[8.5px] font-black tracking-widest select-none pointer-events-none opacity-80"
            style={{
              color: "rgba(0,0,0,0.2)",
              textShadow: "0px 1px 0px rgba(255,255,255,0.55)",
              transform: "scaleY(0.58) translateY(-0.5px)",
            }}
          >
            SS
          </span>
        </div>
      </div>
    </div>
  );
};

interface LegoBlockProps {
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  topColor: string;
  faceGradient: string;
  bottomColor: string;
  topHeight?: number;
  bottomHeight?: number;
  roundedTop?: boolean;
  roundedBottom?: boolean;
  className?: string;
  children: React.ReactNode;
  studs?: number;
  studColor?: StudColor;
  hideStuds?: boolean | number[];
}

const LegoBlock = ({
  mouseX,
  mouseY,
  topColor,
  faceGradient,
  bottomColor,
  topHeight = 16,
  bottomHeight = 13,
  roundedTop = false,
  roundedBottom = false,
  className = "",
  children,
  studs = 0,
  studColor = "green",
  hideStuds = false,
}: LegoBlockProps) => {
  const highlightBg = useMotionTemplate`radial-gradient(circle 120px at ${mouseX}% ${mouseY}%, rgba(255,255,255,0.26), transparent)`;

  return (
    <div className={`relative w-full ${className}`}>
      <div
        className="relative w-full"
        style={{
          height: `${topHeight}px`,
          background: `linear-gradient(to bottom, ${topColor}, color-mix(in srgb, ${topColor} 90%, black))`,
          boxShadow: "inset 0px 0px 4px rgba(0,0,0,0.25)",
          borderRadius: roundedTop ? "6px 6px 0 0" : "0",
        }}
      >
        {studs > 0 && (
          <div className="absolute bottom-full left-0 w-full flex">
            {[...Array(studs)].map((_, i) => {
              const isHidden = Array.isArray(hideStuds) ? hideStuds.includes(i) : hideStuds;
              return isHidden ? <div key={i} className="flex-1" /> : <LegoStud key={i} color={studColor} />;
            })}
          </div>
        )}
      </div>
      <div
        className="relative w-full border-x border-black/10 overflow-hidden"
        style={{
          background: faceGradient,
          boxShadow: "inset 0px 2px 6px rgba(255,255,255,0.38)",
        }}
      >
        <motion.div
          className="absolute inset-0 z-20 pointer-events-none opacity-65"
          style={{ background: highlightBg }}
        />
        <div className="relative z-30">{children}</div>
      </div>
      <div
        className="relative w-full"
        style={{
          height: `${bottomHeight}px`,
          background: bottomColor,
          boxShadow: "inset 0px 2px 4px rgba(0,0,0,0.18)",
          borderRadius: roundedBottom ? "0 0 6px 6px" : "0",
        }}
      />
    </div>
  );
};

const ModuleBlock = ({
  module,
  hiddenStuds = [],
  onClick,
  onHover,
  isAnimating,
  startRect,
  mouseX,
  mouseY,
  onAnimationComplete,
}: {
  module: TechBrick;
  hiddenStuds?: number[];
  onClick: (e: React.MouseEvent) => void;
  onHover?: (m: TechBrick | null) => void;
  isAnimating?: boolean;
  startRect?: DOMRect | null;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  onAnimationComplete?: () => void;
}) => {
  const widthPx = module.studs * GRID_CONSTANTS.STUD_WIDTH;
  const isCompact = module.studs <= 2;
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isAnimating && startRect && wrapperRef.current) {
      const endRect = wrapperRef.current.getBoundingClientRect();
      const dx = startRect.left - endRect.left;
      const dy = startRect.top - endRect.top;
      const apexY = Math.min(dy, 0) - GRID_CONSTANTS.APEX_HEIGHT;

      const animation = wrapperRef.current.animate(
        [
          { transform: `translate(${dx}px, ${dy}px) scale(1, 1)`, filter: "drop-shadow(0px 10px 14px rgba(0,0,0,0.28))", offset: 0 },
          { transform: `translate(${dx}px, ${dy}px) scale(1.08, 0.88)`, filter: "drop-shadow(0px 5px 6px rgba(0,0,0,0.34))", offset: 0.14 },
          { transform: `translate(${dx * 0.68}px, ${dy + (apexY - dy) * 0.55}px) scale(0.92, 1.12)`, filter: "drop-shadow(0px 26px 20px rgba(0,0,0,0.08))", offset: 0.36 },
          { transform: `translate(${dx * 0.44}px, ${apexY}px) scale(1, 1)`, filter: "drop-shadow(0px 36px 20px rgba(0,0,0,0))", offset: 0.54 },
          { transform: `translate(${dx * 0.18}px, ${apexY * 0.45}px) scale(0.93, 1.1)`, filter: "drop-shadow(0px 20px 16px rgba(0,0,0,0.08))", offset: 0.76 },
          { transform: "translate(0px, 0px) scale(1.12, 0.88)", filter: "drop-shadow(0px 6px 8px rgba(0,0,0,0.35))", offset: 0.9 },
          { transform: "translate(0px, 0px) scale(1, 1)", filter: "drop-shadow(0px 10px 14px rgba(0,0,0,0.22))", offset: 1 },
        ],
        {
          duration: 920,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "both",
        }
      );

      animation.onfinish = () => onAnimationComplete?.();
      return () => animation.cancel();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAnimating, startRect]);

  const Icon = module.icon;

  return (
    <div ref={wrapperRef} className="relative lego-block-wrapper" style={{ width: widthPx }}>
      <button
        type="button"
        onClick={onClick}
        onMouseEnter={() => onHover?.(module)}
        onMouseLeave={() => onHover?.(null)}
        onFocus={() => onHover?.(module)}
        onBlur={() => onHover?.(null)}
        aria-label={`Toggle ${module.name} brick`}
        className="cursor-pointer w-full shrink-0 touch-none group relative focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sec-accent)] rounded-lg hover:-translate-y-1.5 active:scale-95 transition-transform duration-200 text-left"
      >
        <LegoBlock
          mouseX={mouseX}
          mouseY={mouseY}
          topColor={module.colors.topColor}
          faceGradient={module.colors.faceGradient}
          bottomColor={module.colors.bottomColor}
          roundedTop
          roundedBottom
          studs={module.studs}
          studColor={module.colors.studColor}
          hideStuds={hiddenStuds}
        >
          <div className={`flex items-center w-full h-[54px] ${isCompact ? "px-2 gap-1.5" : "px-3.5 gap-2.5"}`}>
            <div className={`${isCompact ? "w-7 h-7" : "w-9 h-9"} rounded-lg ${module.colors.iconBg} flex items-center justify-center shrink-0`}>
              <Icon className={module.colors.iconColor} size={isCompact ? 15 : 21} />
            </div>
            <div className="min-w-0 leading-tight">
              <h4
                className={`font-bold text-white tracking-tight truncate drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] ${
                  isCompact ? "text-[13px]" : "text-[17px]"
                }`}
              >
                {module.name}
              </h4>
              {!isCompact && (
                <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-white/85 truncate mt-0.5">
                  {module.desc}
                </p>
              )}
            </div>
          </div>
        </LegoBlock>
      </button>
    </div>
  );
};

/* ------------------------------------------------------------------ main */

export interface InteractiveTechStackBuilderProps {
  modules?: TechBrick[];
  initialEquipped?: string[];
  className?: string;
}

export default function InteractiveTechStackBuilder({
  modules = SUDIP_TECH_MODULES,
  initialEquipped = DEFAULT_EQUIPPED,
  className = "",
}: InteractiveTechStackBuilderProps) {
  const [equippedIds, setEquippedIds] = useState<string[]>(initialEquipped);
  const [animatingBlocks, setAnimatingBlocks] = useState<Record<string, DOMRect>>({});
  const [hoveredBrick, setHoveredBrick] = useState<TechBrick | null>(null);
  const impactTimer = useRef<number | null>(null);

  const controls = useAnimation();
  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(50);

  useEffect(() => {
    return () => {
      if (impactTimer.current) window.clearTimeout(impactTimer.current);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(((e.clientX - rect.left) / Math.max(1, rect.width)) * 100);
    mouseY.set(((e.clientY - rect.top) / Math.max(1, rect.height)) * 100);
  };

  const triggerBounce = () => {
    if (impactTimer.current) window.clearTimeout(impactTimer.current);
    impactTimer.current = window.setTimeout(() => {
      controls.start({
        y: [0, 8, -2.5, 0],
        transition: { duration: 0.36, times: [0, 0.38, 0.72, 1], ease: "easeInOut" },
      });
    }, 820);
  };

  const handleToggleEquip = (id: string, e: React.MouseEvent) => {
    if (animatingBlocks[id]) return;
    const el = (e.currentTarget as HTMLElement).closest(".lego-block-wrapper");
    if (el) {
      const startRect = el.getBoundingClientRect();
      setAnimatingBlocks((prev) => ({ ...prev, [id]: startRect }));
    }
    setEquippedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    triggerBounce();
  };

  const handleStackAll = () => {
    setAnimatingBlocks({});
    setEquippedIds(modules.map((m) => m.id));
    controls.start({
      y: [0, 7, -2, 0],
      transition: { duration: 0.36, ease: "easeInOut" },
    });
  };

  const handleClear = () => {
    setAnimatingBlocks({});
    setEquippedIds([]);
  };

  const { equippedModules, grid, positionedModules } = useMemo(() => {
    const equipped = equippedIds
      .map((id) => modules.find((m) => m.id === id))
      .filter((m): m is TechBrick => Boolean(m));
    const calculatedGrid: (string | null)[][] = [];
    const positioned = equipped.map((m) => {
      let placedRow = -1;
      let placedCol = -1;
      for (let r = 0; r < GRID_CONSTANTS.MAX_ROWS; r++) {
        if (!calculatedGrid[r]) calculatedGrid[r] = Array(GRID_CONSTANTS.COLS).fill(null);
        let contiguous = 0;
        for (let c = 0; c < GRID_CONSTANTS.COLS; c++) {
          if (!calculatedGrid[r][c]) {
            contiguous++;
            if (contiguous === m.studs) {
              placedRow = r;
              placedCol = c - m.studs + 1;
              break;
            }
          } else {
            contiguous = 0;
          }
        }
        if (placedRow !== -1) break;
      }
      if (placedRow !== -1) {
        for (let i = 0; i < m.studs; i++) {
          calculatedGrid[placedRow][placedCol + i] = m.id;
        }
      } else {
        placedRow = 0;
        placedCol = 0;
      }
      return { module: m, rowIndex: placedRow, colIndex: placedCol };
    });
    return { equippedModules: equipped, grid: calculatedGrid, positionedModules: positioned };
  }, [equippedIds, modules]);

  const unequippedModules = modules.filter((m) => !equippedIds.includes(m.id));
  const totalXp = equippedModules.reduce((sum, m) => sum + m.xp, 0);

  const hiddenBaseStuds: number[] = [];
  if (grid[0]) {
    grid[0].forEach((occupantId, idx) => {
      if (occupantId && !animatingBlocks[occupantId]) hiddenBaseStuds.push(idx);
    });
  }

  const maxRow = positionedModules.length > 0 ? Math.max(...positionedModules.map((m) => m.rowIndex)) : -1;
  const towerHeight = (maxRow + 1) * GRID_CONSTANTS.ROW_HEIGHT;
  const baseWidth = GRID_CONSTANTS.COLS * GRID_CONSTANTS.STUD_WIDTH;

  return (
    <div
      onPointerMove={handlePointerMove}
      className={`pf-card-static rounded-3xl p-5 sm:p-6 lg:p-7 relative overflow-visible select-none ${className}`}
    >
      {/* Subtle tinted studio backdrop (clipped separately so jumping bricks never clip) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
        <div
          className="absolute -right-20 -top-20 h-60 w-60 rounded-full blur-3xl opacity-20"
          style={{ background: "var(--sec-accent)" }}
        />
      </div>

      {/* Header Toolbar */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 mb-7">
        <div>
          <div
            className="inline-flex items-center gap-2 text-[12px] font-mono uppercase tracking-[0.18em] font-semibold mb-1.5"
            style={{ color: "var(--sec-accent)" }}
          >
            <Sparkles className="h-4 w-4" />
            <span>Chapter 01 · Interactive Stack Builder</span>
          </div>
          <h3
            className="font-display text-[24px] sm:text-[30px] font-bold tracking-[-0.03em] leading-tight"
            style={{ color: "var(--pf-text)" }}
          >
            Click any brick to build Sudip&apos;s stack
          </h3>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleStackAll}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold cursor-pointer transition-transform hover:-translate-y-0.5"
            style={{
              background: "var(--pf-contrast-bg)",
              color: "var(--pf-contrast-fg)",
            }}
          >
            <Layers className="h-4 w-4" />
            <span>Stack All</span>
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold pf-chip cursor-pointer transition-colors hover:border-[var(--sec-accent)]"
            style={{ color: "var(--pf-text-secondary)" }}
          >
            <RotateCcw className="h-4 w-4" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {/* Interactive Stage: Brick Tray + Stacked Baseplate */}
      <div className="relative z-10 flex flex-col xl:flex-row items-center xl:items-end justify-between gap-8 lg:gap-10 min-h-[290px] pt-6">
        {/* LEFT: Unequipped Bricks Tray */}
        <div className="flex-1 w-full flex flex-col justify-between gap-5 self-stretch">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Code2 className="h-4 w-4" style={{ color: "var(--pf-muted)" }} />
              <span
                className="text-[12.5px] font-mono uppercase tracking-[0.18em] font-semibold"
                style={{ color: "var(--pf-muted)" }}
              >
                Available Modules ({unequippedModules.length})
              </span>
            </div>

            {unequippedModules.length > 0 ? (
              <div className="flex flex-wrap gap-x-3 gap-y-5 pt-2">
                {unequippedModules.map((mod) => {
                  const startRect = animatingBlocks[mod.id];
                  return (
                    <ModuleBlock
                      key={mod.id}
                      module={mod}
                      mouseX={mouseX}
                      mouseY={mouseY}
                      isAnimating={Boolean(startRect)}
                      startRect={startRect || null}
                      onHover={setHoveredBrick}
                      onAnimationComplete={() => {
                        setAnimatingBlocks((prev) => {
                          const next = { ...prev };
                          delete next[mod.id];
                          return next;
                        });
                      }}
                      onClick={(e) => handleToggleEquip(mod.id, e)}
                    />
                  );
                })}
              </div>
            ) : (
              <div
                className="rounded-2xl p-5 text-[13.5px] flex items-center gap-3"
                style={{
                  background: "var(--sec-soft)",
                  border: "1px solid var(--sec-border)",
                  color: "var(--pf-text)",
                }}
              >
                <Sparkles className="h-4 w-4 shrink-0" style={{ color: "var(--sec-accent)" }} />
                <span>All 12 core modules stacked! Click any brick on the tower to remove it.</span>
              </div>
            )}
          </div>

          {/* Live Brick Inspector Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={hoveredBrick?.id || "summary"}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="rounded-2xl px-4 py-3.5 mt-auto"
              style={{
                background: "var(--pf-chip-bg)",
                border: "1px solid var(--pf-border)",
              }}
            >
              {hoveredBrick ? (
                <div className="flex items-start gap-3">
                  <Cpu className="h-5 w-5 shrink-0 mt-0.5" style={{ color: "var(--sec-accent)" }} />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[15.5px] font-bold" style={{ color: "var(--pf-text)" }}>
                        {hoveredBrick.name}
                      </span>
                      <span
                        className="text-[11.5px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                        style={{
                          background: "var(--sec-soft)",
                          color: "var(--sec-accent)",
                        }}
                      >
                        {hoveredBrick.group} · +{hoveredBrick.xp} XP
                      </span>
                    </div>
                    <p
                      className="text-[14.5px] leading-relaxed mt-1.5"
                      style={{ color: "var(--pf-text-secondary)" }}
                    >
                      {hoveredBrick.detail}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-2 text-[14px]">
                  <span style={{ color: "var(--pf-muted)" }}>
                    Hover any brick to inspect · Click to snap on/off
                  </span>
                  <span className="font-mono font-semibold" style={{ color: "var(--sec-accent)" }}>
                    {equippedModules.length}/{modules.length} Stacked · {totalXp} XP
                  </span>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* RIGHT: The Interactive Lego Stack Tower */}
        <div className="shrink-0 flex flex-col items-center justify-end w-full xl:w-auto">
          <div className="scale-[0.74] sm:scale-[0.9] lg:scale-100 origin-bottom flex flex-col items-center">
            <motion.div
              animate={controls}
              className="relative shadow-[0_22px_45px_-16px_rgba(0,0,0,0.55)] rounded-xl transition-[margin-top] duration-500 ease-out"
              style={{
                width: `${baseWidth}px`,
                marginTop: `${Math.max(40, towerHeight + 18)}px`,
              }}
            >
              {/* Equipped Modules Stacked */}
              <div
                className="absolute left-0 w-full h-0 z-20"
                style={{ bottom: "calc(100% - 12px)" }}
              >
                {positionedModules.map(({ module, rowIndex, colIndex }) => {
                  const hiddenLocalStuds: number[] = [];
                  if (grid[rowIndex + 1]) {
                    for (let i = 0; i < module.studs; i++) {
                      const occupantId = grid[rowIndex + 1][colIndex + i];
                      if (occupantId && !animatingBlocks[occupantId]) {
                        hiddenLocalStuds.push(i);
                      }
                    }
                  }
                  const startRect = animatingBlocks[module.id];
                  return (
                    <div
                      key={module.id}
                      className="absolute"
                      style={{
                        bottom: rowIndex * GRID_CONSTANTS.ROW_HEIGHT,
                        left: colIndex * GRID_CONSTANTS.STUD_WIDTH,
                        zIndex: rowIndex * 10 + 2,
                      }}
                    >
                      <ModuleBlock
                        module={module}
                        hiddenStuds={hiddenLocalStuds}
                        mouseX={mouseX}
                        mouseY={mouseY}
                        isAnimating={Boolean(startRect)}
                        startRect={startRect || null}
                        onHover={setHoveredBrick}
                        onAnimationComplete={() => {
                          setAnimatingBlocks((prev) => {
                            const next = { ...prev };
                            delete next[module.id];
                            return next;
                          });
                        }}
                        onClick={(e) => handleToggleEquip(module.id, e)}
                      />
                    </div>
                  );
                })}
              </div>

              {/* Base Profile Plate */}
              <LegoBlock
                mouseX={mouseX}
                mouseY={mouseY}
                topColor="#22d3ee"
                faceGradient="linear-gradient(180deg, #06b6d4 0%, #0891b2 54%, #0e7490 100%)"
                bottomColor="#155e75"
                roundedTop
                roundedBottom
                studs={GRID_CONSTANTS.COLS}
                studColor="cyan"
                hideStuds={hiddenBaseStuds}
                className="relative z-10"
              >
                <div className="px-4 py-3.5 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-black/25 flex items-center justify-center shadow-inner shrink-0">
                      <User className="w-5 h-5 text-white drop-shadow-md" />
                    </div>
                    <div className="text-white drop-shadow-md min-w-0">
                      <h3 className="font-display font-bold text-[16px] tracking-tight truncate leading-none">
                        Sudip&apos;s Stack
                      </h3>
                      <p className="font-mono text-[10px] font-bold text-cyan-50/90 tracking-[0.18em] uppercase mt-1.5">
                        {equippedModules.length === 0
                          ? "Click bricks to equip"
                          : `${equippedModules.length}/${modules.length} Active · ${totalXp} XP`}
                      </p>
                    </div>
                  </div>
                </div>
              </LegoBlock>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export { InteractiveTechStackBuilder as Component };
