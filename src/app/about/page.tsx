import type { Metadata } from "next";
import Link from "next/link";
import { ResumeLink } from "@/components/ResumeLink";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Rishi Poddar — software engineer and full-stack developer in Mumbai building AI-powered products with Next.js, Python, and Generative AI.",
};

const SKILLS = [
  {
    group: "Build",
    items: [
      "TypeScript / Next.js / React",
      "Python / Flask / FastAPI",
      "Node.js / Express",
      "PHP / MySQL / PostgreSQL",
      "Turso (libSQL) / Neo4j / MongoDB",
    ],
  },
  {
    group: "AI / ML",
    items: [
      "Generative AI / LLMs / RAG",
      "NLP / Scikit-learn",
      "OpenAI · Gemini · Vertex AI",
      "Prompt engineering",
      "Hugging Face",
    ],
  },
  {
    group: "Ship",
    items: [
      "Vercel / GCP / Docker",
      "GitHub Actions CI/CD",
      "PyTest / Jest",
      "REST APIs / Microservices",
      "Google Analytics",
    ],
  },
];

const EXPERIENCE = [
  {
    role: "Software Developer Intern",
    org: "SNSS Global",
    when: "Apr 2026 – present",
    note: "Full-stack modules, REST APIs, Gemini-powered workflow automation.",
  },
  {
    role: "Web Developer Intern",
    org: "Paranubhuti Foundation",
    when: "May – Aug 2025",
    note: "Rebuilt the org website; improved Lighthouse mobile performance for 500+ monthly visitors.",
  },
  {
    role: "Operations & Community Intern",
    org: "Crimailed (Founder’s Office)",
    when: "Jul – Nov 2025",
    note: "Cross-functional ops in an early-stage startup; +30% social engagement.",
  },
];

const CERTS = [
  "Machine Learning I — Columbia University",
  "Explore Generative AI with Vertex AI Gemini API — Google Cloud",
  "Prompt Design in Vertex AI — Google Cloud",
  "Neo4j Certified Professional — Neo4j",
  "Responsible Innovation and Trustworthy AI — SAS",
  "Google Analytics Individual Qualification — Google",
];

const FACTS = [
  ["Based in", "Mumbai, India"],
  ["Studying", "B.Sc. IT, Thakur College · May 2026"],
  ["Now", "Software Developer Intern, SNSS Global"],
  ["Won", "1st place, Jai Hind College tech competition"],
];

const sectionTitle = "display text-[clamp(2.75rem,7vw,6rem)] uppercase";

export default function AboutPage() {
  return (
    <div className="pb-24">
      <header className="wrap pt-14">
        <p className="meta text-accent">About</p>
        <h1 className="display mt-4 text-[clamp(3.25rem,10.5vw,10rem)] uppercase leading-[0.86]">
          I take things <span className="aside normal-case text-accent">all the way</span>
          <span className="text-accent">.</span>
        </h1>
      </header>

      <section className="wrap mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Fact sheet: stays in view while the story scrolls. */}
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <div
              aria-hidden="true"
              className="on-accent display flex aspect-4/3 items-end overflow-hidden rounded-md bg-accent p-5 text-[clamp(7rem,16vw,12rem)] leading-[0.75] text-background lg:aspect-3/4"
            >
              RP
            </div>
            <dl className="mt-8 divide-y divide-border border-y border-border">
              {FACTS.map(([k, v]) => (
                <div key={k} className="py-4">
                  <dt className="meta text-muted">{k}</dt>
                  <dd className="mt-1 text-lg font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <ResumeLink className="btn btn-solid">Download resume (PDF)</ResumeLink>
              <Link href="/contact" className="btn btn-line">
                Contact me
              </Link>
            </div>
          </div>
        </aside>

        <div className="flex max-w-2xl flex-col gap-7 font-serif text-xl leading-relaxed sm:text-[1.65rem] sm:leading-[1.5] lg:col-span-8">
          <p className="first-letter:float-left first-letter:mr-3 first-letter:font-[family-name:var(--font-display)] first-letter:text-[5.5rem] first-letter:font-extrabold first-letter:leading-[0.8] first-letter:text-accent">
            I’m Rishi Poddar — a software engineer and full-stack developer
            from Mumbai, finishing my B.Sc. in Information Technology at
            Thakur College in May 2026. Right now I’m a Software Developer
            Intern at SNSS Global, building full-stack modules and prototyping
            AI integrations with the Gemini API.
          </p>
          <p>
            I like taking things all the way: six of my projects run live in
            production — financial analysis tools, an NLP fake-news
            classifier, a fine-tuned FinBERT sentiment model — each with its
            own CI/CD pipeline on Vercel. One of them, Promptify, took 1st
            place at the Jai Hind College tech competition among 30+ teams.
          </p>
          <p className="text-muted">
            Along the way I’ve picked up 11+ certifications from Google Cloud,
            Columbia University, SAS, NVIDIA, and Neo4j — mostly in machine
            learning and Generative AI, because that’s where the interesting
            problems are.
          </p>
        </div>
      </section>

      <section aria-labelledby="skills" className="wrap mt-28">
        <h2 id="skills" className={sectionTitle}>
          What I <span className="aside normal-case">work with</span>
        </h2>
        <div className="mt-10 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-3">
          {SKILLS.map((s, i) => (
            <div key={s.group} className="bg-background p-7 transition-colors hover:bg-subtle">
              <p className="meta text-accent">0{i + 1}</p>
              <h3 className="display mt-2 text-4xl uppercase">{s.group}</h3>
              <ul className="mt-6 flex flex-col gap-2 font-serif text-lg text-muted">
                {s.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="experience" className="wrap mt-28">
        <h2 id="experience" className={sectionTitle}>
          Experi<span className="aside normal-case">ence</span>
        </h2>
        <ul className="mt-10 border-t border-border">
          {EXPERIENCE.map((e) => (
            <li
              key={e.role}
              className="group grid gap-2 border-b border-border py-8 transition-[padding] duration-300 hover:pl-3 md:grid-cols-[14rem_1fr] md:gap-10"
            >
              <p className="meta text-muted md:pt-2">{e.when}</p>
              <div>
                <p className="display text-3xl uppercase transition-colors group-hover:text-accent sm:text-4xl">
                  {e.role}
                </p>
                <p className="mt-1 text-lg font-semibold">{e.org}</p>
                <p className="mt-2 max-w-2xl font-serif text-lg text-muted">{e.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <div className="wrap mt-28 grid gap-16 lg:grid-cols-2 lg:gap-16">
        <section aria-labelledby="certs">
          <h2 id="certs" className={sectionTitle}>
            Certs
          </h2>
          <ul className="mt-8 divide-y divide-border border-y border-border font-serif text-lg">
            {CERTS.map((c) => (
              <li key={c} className="py-3.5">
                {c}
              </li>
            ))}
          </ul>
          <p className="mt-4 font-serif text-lg text-muted">
            …and 5 more on the{" "}
            <ResumeLink className="link">full resume</ResumeLink>.
          </p>
        </section>

        <section aria-labelledby="community">
          <h2 id="community" className={sectionTitle}>
            Commu<span className="aside normal-case">nity</span>
          </h2>
          <ul className="mt-8 flex flex-col gap-5 font-serif text-xl text-muted">
            <li className="border-l-2 border-accent pl-5">
              Student Marketing Associate with Viral Fission — organized 3+
              campus events with 100+ attendees each.
            </li>
            <li className="border-l-2 border-accent pl-5">
              Open-source projects on{" "}
              <a className="link" href={site.social.github}>
                GitHub
              </a>
              .
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
