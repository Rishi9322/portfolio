import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { projectGroups, allProjects } from "@/lib/projects";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Every public project Rishi Poddar has shipped — AI and machine learning pipelines, full-stack products, AI automations, and front-end experiments.",
};

export default function ProjectsPage() {
  const liveCount = allProjects.filter((p) => p.live).length;
  // Running project number per group, computed up front (no mutation while rendering).
  const starts = projectGroups.reduce<number[]>(
    (acc, g, i) => [...acc, (acc[i - 1] ?? 0) + (projectGroups[i - 1]?.projects.length ?? 0)],
    []
  );

  return (
    <div className="wrap pb-24 pt-14">
      <header className="border-b border-border pb-10">
        <p className="meta text-accent">
          {allProjects.length} projects · {liveCount} live
        </p>
        <h1 className="display mt-4 text-[clamp(4rem,15vw,15rem)] uppercase leading-[0.82]">
          The <span className="aside normal-case text-accent">archive</span>
        </h1>
        <p className="mt-8 max-w-2xl font-serif text-xl text-muted sm:text-2xl">
          Everything I have built in public. The ones with a case study get the full story in{" "}
          <Link href="/work" className="link">
            Work
          </Link>
          , and the rest are on{" "}
          <a href={site.social.github} target="_blank" rel="noreferrer" className="link">
            GitHub
          </a>
          .
        </p>
      </header>

      {projectGroups.map((group, gi) => (
        <section key={group.id} aria-labelledby={`${group.id}-heading`} className="pt-20">
          <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-end">
            <h2 id={`${group.id}-heading`} className="display text-[clamp(2.75rem,7vw,6.5rem)] uppercase">
              {group.title}
            </h2>
            <p className="max-w-sm font-serif text-lg text-muted md:text-right">{group.note}</p>
          </div>

          <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {group.projects.map((p, pi) => {
              const n = starts[gi] + pi + 1;
              return (
                <li key={p.name}>
                  <article className="card-lift group flex h-full flex-col">
                    {p.image ? (
                      <div className="zoom-frame relative aspect-16/10 overflow-hidden rounded-md border border-border bg-subtle transition-colors group-hover:border-accent">
                        <Image
                          src={p.image}
                          alt={p.imageAlt ?? `Screenshot of ${p.name}`}
                          fill
                          sizes="(min-width: 1024px) 352px, (min-width: 640px) 45vw, 100vw"
                          className="object-cover object-top"
                        />
                      </div>
                    ) : (
                      <div
                        aria-hidden="true"
                        className="zoom-frame relative aspect-16/10 overflow-hidden rounded-md border border-border bg-subtle transition-colors group-hover:border-accent"
                        style={{
                          backgroundImage:
                            "radial-gradient(color-mix(in srgb, var(--foreground) 22%, transparent) 1px, transparent 1px)",
                          backgroundSize: "16px 16px",
                        }}
                      >
                        <span
                          className="display absolute -bottom-5 left-5 text-accent"
                          style={{ fontSize: "10rem", lineHeight: 0.8 }}
                        >
                          {p.name[0]}
                        </span>
                      </div>
                    )}

                    <div className="mt-5 flex items-baseline justify-between gap-4">
                      <span className="meta text-accent">{String(n).padStart(2, "0")}</span>
                      <span className="meta text-muted">{p.year}</span>
                    </div>
                    <h3 className="display mt-2 text-4xl uppercase transition-colors group-hover:text-accent">
                      {p.name}
                    </h3>
                    <p className="mt-3 font-serif text-lg text-muted">{p.blurb}</p>
                    {!p.image && p.panelNote && (
                      <p className="mt-2 text-sm font-semibold text-accent">{p.panelNote}</p>
                    )}
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {p.stack.map((t) => (
                        <li key={t} className="meta rounded-full border border-border px-2.5 py-1 normal-case tracking-normal">
                          {t}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-auto flex flex-wrap gap-x-6 pt-3 text-sm [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center">
                      {p.caseStudy && (
                        <Link href={`/work/${p.caseStudy}`} className="link">
                          Case study
                        </Link>
                      )}
                      {p.live && (
                        <a href={p.live} target="_blank" rel="noreferrer" className="link">
                          {p.liveLabel ?? "Live site"}
                        </a>
                      )}
                      {p.repo && (
                        <a href={p.repo} target="_blank" rel="noreferrer" className="link">
                          Source
                        </a>
                      )}
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
