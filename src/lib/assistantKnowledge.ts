export interface AssistantAction {
  label: string;
  type: 'section' | 'download' | 'link';
  target: string;
}

export interface AssistantReply {
  text: string;
  actions?: AssistantAction[];
  suggestions?: string[];
}

interface KnowledgeEntry {
  id: string;
  keywords: string[];
  phrases?: string[];
  weight?: number;
  reply: AssistantReply;
}

export const PORTFOLIO_PROFILE = {
  name: 'Sudip Seth',
  email: 'sudipseth416@gmail.com',
  phone: '+91-7439757068',
  whatsapp: '+91 93300 19587',
  whatsappUrl: 'https://wa.me/919330019587',
  githubUrl: 'https://github.com/sudipseth416-cmyk',
  linkedinUrl: 'https://www.linkedin.com/in/sudip-seth-491066325',
  instagramUrl: 'https://www.instagram.com/soft_glitch_2007?evlk=MXQzd3J3MmFrMGMweg==',
  xUrl: 'https://x.com/sudip74397',
  agencyUrl: 'https://ornen-com.vercel.app/',
  resumeUrl: '/resume.pdf',
};

export const INITIAL_PRESETS = [
  'Show me all projects',
  'Hackathons & awards',
  'Skills & tech stack',
  'Experience & roles',
  'About & education',
  'How to contact Sudip',
];

const KNOWLEDGE_BASE: KnowledgeEntry[] = [
  // Specific projects
  {
    id: 'proj-briefready',
    keywords: ['briefready', 'brief', 'citation-lock', 'citation'],
    phrases: ['project brief', 'client studio', 'flagship project'],
    weight: 3,
    reply: {
      text:
        "**BriefReady** is Sudip's flagship **AI / ML** project — turning raw client requests into zero-assumption project briefs.\n" +
        '- **Key Features**: Citation-Lock evidence auditing, blind-spot rubrics, guided Client Studio intake, AI analysis (Gemini / OpenAI + structured fallback), email handoff, workspace messaging, and PDF export.\n' +
        '- **Requirements**: Auto-grouped as Confirmed, Ambiguous, Missing, and Suggested.\n' +
        '- **Stack**: Next.js, Supabase, Gemini / OpenAI, PDF Export.\n' +
        '- **Links**: [Live App](https://briefready-wine.vercel.app) · [GitHub Repo](https://github.com/sudipseth416-cmyk/briefready)\n' +
        '_Tip: Use "Explore demo workspace" on the sign-in screen to test sample data without signing up._',
      actions: [
        { label: 'Live App', type: 'link', target: 'https://briefready-wine.vercel.app' },
        { label: 'Open Projects', type: 'section', target: 'projects' },
      ],
      suggestions: ['Show me all projects', 'Tell me about DawaSetu', 'Skills & tech stack'],
    },
  },
  {
    id: 'proj-dawasetu',
    keywords: ['dawasetu', 'dawa', 'medicine', 'chemist', 'aushadhi', 'pharmacy'],
    phrases: ['jan aushadhi', 'split routing', 'medicine lookup'],
    weight: 3,
    reply: {
      text:
        "**DawaSetu** is a hyperlocal medicine lookup & reservation layer for independent chemists and Jan Aushadhi Kendras.\n" +
        '- **Built At**: **Founders\' House 2026** (72+ hr residential startup sprint in Kolkata) with Team BLOOD-Z — **Top 4 Finalist** (selected among Top 11 nationwide).\n' +
        '- **Features**: Zero-POS chemist pings, salt-level generic matching, 2-shop split routing, and travel-timed holds.\n' +
        '- **Links**: [Live App](https://dawasetu-7dvq.onrender.com/) · [GitHub Repo](https://github.com/michaelannipaul/DawaSetu)',
      actions: [
        { label: 'Live App', type: 'link', target: 'https://dawasetu-7dvq.onrender.com/' },
        { label: 'Open Achievements', type: 'section', target: 'achievements' },
      ],
      suggestions: ['Tell me about Swasthya Setu', 'Hackathons & awards'],
    },
  },
  {
    id: 'proj-swasthya',
    keywords: ['swasthya', 'swasthyasetu', 'health', 'healthcare', 'medical', 'patient', 'doctor'],
    phrases: ['swasthya setu', 'health tech', 'medical records'],
    weight: 3,
    reply: {
      text:
        "**Swasthya Setu** is a mobile-first **Healthcare Platform** helping patients keep medical records, lab reports, medicines, and visit history in one vault.\n" +
        '- **Features**: Role-based workspaces, consent-managed doctor access, and private document uploads.\n' +
        '- **Stack**: HealthTech, Role-Based Auth, Private Uploads, Mobile-First.\n' +
        '- **Links**: [Live App](https://swasthya-setu-sih-71f5.vercel.app) · [GitHub Repo](https://github.com/indranil-noobie/Swasthya-Setu)\n' +
        '\nSudip is also actively building healthcare tech prototypes like **DawaSetu**, **RapidAid**, and **PulseBridge**.',
      actions: [
        { label: 'Live App', type: 'link', target: 'https://swasthya-setu-sih-71f5.vercel.app' },
        { label: 'Open Projects', type: 'section', target: 'projects' },
      ],
      suggestions: ['Tell me about DawaSetu', 'Hackathons & awards'],
    },
  },
  {
    id: 'proj-cropcare',
    keywords: ['cropcare', 'crop', 'plant', 'disease', 'farmer', 'agtech', 'agriculture'],
    weight: 3,
    reply: {
      text:
        "**CropCare** is an **AgTech AI** web app that helps farmers diagnose plant diseases from a crop photo.\n" +
        '- **Features**: Instant AI image-based disease diagnosis, actionable treatment suggestions, built-in expert chat assistance, and voice call support.\n' +
        '- **Links**: [Live App](https://cropcare1.vercel.app) · [GitHub Repo](https://github.com/sudipseth416-cmyk/cropcare.1)',
      actions: [
        { label: 'Live App', type: 'link', target: 'https://cropcare1.vercel.app' },
        { label: 'Open Projects', type: 'section', target: 'projects' },
      ],
      suggestions: ['Show me all projects', 'Tell me about BriefReady'],
    },
  },
  {
    id: 'proj-umangon',
    keywords: ['umangon', 'puja', 'durga', 'pandal', 'bengali', 'kolkata', 'route'],
    phrases: ['durga puja', 'pandal hopping'],
    weight: 3,
    reply: {
      text:
        "**Umangon (উমাঙ্গন)** — _\"তোমার পুজো, তোমার পথ।\"_\n" +
        "A free bilingual (**Bengali & English**) web app for Kolkata's Durga Puja pandal-hopping.\n" +
        '- **Features**: Discover pandals, plan custom routes, and share live location with friends & family.\n' +
        '- **Milestone**: Crossed **60+ users** and **50+ registrations**!\n' +
        '- **Links**: [Live App](https://umangon.web.app/) · [Watch Demo](https://www.youtube.com/watch?v=Y5Wp34Bqu7I&feature=youtu.be)',
      actions: [
        { label: 'Live App', type: 'link', target: 'https://umangon.web.app/' },
        { label: 'Open Projects', type: 'section', target: 'projects' },
      ],
      suggestions: ['Show me all projects', 'Tell me about TypeKaro'],
    },
  },
  {
    id: 'proj-snooze',
    keywords: ['snooze', 'criminal', 'game', 'mystery', 'morning'],
    phrases: ['snooze criminal', 'browser game'],
    weight: 3,
    reply: {
      text:
        "**Snooze Criminal** is a playful morning-mystery browser game about waking up late.\n" +
        '- **Gameplay**: Race through chores, reach college by 11:00 AM, and solve who keeps ruining your mornings.\n' +
        '- **Stack**: Browser Game, JavaScript, Interactive UI.\n' +
        '- **Links**: [Play Live](http://www.snoozecriminal.dev/) · [GitHub Repo](https://github.com/sudipseth416-cmyk/Snooze_Criminal)',
      actions: [
        { label: 'Play Live', type: 'link', target: 'http://www.snoozecriminal.dev/' },
        { label: 'Open Projects', type: 'section', target: 'projects' },
      ],
      suggestions: ['Show me all projects', 'Tell me about Umangon'],
    },
  },
  {
    id: 'proj-typekaro',
    keywords: ['typekaro', 'typing', 'wpm', 'speed', 'keyboard'],
    weight: 3,
    reply: {
      text:
        "**TypeKaro** is a fast, distraction-free speed typing web app built with **React + Vite + Oxlint**.\n" +
        '- **Features**: Live WPM tracking, instant accuracy feedback, and focused practice sessions.\n' +
        '- **Links**: [Live App](https://typekaro.vercel.app) · [GitHub Repo](https://github.com/sudipseth416-cmyk/TypeKaro)',
      actions: [
        { label: 'Live App', type: 'link', target: 'https://typekaro.vercel.app' },
        { label: 'Open Projects', type: 'section', target: 'projects' },
      ],
      suggestions: ['Show me all projects', 'Skills & tech stack'],
    },
  },
  {
    id: 'proj-cafe',
    keywords: ['cafe', 'adda', 'chakhor', 'coutume', 'restaurant', 'seo'],
    phrases: ['cafe adda', 'cha khor', 'cafe coutume'],
    weight: 3,
    reply: {
      text:
        "**Cafe Adda** is a freelance client website & SEO build delivered through Sudip's agency, **The Ornen Creature**.\n" +
        '- **Impact**: Engineered digital presence and on-page SEO to attract real-world customers.\n' +
        '- **Live Sites**: [Cafe Adda](https://thecafeadda.in) · [Cha Khor](https://cha-khor.vercel.app) · [Cafe Coutume](https://cafe-coutume.vercel.app)\n' +
        '- **Agency & Code**: [The Ornen Creature](https://ornen-com.vercel.app/) · [GitHub Repo](https://github.com/sudipseth416-cmyk/cafe-adda)',
      actions: [
        { label: 'Visit Agency', type: 'link', target: 'https://ornen-com.vercel.app/' },
        { label: 'Open Projects', type: 'section', target: 'projects' },
      ],
      suggestions: ['Tell me about The Ornen Creature', 'Show me all projects'],
    },
  },
  {
    id: 'proj-pulsebridge',
    keywords: ['pulsebridge', 'blood-z', 'bloodz', 'rapidaid', 'hackheal', 'ambulance', 'sos'],
    phrases: ['pulse bridge', 'rapid aid', 'team blood-z', 'emergency coordination'],
    weight: 3,
    reply: {
      text:
        "Two acclaimed emergency healthcare hackathon builds by Sudip:\n" +
        '- **PulseBridge (Team BLOOD-Z)**: Connecting every emergency to the right care — **National Finalist** at **Hackyard Build 2026 (IIT Guwahati)**, **Top 16 Finalist** at **LaunchX 2026 (Jadavpur University)**, and pitched at **THE ESCAPE 2026 (TIU)**.\n' +
        '- **RapidAid (Team HackHeal)**: AI-powered emergency coordination (one-tap SOS, live ambulance tracking, AI first-aid) — won **Best UI Award** at **CyphersNova Innovation Hackathon \'26** ([GitHub](https://lnkd.in/g-3etGks)).',
      actions: [{ label: 'Open Achievements', type: 'section', target: 'achievements' }],
      suggestions: ['Hackathons & awards', 'Tell me about DawaSetu'],
    },
  },

  // Specific experiences & programs
  {
    id: 'exp-ornen',
    keywords: ['ornen', 'agency', 'freelance', 'freelancing', 'client', 'clients', 'founder', 'startup'],
    phrases: ['ornen creature', 'the ornen creature'],
    weight: 3,
    reply: {
      text:
        "**The Ornen Creature** is Sudip's freelancing & web solutions agency (Founder · Ongoing).\n" +
        '- **Impact**: Served **5+ clients** with custom websites, branding, and on-page SEO (including [Cafe Adda](https://thecafeadda.in), [Cha Khor](https://cha-khor.vercel.app), and [Cafe Coutume](https://cafe-coutume.vercel.app)).\n' +
        '- **Reputation**: Consistent positive client feedback for reliable delivery and design quality.\n' +
        '- **Website**: [ornen-com.vercel.app](https://ornen-com.vercel.app/)',
      actions: [
        { label: 'Visit Agency', type: 'link', target: 'https://ornen-com.vercel.app/' },
        { label: 'Open Experience', type: 'section', target: 'experience' },
      ],
      suggestions: ['How to contact Sudip', 'Show me all projects'],
    },
  },
  {
    id: 'exp-ambassador',
    keywords: ['gemini', 'google', 'ambassador', 'gid', 'iitb', 'bombay', 'ecell', 'e-cell'],
    phrases: ['gemini student ambassador', 'campus ambassador', 'iit bombay'],
    weight: 3,
    reply: {
      text:
        'Sudip currently holds **two prestigious campus ambassador roles**:\n' +
        '- **Gemini Student Ambassador** — Google Student Ambassador Program 2026 (`GID-12769`, Aug 2026 – Present): Leading campus AI innovation, workshops & developer community programs.\n' +
        '- **Campus Ambassador — E-Cell, IIT Bombay** (Jun 2026 – Present): Driving outreach, event awareness, and entrepreneurship initiatives (offer letter issued 29 June 2026).',
      actions: [{ label: 'Open Experience', type: 'section', target: 'experience' }],
      suggestions: ['Hackathons & awards', 'Open source programs'],
    },
  },
  {
    id: 'exp-opensource',
    keywords: ['opensource', 'gssoc', 'ssoc', 'nsoc', 'girlscript', 'contributor', 'pr'],
    phrases: ['open source', 'pull request', 'social summer', 'girlscript summer'],
    weight: 3,
    reply: {
      text:
        'Sudip is an active **Open Source Contributor (2026)** across **3 verified programs**:\n' +
        '- **GSSoC 2026** — GirlScript Summer of Code (GS Labs, GirlScript Foundation)\n' +
        '- **SSoC Season 5** — Social Summer of Code (Verified Contributor, `@sudipseth416-cmyk`)\n' +
        '- **NSoC** — Tech Contributor shipping fixes and feature improvements',
      actions: [
        { label: 'Open Experience', type: 'section', target: 'experience' },
        { label: 'GitHub Profile', type: 'link', target: PORTFOLIO_PROFILE.githubUrl },
      ],
      suggestions: ['Experience & roles', 'Skills & tech stack'],
    },
  },
  {
    id: 'exp-yoga',
    keywords: ['yoga', 'mentor', 'fitness', 'medalist', 'medal', 'silver', 'bengal', 'nmmse', 'scholarship', 'sport'],
    phrases: ['bengal champion', 'yoga teacher', 'students mentored'],
    weight: 3,
    reply: {
      text:
        'Beyond code, Sudip brings serious discipline & wellness leadership:\n' +
        '- **Yoga Teacher & Mentor (2023 – Present)**: Mentoring **70+ students** in fitness, focus & consistency.\n' +
        '- **National-Level Silver Medalist** in competitive Yoga.\n' +
        '- **3× Bengal Champion** in Yoga.\n' +
        '- **NMMSE Govt. Scholarship** recipient.',
      actions: [{ label: 'Open Experience', type: 'section', target: 'experience' }],
      suggestions: ['About & education', 'Hackathons & awards'],
    },
  },

  // Broad sections
  {
    id: 'projects-all',
    keywords: ['project', 'projects', 'app', 'apps', 'build', 'built', 'work', 'demo', 'showcase'],
    phrases: ['what has he built', 'show projects', 'all projects', 'built work'],
    weight: 2,
    reply: {
      text:
        'Sudip has shipped **8 featured projects** across AI/ML, Full-Stack & Web Apps:\n' +
        '- **BriefReady** (Flagship · AI/ML) — Zero-assumption project briefs w/ Citation-Lock\n' +
        '- **DawaSetu** (Top 4 · HealthTech AI) — Hyperlocal medicine lookup & routing\n' +
        '- **Swasthya Setu** (Full-Stack · HealthTech) — Consent-based medical records vault\n' +
        '- **CropCare** (AgTech AI) — Plant disease diagnosis from photos\n' +
        '- **Umangon** (60+ Users · Web App) — Bilingual Kolkata Durga Puja route planner\n' +
        '- **Snooze Criminal** (Web Game) — Morning mystery browser game\n' +
        '- **TypeKaro** (Web App) — React + Vite speed typing trainer\n' +
        '- **Cafe Adda** (Agency Client) — Freelance cafe site & SEO\n' +
        '\nAsk me about any project by name for links and deep details!',
      actions: [{ label: 'Open Projects', type: 'section', target: 'projects' }],
      suggestions: ['Tell me about BriefReady', 'Tell me about DawaSetu', 'Tell me about Umangon'],
    },
  },
  {
    id: 'achievements',
    keywords: [
      'achievement',
      'achievements',
      'award',
      'awards',
      'honor',
      'honors',
      'hackathon',
      'hackathons',
      'sih',
      'stratix',
      'prodx',
      'mycity',
      'cyphersnova',
      'hackyard',
      'iitg',
      'guwahati',
      'launchx',
      'jadavpur',
      'escape',
      'founders',
      'trophy',
      'winner',
      'finalist',
      'cert',
      'certificate',
      'competition',
    ],
    phrases: ['smart india hackathon', 'second runner up', 'best ui', 'founders house', 'top 4', 'top 16'],
    weight: 2,
    reply: {
      text:
        'Highlights from Sudip\'s **11 honors & achievements**:\n' +
        '- **SIH 2026 (Team STRATIX)** — Team Leader, officially nominated by Techno Main Salt Lake\n' +
        '- **MyCity Hackathon 1 (PRODX)** — **Second Runner-Up (3rd Place, Solo)**\n' +
        '- **CyphersNova \'26 (RapidAid)** — **Best UI Award** (12-hr hackathon, Team HackHeal)\n' +
        '- **Founders\' House 2026 (DawaSetu)** — **Top 4 Finalist** (72+ hr startup sprint, Top 11 selected nationwide)\n' +
        '- **Hackyard Build 2026 · IIT Guwahati (PulseBridge)** — **National In-Person Finalist**\n' +
        '- **LaunchX 2026 · Jadavpur Univ. (PulseBridge)** — **Top 16 Finalist**\n' +
        '- **THE ESCAPE 2026 · TIU (PulseBridge)** — Idea to AI Startup Pitching Round\n' +
        '- Plus **Gemini Student Ambassador**, **E-Cell IIT Bombay CA**, **3 Open Source Programs**, **National Yoga Silver Medalist (3× Bengal Champion)** & **NMMSE Scholar**.',
      actions: [{ label: 'Open Achievements', type: 'section', target: 'achievements' }],
      suggestions: ['Tell me about PulseBridge', 'Experience & roles', 'About & education'],
    },
  },
  {
    id: 'experience-all',
    keywords: ['experience', 'role', 'roles', 'timeline', 'career', 'leadership', 'internship', 'intern'],
    phrases: ['work experience', 'current roles', 'what does he do'],
    weight: 2,
    reply: {
      text:
        'Sudip\'s current **experience & leadership timeline**:\n' +
        '- **B.Tech CSE Student** · Techno Main Salt Lake (`Oct 2025 – Present`, SGPA **8.46**)\n' +
        '- **Founder — The Ornen Creature** · Freelancing & Web Solutions Agency (5+ clients)\n' +
        '- **Open Source Contributor (2026)** · GSSoC \'26, SSoC Season 5 & NSoC\n' +
        '- **Gemini Student Ambassador** · Google (`GID-12769`, Aug 2026 – Present)\n' +
        '- **Campus Ambassador** · E-Cell, IIT Bombay (Jun 2026 – Present)\n' +
        '- **Yoga Teacher & Mentor** · 70+ students, National Silver Medalist & 3× Bengal Champion',
      actions: [{ label: 'Open Experience', type: 'section', target: 'experience' }],
      suggestions: ['Tell me about The Ornen Creature', 'Open source programs', 'Ambassador roles'],
    },
  },
  {
    id: 'skills',
    keywords: [
      'skill',
      'skills',
      'stack',
      'tech',
      'technology',
      'language',
      'languages',
      'python',
      'javascript',
      'typescript',
      'java',
      'c++',
      'sql',
      'html',
      'css',
      'react',
      'next',
      'nextjs',
      'node',
      'express',
      'flask',
      'firebase',
      'supabase',
      'dsa',
      'oop',
      'dbms',
      'os',
      'api',
      'git',
      'vscode',
      'tool',
      'tools',
      'framework',
      'frameworks',
      'code',
      'coding',
    ],
    phrases: ['tech stack', 'soft skills', 'programming languages', 'cs fundamentals'],
    weight: 2,
    reply: {
      text:
        'Sudip\'s **19-skill Technical Stack**:\n' +
        '- **Languages**: Python, JavaScript, TypeScript, Java, C / C++, SQL, HTML5 & CSS3\n' +
        '- **Frameworks & Platforms**: React, Next.js (App Router & SSR), Node.js & Express, Flask, Firebase *(plus Supabase in projects)*\n' +
        '- **CS Fundamentals**: DSA, OOP & System Design, DBMS & Operating Systems, RESTful API Design\n' +
        '- **Tools**: Git, GitHub (PR & GSSoC workflows), VS Code\n' +
        '- **Exploring**: Full-Stack Dev, Deep Learning, Agentic AI & Healthcare Tech\n' +
        '- **Soft Skills**: Problem Solving, Agile Collaboration, Team Leadership, Technical Communication & Adaptability',
      actions: [{ label: 'Open Skills', type: 'section', target: 'skills' }],
      suggestions: ['Show me all projects', 'About & education', 'Download resume'],
    },
  },
  {
    id: 'about',
    keywords: [
      'about',
      'bio',
      'who',
      'education',
      'study',
      'studying',
      'college',
      'degree',
      'techno',
      'tmsl',
      'btech',
      'cse',
      'sgpa',
      'gpa',
      'cgpa',
      'marks',
      'percentage',
      'school',
      'garalgacha',
      'chamrail',
      'location',
      'city',
      'where',
      'india',
      'exploring',
    ],
    phrases: ['who is sudip', 'tell me about sudip', 'where does he study', 'what is his sgpa'],
    weight: 2,
    reply: {
      text:
        '**Sudip Seth** is a **2nd-year B.Tech (CSE)** student based in **Kolkata, West Bengal (IST)** — open to internships & collaborations.\n' +
        '- **B.Tech CSE**: Techno Main Salt Lake, Kolkata (`Oct 2025 – Present`) · **SGPA: 8.46**\n' +
        '- **Class XII (WBCHSE)**: Garalgacha High School (`2023 – 2025`) · **90.8%**\n' +
        '- **Class X (WBBSE)**: Chamrail High School (`2023`) · **92.8%**\n' +
        '- **Focus**: Full-Stack Development, Deep Learning, Agentic AI & Healthcare Tech.\n' +
        '- **Snapshot**: 8+ built projects · 11 honors & milestones · 70+ students mentored in Yoga.',
      actions: [
        { label: 'Open About', type: 'section', target: 'about' },
        { label: 'Download Resume', type: 'download', target: PORTFOLIO_PROFILE.resumeUrl },
      ],
      suggestions: ['Skills & tech stack', 'Hackathons & awards', 'How to contact Sudip'],
    },
  },
  {
    id: 'resume',
    keywords: ['resume', 'cv', 'pdf', 'download'],
    weight: 3,
    reply: {
      text:
        "You can grab Sudip's latest resume directly here: [Download Sudip-Seth-CV.pdf](/resume.pdf) — or click the button below to save it right away!",
      actions: [
        { label: 'Download Resume', type: 'download', target: PORTFOLIO_PROFILE.resumeUrl },
        { label: 'Open About', type: 'section', target: 'about' },
      ],
      suggestions: ['Experience & roles', 'How to contact Sudip'],
    },
  },
  {
    id: 'contact',
    keywords: [
      'contact',
      'reach',
      'email',
      'mail',
      'phone',
      'number',
      'call',
      'whatsapp',
      'linkedin',
      'github',
      'instagram',
      'insta',
      'twitter',
      'hire',
      'collab',
      'collaborate',
      'connect',
      'social',
      'socials',
      'message',
    ],
    phrases: ['get in touch', 'how to reach', 'contact info', 'work with'],
    weight: 2,
    reply: {
      text:
        'Connect directly with Sudip (Kolkata · IST):\n' +
        `- **Email**: [${PORTFOLIO_PROFILE.email}](mailto:${PORTFOLIO_PROFILE.email})\n` +
        `- **WhatsApp**: [${PORTFOLIO_PROFILE.whatsapp}](${PORTFOLIO_PROFILE.whatsappUrl})\n` +
        `- **Phone**: [${PORTFOLIO_PROFILE.phone}](tel:+917439757068)\n` +
        `- **GitHub**: [@sudipseth416-cmyk](${PORTFOLIO_PROFILE.githubUrl})\n` +
        `- **LinkedIn**: [Sudip Seth](${PORTFOLIO_PROFILE.linkedinUrl})\n` +
        `- **Instagram**: [@soft_glitch_2007](${PORTFOLIO_PROFILE.instagramUrl})\n` +
        `- **X (Twitter)**: [@sudip74397](${PORTFOLIO_PROFILE.xUrl})\n` +
        '\nYou can also pull the interactive **Lamp** in the Contact section to compose a message!',
      actions: [
        { label: 'Open Contact', type: 'section', target: 'contact' },
        { label: 'WhatsApp', type: 'link', target: PORTFOLIO_PROFILE.whatsappUrl },
      ],
      suggestions: ['Download resume', 'Show me all projects'],
    },
  },
  {
    id: 'meta-site',
    keywords: ['baba', 'assistant', 'bot', 'portfolio', 'website', 'site', 'shortcut', 'command', 'palette', 'threejs', 'framer', 'gsap', 'lenis'],
    phrases: ['who are you', 'what is this site', 'how was this built', 'built with'],
    weight: 2,
    reply: {
      text:
        "Namaste! I'm **Tech Baba** — Sudip's wise virtual portfolio guide. 🙏\n" +
        'This portfolio is crafted with **Next.js 16**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Three.js**, **Framer Motion**, **GSAP**, and **Lenis** smooth scrolling.\n' +
        '- Pro tip: Press **⌘K / Ctrl+K** anytime to open the Command Palette, or ask me to jump to any section!',
      suggestions: ['Show me all projects', 'Hackathons & awards', 'About & education'],
    },
  },
  {
    id: 'thanks',
    keywords: ['thanks', 'thank', 'ty', 'awesome', 'cool', 'great', 'nice', 'bye', 'goodbye'],
    phrases: ['thank you', 'see you'],
    weight: 1,
    reply: {
      text:
        'You\'re very welcome! May your builds always compile on the first try. ✨\nAsk anytime if you want to inspect another project, achievement, or reach out to Sudip.',
      actions: [{ label: 'Open Contact', type: 'section', target: 'contact' }],
      suggestions: ['Show me all projects', 'How to contact Sudip'],
    },
  },
];

export function getBabaResponse(rawQuery: string): AssistantReply {
  const q = rawQuery.toLowerCase().trim();
  if (!q) {
    return {
      text: 'Speak your curiosity, friend! Ask me about Sudip\'s projects, hackathons, skills, experience, or how to reach him.',
      suggestions: INITIAL_PRESETS.slice(0, 4),
    };
  }

  // Handle pure greetings before scoring
  if (/^(hi|hello|hey|namaste|sup|yo|hii+|hola|good\s*(morning|afternoon|evening))[\s!.?]*$/.test(q)) {
    return {
      text:
        "Namaste! 🙏 I'm **Tech Baba**, Sudip's portfolio guide. Ask me anything about his **8 projects**, **11 achievements**, **skills**, **ambassador roles**, **The Ornen Creature agency**, or **contact details**!",
      suggestions: ['Show me all projects', 'Hackathons & awards', 'Skills & tech stack', 'How to contact Sudip'],
    };
  }

  const tokens = q.replace(/[^a-z0-9+'#\s-]/g, ' ').split(/\s+/).filter(Boolean);
  let bestEntry: KnowledgeEntry | null = null;
  let bestScore = 0;

  for (const entry of KNOWLEDGE_BASE) {
    let score = 0;
    const weight = entry.weight ?? 1;

    if (entry.phrases) {
      for (const phrase of entry.phrases) {
        if (q.includes(phrase)) {
          score += 5 * weight;
        }
      }
    }

    for (const kw of entry.keywords) {
      if (tokens.includes(kw)) {
        score += 3 * weight;
      } else if (kw.length >= 4 && q.includes(kw)) {
        score += 1.5 * weight;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestEntry = entry;
    }
  }

  if (bestEntry && bestScore >= 2) {
    return bestEntry.reply;
  }

  return {
    text:
      "Hmm, my digital crystal ball is a little misty on that one! Try asking about Sudip's **projects** (like BriefReady, DawaSetu, Umangon), **hackathons & awards**, **skills**, **experience & roles**, **education**, **resume**, or **contact info**.",
    suggestions: INITIAL_PRESETS.slice(0, 4),
  };
}
