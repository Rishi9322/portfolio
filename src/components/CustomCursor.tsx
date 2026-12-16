"use client";

import { useEffect, useRef } from "react";

/*
  A vermilion ring that trails the pointer and swells over links and buttons,
  plus a gentle magnetic pull on .btn. Added on top of the native cursor, never
  instead of it. Fine pointers only; skipped under reduced motion.
*/
export function CustomCursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const r = ring.current;
    const d = dot.current;
    if (!fine || calm || !r || !d) return;

    let tx = -100;
    let ty = -100;
    let x = tx;
    let y = ty;
    let scale = 1;
    let target = 1;
    let raf = 0;
    let magnet: HTMLElement | null = null;

    const reset = () => {
      if (magnet) {
        magnet.style.translate = "";
        magnet = null;
      }
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      r.style.opacity = d.style.opacity = "1";
      const el = (e.target as HTMLElement | null)?.closest?.("a,button,summary,[role=button]") ?? null;
      target = el ? 2.2 : 1;
      const btn = (e.target as HTMLElement | null)?.closest?.<HTMLElement>(".btn") ?? null;
      if (btn !== magnet) reset();
      if (btn) {
        const b = btn.getBoundingClientRect();
        btn.style.translate = `${(e.clientX - (b.left + b.width / 2)) * 0.22}px ${(e.clientY - (b.top + b.height / 2)) * 0.3}px`;
        magnet = btn;
      }
    };
    const leave = () => {
      r.style.opacity = d.style.opacity = "0";
      reset();
    };
    const down = () => (target = 0.7);
    const up = () => (target = 1);
    const tick = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      scale += (target - scale) * 0.2;
      r.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) scale(${scale})`;
      d.style.transform = `translate(${tx}px,${ty}px) translate(-50%,-50%)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      reset();
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60] hidden [@media(pointer:fine)]:block">
      <div
        ref={ring}
        className="absolute left-0 top-0 size-10 rounded-full border border-accent opacity-0 transition-opacity duration-200"
      />
      <div ref={dot} className="absolute left-0 top-0 size-1.5 rounded-full bg-accent opacity-0 transition-opacity duration-200" />
    </div>
  );
}
