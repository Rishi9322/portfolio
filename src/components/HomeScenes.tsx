"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

/*
  Scroll scenes for the landing page. Each one is driven by scroll position
  (motion values, no React state) and rests as a plain static layout under
  reduced motion.
*/

/* ─── 1. Process: the page pins and the steps slide sideways ─────────────── */

const STEPS = [
  { n: "01", title: "Headline", body: "One sentence the product has to live up to. If it won’t fit, the idea isn’t ready." },
  { n: "02", title: "Promise", body: "What someone gets in the first ten seconds. Everything else is decoration." },
  { n: "03", title: "Poster", body: "The poster comes before the code. It forces the idea into one picture." },
  { n: "04", title: "Ship", body: "A live URL, a README, a case study. Unfinished work isn’t work." },
];

function StepCard({ s }: { s: (typeof STEPS)[number] }) {
  return (
    <li className="flex h-[min(62svh,30rem)] w-[80vw] shrink-0 flex-col justify-between rounded-md border border-border bg-subtle p-7 sm:w-[46vw] lg:w-[30vw]">
      <span className="display text-[clamp(5rem,13vw,11rem)] leading-[0.8] text-accent">{s.n}</span>
      <div>
        <h3 className="display text-4xl uppercase sm:text-5xl">{s.title}</h3>
        <p className="mt-3 max-w-sm font-serif text-lg text-muted">{s.body}</p>
      </div>
    </li>
  );
}

export function ProcessRail() {
  const calm = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (p) => {
    const t = track.current;
    if (!t) return 0;
    return -p * Math.max(0, t.scrollWidth - t.parentElement!.clientWidth);
  });
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const head = (
    <div className="wrap flex items-end justify-between gap-6">
      <h2 id="process-heading" className="display text-[clamp(3rem,9vw,8rem)] uppercase">
        How it <span className="aside normal-case">gets made</span>
      </h2>
    </div>
  );

  if (calm) {
    return (
      <section aria-labelledby="process-heading" className="py-28">
        {head}
        <ul className="wrap mt-12 grid gap-4 sm:grid-cols-2">
          {STEPS.map((s) => (
            <li key={s.n} className="rounded-md border border-border bg-subtle p-7">
              <span className="display text-6xl text-accent">{s.n}</span>
              <h3 className="display mt-6 text-4xl uppercase">{s.title}</h3>
              <p className="mt-3 font-serif text-lg text-muted">{s.body}</p>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section ref={section} aria-labelledby="process-heading" className="relative h-[320svh]">
      <div className="sticky top-0 flex h-svh flex-col justify-center gap-10 overflow-hidden">
        {head}
        <motion.ul ref={track} style={{ x }} className="flex w-max gap-4 px-[max(1.25rem,calc((100vw-80rem)/2+1.25rem))]">
          {STEPS.map((s) => (
            <StepCard key={s.n} s={s} />
          ))}
        </motion.ul>
        <div className="wrap" aria-hidden="true">
          <div className="h-px w-full bg-border">
            <motion.div style={{ width: bar }} className="h-px bg-accent" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── 2. Bands: big type sliding in opposite directions as you scroll ────── */

export function TypeBands({ rows }: { rows: [string, string] }) {
  const calm = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const left = useTransform(scrollYProgress, [0, 1], ["8%", "-45%"]);
  const right = useTransform(scrollYProgress, [0, 1], ["-45%", "8%"]);
  const cls = "display whitespace-nowrap text-[clamp(5rem,16vw,15rem)] uppercase leading-[0.9]";

  return (
    <div ref={ref} className="overflow-hidden py-16 sm:py-24" aria-hidden="true">
      <motion.p style={{ x: calm ? 0 : left }} className={cls}>
        {rows[0]}
      </motion.p>
      <motion.p style={{ x: calm ? 0 : right }} className={`${cls} text-foreground/45`}>
        {rows[1]}
      </motion.p>
    </div>
  );
}

/* ─── 3. Posters: three columns drifting at different speeds ─────────────── */

type Poster = { slug: string; title: string; image: string; alt?: string };

function PosterTile({ p, ratio }: { p: Poster; ratio: string }) {
  return (
    <Link
      href={`/work/${p.slug}`}
      aria-label={`${p.title} case study`}
      className={`card-lift zoom-frame relative block overflow-hidden rounded-md border border-border bg-subtle ${ratio}`}
    >
      <Image src={p.image} alt={p.alt ?? ""} fill sizes="(min-width:1024px) 30vw, 90vw" className="object-cover object-top" />
    </Link>
  );
}

export function PosterDrift({ items }: { items: Poster[] }) {
  const calm = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const spring = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const a = useTransform(spring, [0, 1], [90, -90]);
  const b = useTransform(spring, [0, 1], [-70, 110]);
  const c = useTransform(spring, [0, 1], [60, -140]);
  const cols: [Poster[], typeof a, string[]][] = [
    [[items[0], items[3]].filter(Boolean), a, ["aspect-4/5", "aspect-16/10"]],
    [[items[1]].filter(Boolean), b, ["aspect-3/4"]],
    [[items[2]].filter(Boolean), c, ["aspect-4/5"]],
  ];

  return (
    <div ref={ref} className="wrap grid gap-4 py-10 sm:grid-cols-3 sm:gap-6 sm:py-24">
      {cols.map(([list, y, ratios], i) => (
        <motion.div
          key={i}
          style={{ y: calm ? 0 : y }}
          className={`flex flex-col gap-4 sm:gap-6 ${i === 1 ? "sm:mt-24" : ""} ${i === 2 ? "hidden sm:flex" : ""}`}
        >
          {list.map((p, j) => (
            <PosterTile key={p.slug} p={p} ratio={ratios[j]} />
          ))}
        </motion.div>
      ))}
    </div>
  );
}

/* ─── 4. Toolbox: each word flies in from its own side as it enters ──────── */

function Tool({ word, i }: { word: string; i: number }) {
  const calm = useReducedMotion();
  const ref = useRef<HTMLLIElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "start 55%"] });
  const dir = i % 2 ? 1 : -1;
  const x = useTransform(scrollYProgress, [0, 1], [`${dir * 22}vw`, "0vw"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [dir * 4, 0]);
  return (
    <li ref={ref} className="border-t border-border py-2 first:border-t-0 sm:py-3">
      <motion.span
        style={calm ? undefined : { x, opacity, rotate }}
        className={`display block text-[clamp(2.75rem,9vw,8rem)] uppercase leading-[0.95] ${
          i % 2 ? "text-right text-foreground/45" : ""
        }`}
      >
        {word}
      </motion.span>
    </li>
  );
}

export function Toolbox({ words }: { words: string[] }) {
  return (
    <ul className="wrap overflow-hidden">
      {words.map((w, i) => (
        <Tool key={w} word={w} i={i} />
      ))}
    </ul>
  );
}
