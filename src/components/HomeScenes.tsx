"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, useVelocity, type MotionValue } from "motion/react";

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
        <Rise>
          How it <span className="aside normal-case">gets made</span>
        </Rise>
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
      <Develop className="absolute inset-0">
        <Image src={p.image} alt={p.alt ?? ""} fill sizes="(min-width:1024px) 30vw, 90vw" className="object-cover object-top" />
      </Develop>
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
          i % 2 ? "text-right text-teal" : ""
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

/* ─── 5. Hero: the name block peels away as you scroll off the first screen ─ */

export function HeroPeel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const calm = useReducedMotion();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 700], [0, -140]);
  const scale = useTransform(scrollY, [0, 700], [1, 0.9]);
  const opacity = useTransform(scrollY, [0, 650], [1, 0]);
  return (
    <motion.div style={calm ? undefined : { y, scale, opacity }} className={className}>
      {children}
    </motion.div>
  );
}

/* ─── 6. Zoom poster: a small frame grows until the poster fills the screen ─ */

export function ZoomPoster({
  href,
  image,
  alt,
  title,
  line,
}: {
  href: string;
  image: string;
  alt?: string;
  title: string;
  line?: string;
}) {
  const calm = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const clip = useTransform(
    scrollYProgress,
    [0, 0.6],
    ["inset(16% 30% 16% 30% round 28px)", "inset(0% 0% 0% 0% round 0px)"],
  );
  const zoom = useTransform(scrollYProgress, [0, 0.6], [1.3, 1]);
  const text = useTransform(scrollYProgress, [0.55, 0.8], [0, 1]);
  const lift = useTransform(scrollYProgress, [0.55, 0.8], [40, 0]);
  const dim = useTransform(scrollYProgress, [0.5, 0.8], [0, 0.82]);

  const body = (
    <>
      <motion.div style={calm ? undefined : { scale: zoom }} className="absolute inset-0">
        <Image src={image} alt={alt ?? ""} fill sizes="100vw" className="object-cover object-top" />
      </motion.div>
      <motion.div style={calm ? { opacity: 0.82 } : { opacity: dim }} className="absolute inset-0 bg-background" />
      <motion.div
        style={calm ? undefined : { opacity: text, y: lift }}
        className="wrap absolute inset-x-0 bottom-0 pb-12 sm:pb-16"
      >
        <p className="meta text-accent">Case study</p>
        <p className="display mt-3 text-[clamp(3rem,10vw,9rem)] uppercase leading-[0.9]">{title}</p>
        {line ? <p className="mt-4 max-w-xl font-serif text-xl text-foreground/85">{line}</p> : null}
        <span className="btn btn-solid mt-6">Read it</span>
      </motion.div>
    </>
  );

  if (calm) {
    return (
      <section className="wrap py-20">
        <Link href={href} className="relative block aspect-16/10 overflow-hidden rounded-md">
          {body}
        </Link>
      </section>
    );
  }

  return (
    <section ref={ref} className="relative h-[260svh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div style={{ clipPath: clip }} className="absolute inset-0">
          <Link href={href} aria-label={`${title} case study`} className="absolute inset-0 block">
            {body}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── 7. Invert: a circle wipes the page to bone and the numbers count up ─── */

function Count({ to, progress }: { to: number; progress: MotionValue<number> }) {
  const n = useTransform(progress, [0.35, 0.8], [0, to], { clamp: true });
  const text = useTransform(n, (v) => Math.round(v).toString());
  return <motion.span>{text}</motion.span>;
}

export function InvertReveal({ stats }: { stats: { n: number; label: string }[] }) {
  const calm = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const clip = useTransform(scrollYProgress, [0, 0.4], ["circle(0% at 50% 50%)", "circle(75% at 50% 50%)"]);
  const rise = useTransform(scrollYProgress, [0.2, 0.5], [60, 0]);
  const fade = useTransform(scrollYProgress, [0.2, 0.45], [0, 1]);

  const content = (
    <div className="wrap flex h-full flex-col justify-center gap-14">
      <motion.h2
        style={calm ? undefined : { y: rise, opacity: fade }}
        className="display text-[clamp(4.5rem,17vw,16rem)] uppercase leading-[0.85]"
      >
        Ship <span className="aside normal-case text-[#004242]">it.</span>
      </motion.h2>
      <dl className="grid gap-8 border-t border-background/25 pt-8 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label}>
            <dd className="display text-[clamp(4rem,9vw,8rem)] leading-[0.85] text-[#004242]">
              {calm ? s.n : <Count to={s.n} progress={scrollYProgress} />}
            </dd>
            <dt className="meta mt-3 opacity-70">{s.label}</dt>
          </div>
        ))}
      </dl>
    </div>
  );

  if (calm) {
    return <section className="bg-foreground py-24 text-background">{content}</section>;
  }
  return (
    <section ref={ref} className="relative h-[260svh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div style={{ clipPath: clip }} className="absolute inset-0 bg-foreground text-background">
          {content}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── 8. Rise: headings slide up out of a mask as they enter ─────────────── */

export function Rise({ children }: { children: React.ReactNode }) {
  const calm = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 98%", "start 70%"] });
  const y = useTransform(scrollYProgress, [0, 1], ["105%", "0%"]);
  if (calm) return <>{children}</>;
  return (
    <span ref={ref} className="block overflow-hidden py-[0.12em] -my-[0.12em]">
      <motion.span style={{ y }} className="block">
        {children}
      </motion.span>
    </span>
  );
}

/* ─── 9. Dial: a small star that turns with the page, plus % read ────────── */

export function ScrollDial() {
  const calm = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 720]);
  const pct = useTransform(scrollYProgress, (v) => `${Math.round(v * 100)}%`);
  if (calm) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed bottom-5 right-5 z-30 hidden items-center gap-2 sm:flex">
      <motion.span style={{ rotate }} className="text-2xl text-accent">
        ✺
      </motion.span>
      <motion.span className="meta tabular-nums text-muted">{pct}</motion.span>
    </div>
  );
}

/* ─── 10. Stack: cards pile up and shrink back as the next one arrives ───── */

type Build = {
  name: string;
  blurb: string;
  image: string;
  imageAlt?: string;
  stack: string[];
  year: string;
  live?: string;
  repo?: string;
};

function StackCard({ b, i, n, progress, calm }: { b: Build; i: number; n: number; progress: MotionValue<number>; calm: boolean | null }) {
  const scale = useTransform(progress, [i / n, 1], [1, 1 - 0.05 * (n - 1 - i)]);
  const num = String(i + 1).padStart(2, "0");
  return (
    <li className={calm ? "mb-6" : "mb-6 lg:sticky lg:mb-[7svh]"} style={calm ? undefined : { top: `${4.5 + i * 1.1}rem` }}>
      <motion.article
        style={calm ? undefined : ({ "--s": scale } as React.CSSProperties)}
        className="grid origin-top gap-6 lg:scale-(--s) rounded-md border border-border bg-subtle p-4 sm:p-6 lg:grid-cols-12 lg:gap-10"
      >
        <Develop className="relative aspect-16/10 overflow-hidden rounded-md border border-border lg:col-span-7">
          <Image src={b.image} alt={b.imageAlt ?? ""} fill sizes="(min-width:1024px) 55vw, 92vw" className="object-cover object-top" />
        </Develop>
        <div className="flex flex-col justify-between gap-8 lg:col-span-5 lg:py-2">
          <div>
            <p className="meta flex items-center justify-between text-muted">
              <span className="text-accent">{num}</span>
              <span>{b.year}</span>
            </p>
            <h3 className="display mt-4 text-[clamp(2.5rem,5vw,4.75rem)] uppercase leading-[0.92]">{b.name}</h3>
            <p className="mt-4 font-serif text-lg text-muted">{b.blurb}</p>
          </div>
          <div>
            <ul className="meta flex flex-wrap gap-x-4 gap-y-1 text-muted">
              {b.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              {b.live ? (
                <a href={b.live} target="_blank" rel="noreferrer" className="btn btn-solid">
                  Live site ↗
                </a>
              ) : null}
              {b.repo ? (
                <a href={b.repo} target="_blank" rel="noreferrer" className="btn btn-line">
                  Code ↗
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </motion.article>
    </li>
  );
}

export function StackCards({ items }: { items: Build[] }) {
  const calm = useReducedMotion();
  const ref = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <ul ref={ref} className="wrap">
      {items.map((b, i) => (
        <StackCard key={b.name} b={b} i={i} n={items.length} progress={scrollYProgress} calm={calm} />
      ))}
    </ul>
  );
}

/* ─── 11. Skew: a block leans with the speed and direction of the scroll ─── */

export function VelocitySkew({ children }: { children: React.ReactNode }) {
  const calm = useReducedMotion();
  const { scrollY } = useScroll();
  const v = useVelocity(scrollY);
  const skewX = useSpring(useTransform(v, [-3000, 0, 3000], [9, 0, -9], { clamp: true }), { stiffness: 140, damping: 24 });
  return (
    <div className="overflow-x-clip">
      <motion.div style={calm ? undefined : { skewX }}>{children}</motion.div>
    </div>
  );
}

/* ─── 12. Develop: a picture comes up out of the tray as it scrolls in ───── */

export function Develop({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const calm = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 100%", "start 45%"] });
  const filter = useTransform(
    scrollYProgress,
    [0, 1],
    ["blur(14px) grayscale(1) brightness(0.35) contrast(1.4)", "blur(0px) grayscale(0) brightness(1) contrast(1)"],
  );
  return (
    <motion.div ref={ref} style={calm ? undefined : { filter }} className={className}>
      {children}
    </motion.div>
  );
}
