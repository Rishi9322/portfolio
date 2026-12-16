"use client";

import { useEffect } from "react";

/* Buttons lean a few pixels toward the pointer. Fine pointers only; off under reduced motion. */
export function MagneticButtons() {
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm) return;

    let magnet: HTMLElement | null = null;
    const reset = () => {
      if (magnet) magnet.style.translate = "";
      magnet = null;
    };
    const move = (e: PointerEvent) => {
      const btn = (e.target as HTMLElement | null)?.closest?.<HTMLElement>(".btn") ?? null;
      if (btn !== magnet) reset();
      if (!btn) return;
      const b = btn.getBoundingClientRect();
      btn.style.translate = `${(e.clientX - (b.left + b.width / 2)) * 0.22}px ${(e.clientY - (b.top + b.height / 2)) * 0.3}px`;
      magnet = btn;
    };

    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
      reset();
    };
  }, []);

  return null;
}
