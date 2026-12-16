"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ResumeLink } from "@/components/ResumeLink";

/*
  The launch keynote. The home page is one long, scroll-driven announcement:
  a dot opens into the name, a pair of doors splits to show the work, a device
  swaps screens chapter by chapter, a screen unfolds, the specs count up and a
  final slide says "available now". Everything is driven by scroll position
  (motion values, no React state). Reduced motion gets a plain static page.
*/

export type KeynoteData = {
  steps: { n: string; title: string; body: string; image: string; alt: string }[];
  stage: { image: string; alt: string }[];
  fold: { href: string; title: string; image: string; alt: string };
  specs: { label: string; value: number | string }[];
  stack: string[];
  gauge: { value: number; total: number };
  contact: { email: string; github: string; linkedin: string };
  count: number;
};

function useScene() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return { ref, p: scrollYProgress };
}

/* ── 1. Intro: a camera iris opens onto the name, which swells thin to heavy ── */

const ease = (v: number) => {
  const o = Math.min(1, Math.max(0, v));
  return o * o * (3 - 2 * o);
};
const hexagon = (r: number, deg: number) =>
  `polygon(${[0, 1, 2, 3, 4, 5]
    .map((i) => {
      const a = ((deg + i * 60) * Math.PI) / 180;
      return `calc(50% + ${(r * Math.cos(a)).toFixed(2)}vmax) calc(50% + ${(r * Math.sin(a)).toFixed(2)}vmax)`;
    })
    .join(",")})`;
const HEX = [0, 1, 2, 3, 4, 5].map((i) => [50 * Math.cos((i * 60 * Math.PI) / 180), 50 * Math.sin((i * 60 * Math.PI) / 180)]);

function Intro() {
  const { ref, p } = useScene();
  const o = useTransform(p, (v) => ease((v - 0.1) / 0.4));
  const clip = useTransform(o, (v) => hexagon(v * 86, -35 + v * 95));
  const irisScale = useTransform(o, (v) => (v * 86 + 0.01) / 50);
  const fieldOp = useTransform(o, (v) => (v > 0 ? 1 : 0));
  const irisRot = useTransform(o, (v) => -35 + v * 95);
  const ringRot = useTransform(p, [0, 0.6], [0, 200]);
  const ringOp = useTransform(p, [0.05, 0.3], [1, 0]);
  const hud = useTransform(p, [0.0, 0.06, 0.55, 0.7], [0, 1, 1, 0]);
  const fstop = useTransform(o, (v) => `f/${(22 - v * 20.6).toFixed(1)}`);
  const shutter = useTransform(o, (v) => `1/${Math.round(30 + v * 220)}`);
  const small = useTransform(p, [0, 0.07, 0.2, 0.3], [0, 1, 1, 0]);
  const hint = useTransform(p, [0, 0.05], [1, 0]);
  const wdth = useTransform(p, [0.45, 0.92], [75, 100]);
  const wght = useTransform(p, [0.45, 0.92], [200, 800]);
  const fvs = useTransform([wdth, wght], ([a, b]: number[]) => `"wdth" ${a}, "wght" ${Math.round(b)}`);
  const nameOp = useTransform(p, [0.42, 0.56], [0, 1]);
  const sub = useTransform(p, [0.86, 0.97], [0, 1]);
  const corner = "absolute size-8 border-foreground/50";
  return (
    <section ref={ref} className="relative h-[340svh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* The lens: a rotating dial ring and a six-bladed iris that opens as you scroll. */}
        <div aria-hidden="true" className="absolute inset-0 grid place-items-center">
          <motion.svg
            style={{ rotate: ringRot, opacity: ringOp }}
            viewBox="-50 -50 100 100"
            className="absolute size-[min(86vmin,46rem)]"
          >
            <circle r="48" fill="none" className="stroke-foreground/30" strokeWidth="0.3" />
            <circle r="44" fill="none" className="stroke-foreground/60" strokeWidth="1.2" strokeDasharray="0.25 2.2" />
            <circle r="40" fill="none" className="stroke-accent" strokeWidth="0.4" strokeDasharray="6 3" />
          </motion.svg>
          <motion.svg
            style={{ scale: irisScale, rotate: irisRot }}
            viewBox="-50 -50 100 100"
            className="absolute size-[100vmax]"
          >
            <polygon
              points={HEX.map((h) => h.join(",")).join(" ")}
              fill="none"
              className="stroke-accent"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
            {HEX.map(([x, y], i) => (
              <line key={i} x1="0" y1="0" x2={x} y2={y} className="stroke-foreground/40" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            ))}
          </motion.svg>
        </div>

        {/* Viewfinder: brackets, a crosshair and readouts that count as the iris opens. */}
        <motion.div style={{ opacity: hud }} aria-hidden="true" className="pointer-events-none absolute inset-x-6 bottom-6 top-24 sm:inset-x-10 sm:bottom-10 sm:top-28">
          <span className={`${corner} left-0 top-0 border-l border-t`} />
          <span className={`${corner} right-0 top-0 border-r border-t`} />
          <span className={`${corner} bottom-0 left-0 border-b border-l`} />
          <span className={`${corner} bottom-0 right-0 border-b border-r`} />
          <p className="meta absolute left-12 top-1 text-foreground">
            <motion.span>{fstop}</motion.span>
          </p>
          <p className="meta absolute right-12 top-1 text-foreground">
            <motion.span>{shutter}</motion.span>
          </p>
          <p className="meta absolute bottom-1 left-12 text-muted">ISO 100</p>
          <p className="meta absolute bottom-1 right-12 text-muted">RP · 26</p>
        </motion.div>

        <motion.p
          style={{ opacity: small }}
          className="meta absolute inset-x-0 top-[24%] text-center text-foreground sm:top-[26%]"
        >
          Introducing
        </motion.p>

        <motion.div
          style={{ clipPath: clip, opacity: fieldOp }}
          className="on-accent absolute inset-0 grid place-items-center bg-accent text-background"
        >
          <div className="text-center">
            <motion.h1
              style={{ opacity: nameOp, fontVariationSettings: fvs }}
              className="display text-[clamp(4.5rem,min(21vw,28svh),20rem)] uppercase leading-[0.84]"
            >
              <span className="block">Rishi</span>
              <span className="block">Poddar</span>
            </motion.h1>
            <motion.p style={{ opacity: sub }} className="aside mt-6 text-[clamp(1.5rem,3.4vw,3rem)] leading-none">
              software engineer &amp; designer, Mumbai
            </motion.p>
          </div>
        </motion.div>
        <motion.p style={{ opacity: hint }} className="meta absolute inset-x-0 bottom-14 text-center text-muted sm:bottom-16">
          Scroll to open the aperture
        </motion.p>
      </div>
    </section>
  );
}

/* ── 2. Open: two doors split to show everything behind them ───────────── */

function Open({ stage }: { stage: KeynoteData["stage"] }) {
  const { ref, p } = useScene();
  const left = useTransform(p, [0.12, 0.62], [0, -104]);
  const right = useTransform(p, [0.12, 0.62], [0, 104]);
  const zoom = useTransform(p, [0.1, 0.8], [1.25, 1]);
  const text = useTransform(p, [0.5, 0.75], [0, 1]);
  const door = "absolute top-0 flex h-full w-1/2 items-center bg-background [backface-visibility:hidden]";
  const word = "display text-[clamp(8rem,34vw,32rem)] leading-[0.8] uppercase";
  return (
    <section ref={ref} aria-labelledby="open-heading" className="relative h-[300svh]">
      <div className="sticky top-0 h-svh overflow-hidden [perspective:1800px]">
        <motion.div style={{ scale: zoom }} className="absolute inset-0 grid grid-cols-2 gap-2 lg:grid-cols-4">
          {stage.map((s) => (
            <div key={s.image} className="relative overflow-hidden">
              <Image src={s.image} alt={s.alt} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover object-top" />
            </div>
          ))}
        </motion.div>
        <div className="absolute inset-0 bg-background/70" />
        <motion.div style={{ opacity: text }} className="wrap absolute inset-0 grid place-items-center text-center">
          <h2 id="open-heading" className="display text-[clamp(3rem,9vw,8rem)] uppercase">
            Everything I&rsquo;ve <span className="aside normal-case text-accent">shipped</span>
            <span className="block">in one place.</span>
          </h2>
        </motion.div>
        <motion.div style={{ rotateY: left }} aria-hidden="true" className={`${door} left-0 origin-left justify-end border-r border-border`}>
          <span className={word}>Op</span>
        </motion.div>
        <motion.div style={{ rotateY: right }} aria-hidden="true" className={`${door} right-0 origin-right justify-start border-l border-border`}>
          <span className={word}>en</span>
        </motion.div>
      </div>
    </section>
  );
}

/* ── 3. Chapters: one device, four screens, the story told beside it ───── */

function Chapter({
  s,
  i,
  n,
  p,
}: {
  s: KeynoteData["steps"][number];
  i: number;
  n: number;
  p: MotionValue<number>;
}) {
  const a = i / n;
  const b = (i + 1) / n;
  const range = [Math.max(0, a - 0.05), a + 0.02, b - 0.05, b];
  const op = useTransform(p, range, [i === 0 ? 1 : 0, 1, 1, i === n - 1 ? 1 : 0]);
  const y = useTransform(p, range, [i === 0 ? 0 : 50, 0, 0, i === n - 1 ? 0 : -50]);
  return (
    <>
      <motion.div style={{ opacity: op, y }} className="absolute inset-x-0 top-0">
        <p className="meta text-accent">
          {s.n} / {String(n).padStart(2, "0")}
        </p>
        <h3 className="display mt-3 text-[clamp(3rem,7vw,6.5rem)] uppercase">{s.title}</h3>
        <p className="mt-4 max-w-md font-serif text-xl text-muted">{s.body}</p>
      </motion.div>
    </>
  );
}

function Chapters({ steps }: { steps: KeynoteData["steps"] }) {
  const { ref, p } = useScene();
  const tilt = useTransform(p, [0, 0.12], [16, 0]);
  const bar = useTransform(p, [0, 1], ["0%", "100%"]);
  const n = steps.length;
  return (
    <section ref={ref} aria-label="What I do" className="relative" style={{ height: `${n * 110}svh` }}>
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        <div className="wrap grid w-full items-center gap-8 lg:grid-cols-12">
          <div className="relative order-2 h-[34svh] lg:order-1 lg:col-span-5 lg:h-[50svh]">
            {steps.map((s, i) => (
              <Chapter key={s.n} s={s} i={i} n={n} p={p} />
            ))}
          </div>
          <div className="order-1 [perspective:1600px] lg:order-2 lg:col-span-7">
            <motion.div
              style={{ rotateY: tilt }}
              className="relative aspect-16/10 overflow-hidden rounded-xl border border-border bg-subtle shadow-[0_40px_120px_-30px_rgba(224,178,74,0.25)]"
            >
              <div className="absolute inset-x-0 top-0 z-10 flex h-7 items-center gap-1.5 border-b border-border bg-subtle px-3" aria-hidden="true">
                <span className="size-2 rounded-full bg-accent" />
                <span className="size-2 rounded-full bg-muted/50" />
                <span className="size-2 rounded-full bg-muted/50" />
              </div>
              <div className="absolute inset-x-0 bottom-0 top-7">
                {steps.map((s, i) => (
                  <ShotLayer key={s.n} s={s} i={i} n={n} p={p} />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-6" aria-hidden="true">
          <div className="wrap">
            <div className="h-px bg-border">
              <motion.div style={{ width: bar }} className="h-px bg-accent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* The screenshot layers live inside the device; the text layers beside it share the same timing. */
function ShotLayer({ s, i, n, p }: { s: KeynoteData["steps"][number]; i: number; n: number; p: MotionValue<number> }) {
  const a = i / n;
  const b = (i + 1) / n;
  const range = [Math.max(0, a - 0.05), a + 0.02, b - 0.05, b];
  const op = useTransform(p, range, [i === 0 ? 1 : 0, 1, 1, i === n - 1 ? 1 : 0]);
  const sc = useTransform(p, range, [1.14, 1, 1, 1.05]);
  return (
    <motion.div style={{ opacity: op }} className="absolute inset-0 overflow-hidden">
      <motion.div style={{ scale: sc }} className="absolute inset-0">
        <Image src={s.image} alt={s.alt} fill sizes="(min-width:1024px) 58vw, 92vw" className="object-cover object-top" />
      </motion.div>
    </motion.div>
  );
}

/* ── 4. Unfold: a folded screen opens flat, one wide picture ───────────── */

const PANELS = 5;

function Panel({ i, p, image }: { i: number; p: MotionValue<number>; image: string }) {
  const dir = i % 2 ? 1 : -1;
  const rot = useTransform(p, [0.08, 0.6], [dir * 74, 0]);
  const shade = useTransform(p, [0.08, 0.6], [0.8, 0]);
  return (
    <motion.div style={{ rotateY: rot }} className="relative flex-1 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${image})`,
          backgroundSize: `${PANELS * 100}% 100%`,
          backgroundPosition: `${(i * 100) / (PANELS - 1)}% 0`,
        }}
      />
      <motion.div style={{ opacity: shade }} className="absolute inset-0 bg-background" />
    </motion.div>
  );
}

function Unfold({ fold }: { fold: KeynoteData["fold"] }) {
  const { ref, p } = useScene();
  const text = useTransform(p, [0.55, 0.8], [0, 1]);
  const lift = useTransform(p, [0.55, 0.8], [30, 0]);
  const scale = useTransform(p, [0, 0.6], [0.78, 1]);
  return (
    <section ref={ref} aria-labelledby="fold-heading" className="relative h-[280svh]">
      <div className="sticky top-0 flex h-svh flex-col justify-center gap-8 overflow-hidden">
        <h2 id="fold-heading" className="display wrap text-[clamp(3rem,9vw,8rem)] uppercase">
          Unfolds <span className="aside normal-case text-accent">flat.</span>
        </h2>
        <motion.div style={{ scale }} className="wrap w-full [perspective:1800px]">
          <div className="relative">
            <div
              role="img"
              aria-label={fold.alt}
              className="flex aspect-16/10 max-h-[52svh] w-full overflow-hidden rounded-md border border-border"
            >
              {Array.from({ length: PANELS }).map((_, i) => (
                <Panel key={i} i={i} p={p} image={fold.image} />
              ))}
            </div>
          </div>
        </motion.div>
        <motion.div style={{ opacity: text, y: lift }} className="wrap flex flex-wrap items-center justify-between gap-4">
          <p className="font-serif text-xl text-muted">
            Latest build: <span className="text-foreground">{fold.title}</span>
          </p>
          <Link href={fold.href} className="btn btn-solid">
            See the case study
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* ── 4b. Contact sheet: a tilted film strip of frames slides past, frame counter ticking ── */

function Film({ frames }: { frames: { image: string; alt: string; title: string }[] }) {
  const { ref, p } = useScene();
  const n = frames.length;
  const x = useTransform(p, [0.08, 0.92], ["12vw", `${-(n * 34 - 70)}vw`]);
  const rot = useTransform(p, [0, 0.5, 1], [-5, -2, -5]);
  const head = useTransform(p, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);
  const frame = useTransform(p, (v) => String(Math.min(n, Math.max(1, Math.ceil(ease((v - 0.08) / 0.84) * n)))).padStart(2, "0"));
  const holes = Array.from({ length: 60 });
  return (
    <section ref={ref} className="relative h-[320svh]">
      <div className="sticky top-0 grid h-svh place-items-center overflow-hidden">
        <motion.div style={{ opacity: head }} className="absolute inset-x-0 top-24 z-10 px-6 text-center sm:top-28">
          <p className="meta text-accent">Contact sheet</p>
          <h2 className="display mt-3 text-[clamp(2.2rem,6vw,5rem)] uppercase leading-[0.9]">Frames from the roll</h2>
        </motion.div>
        <motion.div style={{ x, rotate: rot }} className="mt-[14svh] flex w-max items-center gap-[2vw] bg-[#080808] px-[2vw] py-[3.2vw] shadow-[0_0_0_1px_var(--border)]">
          {frames.map((f, i) => (
            <div key={f.title} className="relative aspect-[3/2] w-[32vw] min-w-[17rem] bg-subtle">
              <Image src={f.image} alt={f.alt} fill sizes="34vw" className="object-cover object-top" />
              <span className="meta absolute -bottom-[2.3vw] left-0 text-accent">{String(i + 1).padStart(2, "0")}A</span>
              <span className="meta absolute -bottom-[2.3vw] right-0 text-muted">{f.title}</span>
            </div>
          ))}
          <div aria-hidden="true" className="absolute inset-x-0 top-[0.7vw] flex justify-around">
            {holes.map((_, i) => <span key={i} className="h-[1.1vw] w-[0.8vw] rounded-[2px] bg-background" />)}
          </div>
          <div aria-hidden="true" className="absolute inset-x-0 bottom-[0.7vw] flex justify-around">
            {holes.map((_, i) => <span key={i} className="h-[1.1vw] w-[0.8vw] rounded-[2px] bg-background" />)}
          </div>
        </motion.div>
        <p aria-hidden="true" className="meta absolute bottom-10 left-6 text-muted sm:left-10">
          Frame <motion.span className="text-foreground">{frame}</motion.span> / {String(n).padStart(2, "0")}
        </p>
      </div>
    </section>
  );
}

/* ── 5. Spin: the badge turns in 3D and its anatomy is called out ──────── */

function Callout({ p, at, side, children }: { p: MotionValue<number>; at: [number, number]; side: "l" | "r"; children: React.ReactNode }) {
  const op = useTransform(p, [at[0], at[0] + 0.06, at[1] - 0.06, at[1]], [0, 1, 1, 0]);
  const x = useTransform(p, [at[0], at[0] + 0.08], [side === "l" ? 24 : -24, 0]);
  return (
    <motion.div
      style={{ opacity: op, x }}
      className={`absolute top-1/2 hidden w-56 -translate-y-1/2 items-center gap-3 lg:flex ${side === "l" ? "left-[6%] flex-row-reverse text-right" : "right-[6%]"}`}
    >
      <span className="h-px w-16 shrink-0 bg-accent" />
      <p className="font-serif text-xl">{children}</p>
    </motion.div>
  );
}

function Spin({ contact, count }: { contact: KeynoteData["contact"]; count: number }) {
  const { ref, p } = useScene();
  const rot = useTransform(p, [0.05, 0.85], [0, 540]);
  const rise = useTransform(p, [0, 0.15], [90, 0]);
  const op = useTransform(p, [0, 0.12], [0, 1]);
  const finish = useTransform(p, [0.2, 0.42], ["#e0b24a", "#efeae0"]);
  const sheen = useTransform(rot, (v) => {
    const x = (((v % 180) + 180) % 180) / 180;
    return `linear-gradient(105deg, transparent ${x * 120 - 30}%, rgba(255,255,255,0.28) ${x * 120 - 15}%, transparent ${x * 120}%)`;
  });
  const face = "absolute inset-0 overflow-hidden rounded-2xl [backface-visibility:hidden]";
  return (
    <section ref={ref} aria-labelledby="spin-heading" className="relative h-[340svh]">
      <div className="sticky top-0 grid h-svh place-items-center overflow-hidden">
        <h2 id="spin-heading" className="display absolute left-0 right-0 top-[17svh] text-center sm:top-[11svh] text-[clamp(2rem,5vw,4.5rem)] uppercase">
          Every detail, <span className="aside normal-case text-accent">considered.</span>
        </h2>
        <motion.div style={{ opacity: op, y: rise }} className="relative [perspective:1800px]">
          <motion.div
            style={{ rotateY: rot, rotateX: -8 }}
            className="relative aspect-[3/4] w-[min(72vw,24rem)] [transform-style:preserve-3d]"
          >
            <motion.div style={{ backgroundColor: finish }} className={`${face} on-accent flex flex-col justify-between bg-accent p-7 text-background shadow-[0_40px_120px_-20px_rgba(224,178,74,0.45)]`}>
              <p className="meta flex justify-between">
                <span>RP / 26</span>
                <span>Mumbai</span>
              </p>
              <p className="display text-[clamp(9rem,26vw,16rem)] leading-[0.7]">R</p>
              <div>
                <p className="display text-3xl uppercase">Rishi Poddar</p>
                <p className="aside mt-1 text-2xl">software engineer &amp; designer</p>
              </div>
              <motion.div style={{ backgroundImage: sheen }} className="pointer-events-none absolute inset-0" />
            </motion.div>
            <div
              className={`${face} flex flex-col justify-between border border-border bg-subtle p-7`}
              style={{ transform: "rotateY(180deg)" }}
            >
              <p className="meta flex justify-between text-muted">
                <span>Say hello</span>
                <span>✺</span>
              </p>
              <ul className="space-y-4 font-serif text-xl">
                <li>
                  <span className="meta block text-accent">Email</span>
                  <a href={`mailto:${contact.email}`} className="break-all hover:text-accent">
                    {contact.email}
                  </a>
                </li>
                <li>
                  <span className="meta block text-accent">GitHub</span>
                  <a href={contact.github} className="hover:text-accent">
                    {contact.github.replace("https://", "")}
                  </a>
                </li>
                <li>
                  <span className="meta block text-accent">LinkedIn</span>
                  <a href={contact.linkedin} className="break-all hover:text-accent">
                    {contact.linkedin.replace("https://", "").replace("www.", "")}
                  </a>
                </li>
              </ul>
              <p className="aside text-2xl text-muted">posters first, code second.</p>
              <motion.div style={{ backgroundImage: sheen }} className="pointer-events-none absolute inset-0" />
            </div>
          </motion.div>
        </motion.div>
        <Callout p={p} at={[0.08, 0.28]} side="l">
          Cut from ochre. One accent, one idea.
        </Callout>
        <Callout p={p} at={[0.3, 0.52]} side="r">
          {count} public projects on file.
        </Callout>
        <Callout p={p} at={[0.5, 0.72]} side="l">
          Two finishes. Same badge.
        </Callout>
        <Callout p={p} at={[0.74, 0.96]} side="r">
          Open to freelance and full-time.
        </Callout>
      </div>
    </section>
  );
}

/* ── 6. Specs: bone slide, rows draw in and the numbers count up ───────── */

function Count({ to, p, from }: { to: number; p: MotionValue<number>; from: number }) {
  const n = useTransform(p, [from, from + 0.2], [0, to], { clamp: true });
  const t = useTransform(n, (v) => Math.round(v).toString());
  return <motion.span>{t}</motion.span>;
}

function SpecRow({ s, i, p }: { s: KeynoteData["specs"][number]; i: number; p: MotionValue<number> }) {
  const from = 0.12 + i * 0.14;
  const line = useTransform(p, [from, from + 0.14], [0, 1]);
  const op = useTransform(p, [from, from + 0.08], [0, 1]);
  return (
    <motion.div style={{ opacity: op }} className="relative flex items-end justify-between gap-6 pb-4 pt-6">
      <dt className="meta opacity-70">{s.label}</dt>
      <dd className="display text-[clamp(3rem,8vw,7rem)] leading-[0.85] text-[#8a6512]">
        {typeof s.value === "number" ? <Count to={s.value} p={p} from={from} /> : s.value}
        <motion.span
          aria-hidden="true"
          style={{ scaleX: line }}
          className="absolute inset-x-0 bottom-0 h-px origin-left bg-background/40"
        />
      </dd>
    </motion.div>
  );
}

function Specs({ specs, stack, gauge }: { specs: KeynoteData["specs"]; stack: string[]; gauge: KeynoteData["gauge"] }) {
  const { ref, p } = useScene();
  const C = 2 * Math.PI * 54;
  const dash = useTransform(p, [0.15, 0.7], [C, C * (1 - gauge.value / gauge.total)]);
  const tail = useTransform(p, [0.7, 0.9], [0, 1]);
  return (
    <section ref={ref} aria-labelledby="specs-heading" className="relative h-[260svh]">
      <div className="sticky top-0 flex h-svh items-center bg-foreground text-background">
        <div className="wrap grid w-full gap-10 lg:grid-cols-12">
          <h2 id="specs-heading" className="display text-[clamp(4rem,12vw,11rem)] uppercase lg:col-span-5">
            Specs<span className="aside normal-case text-[#8a6512]">.</span>
            <span className="mt-8 block w-40 sm:w-52" aria-hidden="true">
              <svg viewBox="0 0 120 120" className="-rotate-90">
                <circle cx="60" cy="60" r="54" fill="none" strokeWidth="6" className="stroke-background/15" />
                <motion.circle
                  cx="60"
                  cy="60"
                  r="54"
                  fill="none"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={C}
                  style={{ strokeDashoffset: dash }}
                  className="stroke-[#8a6512]"
                />
              </svg>
            </span>
            <span className="meta mt-3 block normal-case tracking-normal opacity-70">
              {gauge.value} of {gauge.total} live on the web
            </span>
          </h2>
          <div className="lg:col-span-7">
            <dl>
              {specs.map((s, i) => (
                <SpecRow key={s.label} s={s} i={i} p={p} />
              ))}
            </dl>
            <motion.p style={{ opacity: tail }} className="meta mt-8 normal-case tracking-normal opacity-80">
              {stack.join(" · ")}
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 7. Finale: "Available now." ───────────────────────────────────────── */

function Finale() {
  const { ref, p } = useScene();
  const scale = useTransform(p, [0, 0.5], [0.5, 1]);
  const track = useTransform(p, [0, 0.5], ["0.3em", "-0.02em"]);
  const op = useTransform(p, [0, 0.2], [0, 1]);
  const cta = useTransform(p, [0.5, 0.7], [0, 1]);
  return (
    <section ref={ref} aria-labelledby="finale-heading" className="relative h-[220svh]">
      <div className="on-accent sticky top-0 grid h-svh place-items-center overflow-hidden bg-accent text-background">
        <div className="text-center">
          <motion.h2
            id="finale-heading"
            style={{ scale, opacity: op, letterSpacing: track }}
            className="display text-[clamp(4rem,19vw,19rem)] uppercase leading-[0.82]"
          >
            <span className="block">Available</span>
            <span className="aside block normal-case">now.</span>
          </motion.h2>
          <motion.div style={{ opacity: cta }} className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Link href="/contact" className="btn btn-paper">
              Say hello
            </Link>
            <ResumeLink className="btn btn-line border-background text-background hover:bg-background hover:text-accent">
              Resume (PDF)
            </ResumeLink>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ── Static page for reduced motion ────────────────────────────────────── */

function Static({ data }: { data: KeynoteData }) {
  return (
    <>
      <section className="wrap py-24">
        <h1 className="display text-[clamp(4rem,16vw,14rem)] uppercase leading-[0.85]">
          Rishi <span className="text-accent">Poddar</span>
        </h1>
        <p className="aside mt-6 text-3xl">software engineer &amp; designer, Mumbai</p>
      </section>
      <section aria-label="What I do" className="wrap grid gap-4 pb-24 sm:grid-cols-2">
        {data.steps.map((s) => (
          <article key={s.n} className="rounded-md border border-border bg-subtle p-6">
            <p className="meta text-accent">{s.n}</p>
            <h2 className="display mt-3 text-4xl uppercase">{s.title}</h2>
            <p className="mt-3 font-serif text-lg text-muted">{s.body}</p>
          </article>
        ))}
      </section>
      <section aria-label="Specs" className="bg-foreground py-20 text-background">
        <dl className="wrap grid gap-6 sm:grid-cols-2">
          {data.specs.map((s) => (
            <div key={s.label}>
              <dt className="meta opacity-70">{s.label}</dt>
              <dd className="display text-6xl text-[#8a6512]">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="on-accent bg-accent py-24 text-center text-background">
        <h2 className="display text-[clamp(3rem,12vw,10rem)] uppercase">Available now.</h2>
        <Link href="/contact" className="btn btn-paper mt-8">
          Say hello
        </Link>
      </section>
    </>
  );
}

export function Keynote({ data }: { data: KeynoteData }) {
  const calm = useReducedMotion();
  if (calm) return <Static data={data} />;
  return (
    <>
      <Intro />
      <Open stage={data.stage} />
      <Chapters steps={data.steps} />
      <Unfold fold={data.fold} />
      <Film frames={[...data.steps.map((t) => ({ image: t.image, alt: t.alt, title: t.title })), { image: data.fold.image, alt: data.fold.alt, title: data.fold.title }]} />
      <Spin contact={data.contact} count={data.count} />
      <Specs specs={data.specs} stack={data.stack} gauge={data.gauge} />
      <Finale />
    </>
  );
}
