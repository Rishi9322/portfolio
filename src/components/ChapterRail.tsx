"use client";

import { useEffect, useState } from "react";

export type Chapter = { id: string; label: string };

/*
  Sticky table of contents built from the study's own "##" headings. The
  chapter on screen is marked with aria-current and a lit marker. On small
  screens it becomes a horizontal strip above the text.
*/
export function ChapterRail({ chapters }: { chapters: Chapter[] }) {
  const [active, setActive] = useState(chapters[0]?.id);

  useEffect(() => {
    const els = chapters.map((c) => document.getElementById(c.id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [chapters]);

  return (
    <nav aria-label="Chapters" className="lg:sticky lg:top-24">
      <p className="meta mb-3 hidden text-muted lg:block">Chapters</p>
      <ol className="-mx-1 flex gap-1 overflow-x-auto lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible">
        {chapters.map((c, i) => {
          const on = c.id === active;
          return (
            <li key={c.id} className="shrink-0">
              <a
                href={`#${c.id}`}
                aria-current={on ? "location" : undefined}
                className={`group flex min-h-11 items-center gap-3 px-1 transition-colors hover:text-accent ${
                  on ? "text-accent" : "text-foreground/70"
                }`}
              >
                <span className="meta w-5 tabular-nums">0{i + 1}</span>
                <span
                  aria-hidden="true"
                  className={`hidden h-px bg-accent transition-all duration-300 lg:block ${on ? "w-8" : "w-3 group-hover:w-6"}`}
                />
                <span className="text-sm font-semibold">{c.label}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
