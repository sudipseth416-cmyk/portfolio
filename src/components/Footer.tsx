'use client';

import { ArrowUp, ArrowUpRight, Download, Mail, MapPin, Phone } from 'lucide-react';
import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  WhatsappIcon,
  XIcon,
} from './icons';

const EMAIL = 'sudipseth416@gmail.com';
const PHONE = '+91-7439757068';
const WHATSAPP_DISPLAY = '+91 93300 19587';
const WHATSAPP_LINK = 'https://wa.me/919330019587';

const profileLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/sudipseth416-cmyk',
    icon: GithubIcon,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/sudip-seth-491066325',
    icon: LinkedinIcon,
  },
  {
    name: 'WhatsApp',
    href: WHATSAPP_LINK,
    icon: WhatsappIcon,
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/soft_glitch_2007?evlk=MXQzd3J3MmFrMGMweg==',
    icon: InstagramIcon,
  },
  {
    name: 'X',
    href: 'https://x.com/sudip74397',
    icon: XIcon,
  },
];

const featuredProjects = [
  { label: 'BriefReady', href: 'https://briefready-wine.vercel.app' },
  { label: 'Umangon', href: 'https://umangon.web.app/' },
  { label: 'DawaSetu', href: 'https://dawasetu-7dvq.onrender.com/' },
  { label: 'The Ornen Creature', href: 'https://ornen-com.vercel.app/' },
];

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Showcase', href: '#showcase' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 w-full border-t border-white/10 bg-[#04060c]/95 backdrop-blur-md text-slate-300">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-10 py-10 sm:py-14">
        {/* Main evenly distributed grid: 1 col mobile → 2 col tablet → 4 balanced cols desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-white/10">
          {/* Column 1: Brand & Availability (4 cols on desktop) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-display text-2xl font-extrabold tracking-tight text-white">
                Sudip Seth
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/35 px-2.5 py-0.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Available
              </span>
            </div>

            <p className="text-[13.5px] sm:text-sm text-slate-400 leading-relaxed max-w-[34ch]">
              B.Tech CSE student at Techno Main Salt Lake, Full-Stack Developer, AI Enthusiast &amp; Founder of The Ornen Creature.
            </p>

            <div className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-amber-400 shrink-0" />
              <span>Kolkata, West Bengal · India (IST)</span>
            </div>
          </div>

          {/* Column 2: Direct Contact (3 cols on desktop) */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-[11px] font-mono uppercase tracking-[0.2em] font-semibold text-white">
              Direct Contact
            </h3>
            <ul className="space-y-3 text-[13.5px]">
              <li>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-slate-200 hover:text-emerald-300 transition-colors"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/12 border border-emerald-500/30 text-emerald-400">
                    <WhatsappIcon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 leading-tight">
                    <div className="tabular-nums font-medium">{WHATSAPP_DISPLAY}</div>
                    <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-400/80 mt-0.5">
                      WhatsApp
                    </div>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex items-center gap-2.5 text-slate-200 hover:text-amber-300 transition-colors"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-amber-300">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span className="break-all sm:break-normal font-medium">{EMAIL}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${PHONE.replace(/-/g, '')}`}
                  className="inline-flex items-center gap-2.5 text-slate-200 hover:text-sky-300 transition-colors"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-sky-300">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span className="tabular-nums font-medium">{PHONE}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Mobile 2-col wrapper for Projects + Quick Links; dissolves into grid on desktop */}
          <div className="grid grid-cols-2 gap-6 md:col-span-2 lg:col-span-5 lg:grid-cols-5 lg:gap-10">
            {/* Column 3: Featured Projects (3 cols within 5 on desktop) */}
            <div className="lg:col-span-3 space-y-3.5">
              <h3 className="text-[11px] font-mono uppercase tracking-[0.2em] font-semibold text-white">
                Projects
              </h3>
              <ul className="space-y-2.5 text-[13.5px]">
                {featuredProjects.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-60 shrink-0" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Quick Navigation & Resume (2 cols within 5 on desktop) */}
            <div className="lg:col-span-2 flex flex-col justify-between gap-5">
              <div className="space-y-3.5">
                <h3 className="text-[11px] font-mono uppercase tracking-[0.2em] font-semibold text-white">
                  Navigate
                </h3>
                <ul className="space-y-2.5 text-[13.5px]">
                  {navLinks.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        className="text-slate-400 hover:text-white transition-colors"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="/resume.pdf"
                download="Sudip-Seth-CV.pdf"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-white text-[#07090f] px-4 py-2 text-xs font-semibold transition-transform hover:-translate-y-0.5 whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5 shrink-0" />
                <span>Resume</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar: Social icons · Copyright · Back to top */}
        <div className="pt-7 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5">
            {profileLinks.map((soc) => {
              const Icon = soc.icon;
              return (
                <a
                  key={soc.name}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={soc.name}
                  title={soc.name}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 border border-white/12 text-slate-300 hover:text-white hover:border-white/35 hover:bg-white/10 transition-colors"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>

          <p className="text-[11.5px] font-mono text-slate-500 text-center order-3 md:order-2">
            © {new Date().getFullYear()} Sudip Seth · Crafted with Next.js, Three.js &amp; Framer Motion
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-mono text-slate-200 hover:text-white hover:border-white/35 transition-colors cursor-pointer order-2 md:order-3"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
