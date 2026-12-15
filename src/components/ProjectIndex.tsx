"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring, AnimatePresence } from "motion/react";

export type IndexItem = {
  slug: string;
  title: string;
  outcome: string;
  tags: string[];
  year: string;
  live: boolean;
  image?: string;
  imageAlt?: string;
};

/*
  Selected work as a typographic index. Each row is a real link at full width;
  on a fine pointer a screenshot floats after the cursor on a spring, on touch
  (and for keyboard focus) the screenshot is inline so nothing depends on hover.
*/
export function ProjectIndex({ items }: { items: IndexItem[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const calm = useReducedMotion();
  const box = useRef<HTMLUListElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 });

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    x.set(e.clientX + 28);
    y.set(e.clientY - 120);
  };

  const active = hover !== null ? items[hover] : null;

  return (
    <>
      <ul ref={box} onPointerMove={onMove} onPointerLeave={() => setHover(null)} className="border-t border-border">
        {items.map((it, i) => (
          <li key={it.slug} className="border-b border-border">
            <Link
              href={`/work/${it.slug}`}
              onPointerEnter={(e) => {
                if (e.pointerType !== "mouse") return;
                // Place the preview at the cursor straight away (no move needed after a scroll).
                x.set(e.clientX + 28);
                y.set(e.clientY - 120);
                setHover(i);
              }}
              onFocus={() => setHover(i)}
              onBlur={() => setHover(null)}
              className="group grid grid-cols-[auto_1fr] items-baseline gap-x-5 gap-y-3 py-7 transition-[padding,color] duration-300 hover:pl-3 hover:text-accent focus-visible:pl-3 md:grid-cols-[5rem_1fr_auto] md:gap-x-8 md:py-10"
            >
              <span className="meta text-muted group-hover:text-accent">0{i + 1}</span>
              <span className="display text-[clamp(2.75rem,8vw,7.5rem)] uppercase">{it.title}</span>
              <span className="meta col-start-2 flex flex-wrap gap-x-4 gap-y-1 text-muted md:col-start-3 md:justify-end">
                <span>{it.year}</span>
                <span>{it.live ? "Live" : "Open source"}</span>
              </span>

              {/* Inline preview for touch: always rendered under 1024px. */}
              {it.image && (
                <span className="relative col-span-full mt-2 block aspect-16/9 overflow-hidden rounded-md border border-border lg:hidden">
                  <Image src={it.image} alt={it.imageAlt ?? ""} fill sizes="100vw" className="object-cover object-top" />
                </span>
              )}
              <span className="col-start-2 max-w-2xl font-serif text-lg text-muted md:text-xl">{it.outcome}</span>
            </Link>
          </li>
        ))}
      </ul>

      {/* Cursor-following preview: desktop mouse only. */}
      <AnimatePresence>
        {active?.image && !calm && (
          <motion.div
            key={active.slug}
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: -2 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.22 }}
            style={{ x: sx, y: sy }}
            className="pointer-events-none fixed left-0 top-0 z-40 hidden aspect-4/3 w-[min(32vw,26rem)] overflow-hidden rounded-md border border-foreground/30 bg-subtle lg:block"
          >
            <Image src={active.image} alt="" fill sizes="26rem" className="object-cover object-top" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
