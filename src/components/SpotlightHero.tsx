"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/*
  Darkroom hero. The name sits dim on the dark page; a light follows the
  pointer and reveals the posters underneath with the name lit in vermilion.
  Hold the button to flood the frame. With no pointer the light drifts on its
  own. Everything is written to CSS variables in one rAF loop (no re-renders).
*/
type Item = { slug: string; title: string; image: string };

const MASK =
  "radial-gradient(circle var(--r) at var(--x) var(--y), #000 0%, #000 55%, transparent 100%)";

function Name({ className }: { className: string }) {
  return (
    <p
      className={`display select-none text-[clamp(4.5rem,min(32vw,31svh),21rem)] uppercase leading-[0.82] tracking-[-0.02em] ${className}`}
    >
      <span className="block">Rishi</span>
      <span className="block pl-[6vw]">Poddar</span>
    </p>
  );
}

export function SpotlightHero({ items }: { items: Item[] }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const sec = el.parentElement as HTMLElement;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const base = () => (window.innerWidth < 640 ? 170 : 290);
    let b = el.getBoundingClientRect();
    let tx = b.width * 0.6;
    let ty = b.height * 0.45;
    let x = tx;
    let y = ty;
    let r = base();
    let last = -1e9;
    let down = false;
    let raf = 0;

    const move = (e: PointerEvent) => {
      b = el.getBoundingClientRect();
      tx = e.clientX - b.left;
      ty = e.clientY - b.top;
      last = performance.now();
    };
    const onDown = () => {
      down = true;
    };
    const onUp = () => {
      down = false;
    };
    const tick = (t: number) => {
      b = el.getBoundingClientRect();
      if (b.bottom > 0 && b.top < window.innerHeight) {
        if (!calm && t - last > 2500) {
          tx = b.width * (0.5 + 0.3 * Math.sin(t / 2300));
          ty = b.height * (0.42 + 0.22 * Math.sin(t / 1700 + 1));
        }
        const tr = down ? Math.max(b.width, b.height) * 0.9 : base() + (calm ? 0 : Math.sin(t / 900) * 12);
        x += (tx - x) * 0.12;
        y += (ty - y) * 0.12;
        r += (tr - r) * 0.08;
        el.style.setProperty("--x", `${x}px`);
        el.style.setProperty("--y", `${y}px`);
        el.style.setProperty("--r", `${r}px`);
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", move, { passive: true });
    sec.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      sec.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return (
    <div
      ref={root}
      className="absolute inset-0 overflow-hidden"
      style={{ "--x": "60%", "--y": "45%", "--r": "290px" } as React.CSSProperties}
    >
      <h1 className="sr-only">Rishi Poddar</h1>

      {/* Unlit: the name, barely there. */}
      <div aria-hidden="true" className="wrap absolute inset-x-0 top-[13svh] z-0">
        <Name className="text-foreground/[0.12]" />
      </div>

      {/* Lit: posters drifting under the light, the name in vermilion. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0"
        style={{ WebkitMaskImage: MASK, maskImage: MASK }}
      >
        <div className="absolute inset-0 grid grid-cols-2 gap-2 lg:grid-cols-4">
          {items.slice(0, 4).map((it, i) => (
            <div key={it.slug} className="relative overflow-hidden">
              <div className={`poster-drift absolute inset-0 ${i % 2 ? "[animation-direction:alternate-reverse]" : ""}`}>
                <Image src={it.image} alt="" fill sizes="(min-width:1024px) 25vw, 50vw" priority={i < 2} className="object-cover object-top" />
              </div>
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-background/68" />
        <div className="wrap absolute inset-x-0 top-[13svh]">
          <Name className="text-accent" />
        </div>
      </div>
    </div>
  );
}
