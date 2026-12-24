/*
  Every public, non-fork repository on github.com/Rishi9322, written up as a
  one-line pitch, plus the automations that have no repo at all. `caseStudy`
  points at the /work slug when a project has a full write-up — those cards
  send readers to the case study instead.
*/

export type Project = {
  name: string;
  repo?: string; // absent for no-code / hosted automations
  panelNote?: string; // overrides the fallback panel caption when there is no image
  liveLabel?: string; // overrides the "Live site" link text
  live?: string;
  caseStudy?: string; // slug under /work
  image?: string; // screenshot under /public/projects
  imageAlt?: string;
  blurb: string;
  stack: string[];
  year: string;
};

export type ProjectGroup = {
  id: string;
  title: string;
  note: string;
  projects: Project[];
};

export const projectGroups: ProjectGroup[] = [
  {
    id: "latest",
    title: "Latest builds",
    note: "The newest things I've shipped, straight from the live sites.",
    projects: [
      {
        name: "Millet Mama Autopilot",
        image: "/projects/millet-mama.webp",
        imageAlt: "The Millet Mama brand site: 'Crunchy millet snacks, tiffin-ready.' beside an illustrated grandmother holding Ragi Chips, Jowar Puffs and Bajra Cookies.",
        repo: "https://github.com/Rishi9322/millet-mama-autopilot",
        live: "https://millet-mama-autopilot.vercel.app/site",
        blurb:
          "Marketing autopilot for a Pune snack brand. Gemini drafts a post per channel, a deterministic checker enforces the brand rules, and a cron worker publishes to Telegram, Discord and a Resend newsletter on schedule. Ships with a brand site, cookieless funnel analytics and per-post attribution.",
        stack: ["Next.js", "Gemini", "Postgres", "Resend"],
        year: "2026",
      },
      {
        name: "SafeRoute",
        image: "/projects/saferoute.webp",
        imageAlt: "The SafeRoute homepage: 'Smarter paths. Brighter nights.' with Find help near me and Plan a route buttons beside an example route card showing nearby hospital, police station and pharmacy.",
        live: "https://saferoute-blue-pi.vercel.app/web/",
        blurb:
          "Built for CityPulse at HackAMatch 1.0: how long it takes to reach a police station or hospital on foot, by bike or by car in Mumbai, Delhi and Bengaluru, and how far that answer can be trusted given gaps in OpenStreetMap. Route alternatives get a support score, and a planner grid flags areas to verify first. Location never leaves the browser.",
        stack: ["Python", "OSMnx", "MapLibre", "JavaScript"],
        year: "2026",
      },
      {
        name: "Sentinel IFM Website",
        image: "/projects/sentinel-ifm.webp",
        imageAlt: "The Sentinel IFM homepage: 'We run the site. You run the business.' with a Request a quote button.",
        repo: "https://github.com/Rishi9322/SNSS-NEW-WEBSITE",
        live: "https://snss-new-website.vercel.app",
        blurb:
          "Marketing site for an integrated facilities-management company working across Mumbai, Pune, Ahmedabad and Bhopal. Vite and React, with a Labour Law Assist chat served from a Vercel function.",
        stack: ["React", "Vite", "TypeScript", "Tailwind"],
        year: "2026",
      },
      {
        name: "Net Take-Home Calculator",
        image: "/projects/net-take-home.webp",
        imageAlt: "A daily-wage slip for Gujarat showing earnings, PF, ESIC and professional tax deductions and the net take-home figure.",
        repo: "https://github.com/Rishi9322/net-take-home-calculator",
        live: "https://net-take-home-calculator.vercel.app",
        blurb:
          "A daily-wage slip for Gujarat. Change any figure and the slip updates: PF, ESIC and professional tax with editable assumptions, plus the employer's cost to company.",
        stack: ["HTML", "JavaScript"],
        year: "2026",
      },
      {
        name: "FinRatio CMA",
        image: "/projects/finratio-cma.webp",
        imageAlt: "The FinRatio landing page: lender-ready credit analysis in minutes, built on the RBI CMA ratio set.",
        repo: "https://github.com/Rishi9322/FinrationFig",
        live: "https://finration-fig.vercel.app",
        blurb:
          "Credit analysis for loan consultants, CAs and credit teams: upload statements and get an RBI CMA-format analysis with risk flags and a credit memo. Invite-only, role-based, with twelve ratio calculators.",
        stack: ["React", "TypeScript", "Supabase"],
        year: "2026",
      },
    ],
  },
  {
    id: "ai",
    title: "AI & machine learning",
    note: "Models trained, evaluated, and put behind a real interface.",
    projects: [
      {
        name: "VedaAI Assessment",
        repo: "https://github.com/Rishi9322/veda-ai",
        blurb:
          "A teacher uploads a printed question paper and a handwritten answer sheet; Gemini extracts and maps each answer to its question, then highlights the exact region of the sheet that answers it.",
        stack: ["Next.js", "Gemini", "TypeScript"],
        year: "2026",
      },
      {
        name: "DentSeg / OralVisionX",
        image: "/projects/dentseg.webp",
        imageAlt:
          "Validation Dice curves comparing the baseline, CLAHE, and two seed runs across 40 training epochs.",
        repo: "https://github.com/Rishi9322/DentSeg",
        caseStudy: "dentseg",
        blurb:
          "Tooth-region segmentation research pipeline plus a FastAPI + Next.js app serving real inference, AI-generated reports, and a human-reviewed feedback loop.",
        stack: ["PyTorch", "FastAPI", "Next.js"],
        year: "2026",
      },
      {
        name: "SentimentAI",
        image: "/projects/sentimentai.webp",
        imageAlt:
          "The SentimentAI dashboard homepage showing the fine-tuned FinBERT model and stocks tracked.",
        repo: "https://github.com/Rishi9322/sentimental-Aanalysis",
        live: "https://sentimental-aanalysis.onrender.com",
        caseStudy: "sentimentai",
        blurb:
          "A FinBERT model fine-tuned on Kaggle financial text, reading sentiment across NIFTY 50 and SENSEX news with live Alpha Vantage price charts.",
        stack: ["PyTorch", "Flask", "NLP"],
        year: "2026",
      },
      {
        name: "Fake News Detection",
        image: "/projects/fake-news.webp",
        imageAlt:
          "The Fake News Detection web app homepage.",
        repo: "https://github.com/Rishi9322/fake_news",
        live: "https://fake-news-green.vercel.app",
        blurb:
          "NLP classifier and OpenRouter LLM check that score news articles for authenticity, wrapped in a cinematic storytelling UI.",
        stack: ["Python", "scikit-learn", "Flask"],
        year: "2026",
      },
      {
        name: "Traffic Data Analyzer",
        repo: "https://github.com/Rishi9322/AnaaaAAAAAA",
        blurb:
          "Streamlit tool that reads traffic CSVs and returns AI insights — best posting windows, budget recommendations, and cross-file comparisons.",
        stack: ["Streamlit", "OpenRouter", "Pandas"],
        year: "2025",
      },
    ],
  },
  {
    id: "products",
    title: "Products & platforms",
    note: "Full-stack apps with auth, data, and a deploy pipeline behind them.",
    projects: [
      {
        name: "FinRatio",
        image: "/projects/finratio.webp",
        imageAlt:
          "The FinRatio landing page with its business-potential calculator call to action.",
        repo: "https://github.com/Rishi9322/finRatio",
        live: "https://fin-ratio.vercel.app",
        caseStudy: "finratio",
        blurb:
          "Financial ratio and credit analysis platform — email-OTP auth, gated DSCR and debt-equity calculators, AI insights, and PDF reports. Later rebuilt as a SaaS with JWT sessions, CSRF protection, and role-based feature gating.",
        stack: ["Next.js", "TypeScript", "Prisma"],
        year: "2026",
      },
      {
        name: "ExpenseTrack",
        image: "/projects/expensetrack.webp",
        imageAlt:
          "The ExpenseTrack landing page showing setup-time and active-vault statistics.",
        repo: "https://github.com/Rishi9322/m-mojo",
        live: "https://mmojo.vercel.app",
        caseStudy: "expensetrack",
        blurb:
          "Expense dashboard on React 19 and Turso with analytics charts, currency conversion, and a GitHub Actions pipeline that ships on every push to main.",
        stack: ["React 19", "Turso", "Chart.js"],
        year: "2026",
      },
      {
        name: "OSTAS",
        image: "/projects/ostas.webp",
        imageAlt:
          "The OSTAS sign-in screen beside its real-time crowd-sourced traffic alerts pitch.",
        repo: "https://github.com/Rishi9322/traffic",
        live: "https://traffic-one-woad.vercel.app",
        blurb:
          "Overcrowd Source Traffic Alert System — real-time, crowd-sourced traffic alerts for Indian commuters, backed by Turso SQLite.",
        stack: ["JavaScript", "Turso", "Vercel"],
        year: "2026",
      },
      {
        name: "Stu-Survey",
        repo: "https://github.com/Rishi9322/Stu-Survey",
        live: "https://stusurvey.freehosting.dev",
        blurb:
          "Student satisfaction survey system with AI-assisted response analysis, built on PHP and MySQL for a college rollout. A group project.",
        stack: ["PHP", "MySQL", "AI"],
        year: "2026",
      },
      {
        name: "Canteen CMS",
        repo: "https://github.com/Rishi9322/canteen_cms",
        blurb:
          "Second-year college brief to digitise the campus canteen — kept as a working PHP/MySQL base for inventory and ordering upgrades.",
        stack: ["PHP", "MySQL"],
        year: "2026",
      },
    ],
  },
  {
    id: "automation",
    title: "Automations & AI workflows",
    note: "Pipelines that run without me — triggered by real events, not a cron I babysit.",
    projects: [
      {
        name: "Booking Confirmation Agent",
        panelNote: "Live automation — runs on every booking",
        live: "https://cal.com/rishi-poddar-qcc99l/30min",
        liveLabel: "Trigger it — book a slot",
        blurb:
          "Cal.com booking fires an Activepieces flow: Cohere's command-r7b drafts the confirmation as strict JSON, a code step parses it, and Gmail sends it to the attendee — no template, no manual reply.",
        stack: ["Activepieces", "Cohere", "Cal.com", "Gmail API"],
        year: "2026",
      },
    ],
  },
  {
    id: "web",
    title: "Web & experiments",
    note: "Smaller front-end builds — the places I try an idea before it grows up.",
    projects: [
      {
        name: "Wallet App",
        repo: "https://github.com/Rishi9322/wallet-app",
        blurb:
          "Mobile wallet test task: card balance, daily points, and a transaction list with detail view, all driven by a local JSON file.",
        stack: ["React", "TypeScript", "Vite"],
        year: "2026",
      },
      {
        name: "Promtify",
        image: "/projects/promtify.webp",
        imageAlt:
          "The Promtify concept site imagining life in 2050.",
        repo: "https://github.com/Rishi9322/promtify",
        live: "https://promtify-pearl.vercel.app",
        blurb:
          "A prompt-generated concept site imagining life, study, and work in 2050 — a test of how far one prompt can carry a whole design.",
        stack: ["HTML", "CSS", "JavaScript"],
        year: "2025",
      },
      {
        name: "Landingg",
        image: "/projects/landingg.webp",
        imageAlt:
          "The Landingg static marketing landing page.",
        repo: "https://github.com/Rishi9322/Landingg",
        live: "https://landingg-one.vercel.app",
        blurb:
          "A static marketing landing page built to practise layout rhythm and responsive type without a framework.",
        stack: ["HTML", "CSS"],
        year: "2025",
      },
      {
        name: "Portfolio Site",
        image: "/projects/portfolio-site.webp",
        imageAlt:
          "The React portfolio template homepage with an animated introduction.",
        repo: "https://github.com/Rishi9322/portfolio-site",
        live: "https://rishi9322.github.io/portfolio-site/",
        blurb:
          "A customisable React portfolio template — projects and skills driven entirely by JSON, animated with Framer Motion.",
        stack: ["React", "Framer Motion"],
        year: "2025",
      },
      {
        name: "Landing Page",
        image: "/projects/landing-page.webp",
        imageAlt:
          "An early CSS-only landing page layout.",
        repo: "https://github.com/Rishi9322/landing-Page",
        live: "https://rishi9322.github.io/landing-Page/",
        blurb: "An early CSS-only landing page — first proper go at a design system of my own.",
        stack: ["HTML", "CSS"],
        year: "2025",
      },
      {
        name: "Basic Quiz",
        repo: "https://github.com/Rishi9322/Basic-Quiz",
        blurb:
          "Interactive multiple-choice quiz with instant feedback and score tracking, in plain HTML, CSS, and JavaScript.",
        stack: ["HTML", "CSS", "JavaScript"],
        year: "2025",
      },
      {
        name: "GCP Lab Scripts",
        repo: "https://github.com/Rishi9322/GCP-Lab-Scripts",
        blurb:
          "Shell scripts collected while working through Google Cloud Skills Boost labs — automation for the repetitive setup steps.",
        stack: ["Shell", "GCP"],
        year: "2026",
      },
    ],
  },
];

export const allProjects: Project[] = projectGroups.flatMap((g) => g.projects);
