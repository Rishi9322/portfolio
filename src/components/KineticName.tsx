"use client";

import { useEffect, useRef } from "react";

/*
  The hero signature. Every letter is a live variable-font glyph: the closer
  the pointer gets, the wider and lighter it breathes (wdth 75 -> 100,
  wght 800 -> 300), then it springs back. Values are written straight to the
  DOM in one rAF loop, so there are no React re-renders while it moves.
  Touch and reduced-motion visitors get the static heavy cut.
*/
const RADIUS = 260; // px of influence around the pointer

export function KineticName({ lines }: { lines: string[] }) {
  const root = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm) return;

    const glyphs = Array.from(el.querySelectorAll<HTMLElement>("[data-glyph]"));
    const state = glyphs.map(() => ({ t: 0, target: 0 }));
    let px = -9999;
    let py = -9999;
    let raf = 0;
    let running = false;

    const frame = () => {
      let moving = false;
      glyphs.forEach((g, i) => {
        const s = state[i];
        const r = g.getBoundingClientRect();
        const d = Math.hypot(px - (r.left + r.width / 2), py - (r.top + r.height / 2));
        s.target = Math.max(0, 1 - d / RADIUS) ** 1.6;
        s.t += (s.target - s.t) * 0.14;
        if (Math.abs(s.target - s.t) > 0.002) moving = true;
        else s.t = s.target;
        g.style.fontVariationSettings = `"wdth" ${75 + 25 * s.t}, "wght" ${800 - 520 * s.t}`;
      });
      if (moving) raf = requestAnimationFrame(frame);
      else running = false;
    };
    const kick = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    };
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      kick();
    };
    const onLeave = () => {
      px = py = -9999;
      kick();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <h1
      ref={root}
      className="display select-none text-[clamp(4.5rem,min(30vw,25svh),16rem)] lg:text-[clamp(4.5rem,min(21vw,25svh),16rem)] uppercase leading-[0.82] tracking-[-0.03em]"
    >
      <span className="sr-only">{lines.join(" ")}</span>
      {lines.map((line, li) => (
        <span key={line} aria-hidden="true" className="block overflow-hidden whitespace-nowrap py-[0.04em]">
          <span className="rise block" style={{ "--i": li } as React.CSSProperties}>
            {[...line].map((ch, ci) => (
              <span
                key={ci}
                data-glyph
                className="inline-block"
                style={{ fontVariationSettings: '"wdth" 75, "wght" 800' }}
              >
                {ch === " " ? " " : ch}
              </span>
            ))}
          </span>
        </span>
      ))}
    </h1>
  );
}
