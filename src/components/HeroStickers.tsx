"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";

/*
  Loose stickers on the hero: grab one and fling it around the frame. Purely
  decorative, so hidden from assistive tech and from small screens.
*/
function Sticker({
  className,
  rotate,
  children,
  area,
}: {
  className: string;
  rotate: number;
  children: React.ReactNode;
  area: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <motion.div
      drag
      dragConstraints={area}
      dragElastic={0.2}
      dragMomentum
      initial={{ rotate, opacity: 0, scale: 0.6 }}
      animate={{ rotate, opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 18, delay: 1 }}
      whileHover={{ scale: 1.06 }}
      whileDrag={{ scale: 1.12, rotate: rotate * -1.5, cursor: "grabbing" }}
      className={`pointer-events-auto absolute cursor-grab select-none touch-none ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function HeroStickers({ projects }: { projects: number }) {
  const area = useRef<HTMLDivElement>(null);
  const calm = useReducedMotion();
  if (calm) return null;
  return (
    <div ref={area} aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 hidden md:block">
      <Sticker area={area} rotate={-8} className="left-[67%] top-[17%]">
        <span className="meta block rounded-full bg-teal px-5 py-3 text-background">Open to work</span>
      </Sticker>
      <Sticker area={area} rotate={6} className="left-[74%] top-[36%]">
        <span className="display block rounded-md bg-foreground px-5 py-3 text-3xl uppercase text-background">
          {projects} projects shipped
        </span>
      </Sticker>
      <Sticker area={area} rotate={-3} className="left-[70%] top-[57%]">
        <span className="aside block rounded-full border border-foreground px-6 py-2 text-3xl">posters first</span>
      </Sticker>
      <Sticker area={area} rotate={0} className="left-[83%] top-[10%]">
        <svg viewBox="0 0 120 120" className="size-32 animate-[spin_18s_linear_infinite]">
          <defs>
            <path id="ring" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
          </defs>
          <circle cx="60" cy="60" r="58" className="fill-accent" />
          <text className="fill-background font-mono text-[10px]">
            <textPath href="#ring" textLength="268" lengthAdjust="spacing">SOFTWARE ENGINEER · DESIGNER · </textPath>
          </text>
          <text x="60" y="68" textAnchor="middle" className="fill-background text-3xl">
            ✺
          </text>
        </svg>
      </Sticker>
    </div>
  );
}
