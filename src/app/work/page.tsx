import type { Metadata } from "next";
import Link from "next/link";
import { Cover } from "@/components/Cover";
import { PageHead } from "@/components/PageHead";
import { Poster } from "@/components/Poster";
import { getWork } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Deep case studies of products Rishi has taken from concept to reality — the launch poster first, then problem, process, build, and outcome.",
};

export default function WorkPage() {
  const work = getWork();
  return (
    <div className="wrap pb-24 pt-14">
      <PageHead title="Work">
        Each project starts as a poster, then gets told properly — what it set
        out to do, what shipped, and what it taught me. For the full repository
        list, see{" "}
        <Link href="/projects" className="link">
          Projects
        </Link>
        .
      </PageHead>

      <ul className="divide-y divide-border">
        {work.map((w, i) => (
          <li key={w.slug}>
            <Link
              href={`/work/${w.slug}`}
              className="card-lift group grid gap-8 py-12 md:grid-cols-12"
            >
              <div className="zoom-frame max-w-52 overflow-hidden rounded-sm md:col-span-3 md:max-w-none">
                <Poster
                  title={w.frontmatter.title}
                  tags={w.frontmatter.tags}
                  year={w.frontmatter.date.slice(0, 4)}
                  status={w.frontmatter.live ? "Live" : "Open source"}
                  src={w.frontmatter.poster}
                  sizes="(min-width: 768px) 22vw, 50vw"
                />
              </div>
              <div className="md:col-span-9">
                <h2 className="display text-4xl group-hover:text-accent sm:text-5xl">
                  {w.frontmatter.title}
                </h2>
                <p className="mt-3 max-w-2xl font-serif text-xl text-muted">
                  {w.frontmatter.outcome}
                </p>
                <div className="zoom-frame mt-6 max-w-2xl overflow-hidden rounded-md">
                  <Cover
                    src={w.frontmatter.hero}
                    alt={w.frontmatter.heroAlt}
                    title={w.frontmatter.title}
                    sizes="(min-width: 768px) 55vw, 100vw"
                    priority={i === 0}
                    className="aspect-video"
                  />
                </div>
                <span className="link mt-3 inline-flex min-h-11 items-center">Read the case study</span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
