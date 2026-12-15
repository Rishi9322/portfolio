import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getWork, getWorkBySlug } from "@/lib/content";
import { ConnectForm } from "@/components/ConnectForm";
import { Poster } from "@/components/Poster";
import { CaseStudyEnd } from "@/components/CaseStudyEnd";
import { ChapterRail, type Chapter } from "@/components/ChapterRail";
import { ReadingProgress } from "@/components/ReadingProgress";
import { site } from "@/lib/site";

const slugify = (t: string) =>
  t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export function generateStaticParams() {
  return getWork().map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const entry = getWorkBySlug(slug);
  if (!entry) return {};
  return {
    title: entry.frontmatter.title,
    description: entry.frontmatter.description,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      title: entry.frontmatter.title,
      description: entry.frontmatter.description,
      type: "article",
      url: `/work/${slug}`,
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getWorkBySlug(slug);
  if (!entry) notFound();

  const chapters: Chapter[] = [...entry.content.matchAll(/^## (.+)$/gm)].map((m) => ({
    id: slugify(m[1]),
    label: m[1].trim(),
  }));
  const all = getWork();
  const next = all[(all.findIndex((w) => w.slug === slug) + 1) % all.length];
  const fm = entry.frontmatter;
  const facts = [
    ["Year", fm.date.slice(0, 4)],
    ["Status", fm.live ? "Live" : "Open source"],
    ["Stack", (fm.tags ?? []).join(" · ")],
    ["Read", `${entry.readingTimeMinutes} min`],
  ].filter(([, v]) => v);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: entry.frontmatter.title,
    description: entry.frontmatter.description,
    author: { "@type": "Person", name: site.author, url: site.url },
    datePublished: entry.frontmatter.date,
    url: `${site.url}/work/${slug}`,
  };

  return (
    <article className="pb-24">
      <ReadingProgress />

      <header className="wrap pt-10 sm:pt-14">
        <Link href="/work" className="meta inline-flex min-h-11 items-center text-muted hover:text-accent">
          ← All work
        </Link>
        <h1 className="display mt-4 text-[clamp(3.5rem,13vw,13rem)] uppercase leading-[0.84]">
          {fm.title}
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <p className="aside text-[clamp(1.6rem,3vw,2.75rem)] leading-[1.08] lg:col-span-8">
            {fm.outcome}
          </p>
          <div className="lg:col-span-4">
            <div className="flex flex-wrap gap-3">
              {fm.live && (
                <a href={fm.live} className="btn btn-solid">
                  View live
                </a>
              )}
              {fm.repo && (
                <a href={fm.repo} className="btn btn-line">
                  Source on GitHub
                </a>
              )}
            </div>
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-2 border-y border-border sm:grid-cols-4">
          {facts.map(([k, v]) => (
            <div key={k} className="border-b border-border px-0 py-5 sm:border-b-0 sm:border-l sm:px-5 sm:first:border-l-0 sm:first:pl-0">
              <dt className="meta text-muted">{k}</dt>
              <dd className="mt-1.5 text-lg font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
      </header>

      {fm.hero && (
        <div className="wrap mt-10">
          <div className="relative aspect-video overflow-hidden rounded-md border border-border bg-subtle">
            <Image
              src={fm.hero}
              alt={fm.heroAlt ?? ""}
              fill
              priority
              sizes="(min-width: 1152px) 1112px, 100vw"
              className="object-cover object-top"
            />
          </div>
        </div>
      )}

      <div className="wrap mt-16 grid gap-10 lg:grid-cols-12 lg:gap-12">
        <aside className="lg:col-span-3">
          <ChapterRail chapters={chapters} />
          <div className="mt-8 hidden w-40 lg:block">
            <Poster
              title={fm.title}
              tags={fm.tags}
              year={fm.date.slice(0, 4)}
              status={fm.live ? "Live" : "Open source"}
              src={fm.poster}
              sizes="160px"
            />
          </div>
        </aside>
        <div className="prose lg:col-span-9">
          <MDXRemote
            source={entry.content}
            components={{
              h2: ({ children }) => <h2 id={slugify(String(children))}>{children}</h2>,
            }}
          />
        </div>
      </div>

      <CaseStudyEnd slug={slug} />

      {/* Next study: the page ends by pointing forward. */}
      {next && next.slug !== slug && (
        <Link
          href={`/work/${next.slug}`}
          className="group wrap mt-24 block border-t border-border pt-8"
        >
          <span className="meta text-muted">Next case study</span>
          <span className="display mt-3 flex items-baseline justify-between gap-6 text-[clamp(3rem,10vw,9rem)] uppercase leading-[0.85] transition-colors group-hover:text-accent">
            {next.frontmatter.title}
            <span aria-hidden="true" className="shrink-0 transition-transform duration-300 group-hover:translate-x-3">
              →
            </span>
          </span>
        </Link>
      )}

      <footer className="wrap mt-20">
        <div className="max-w-2xl rounded-md border border-border bg-subtle p-7">
          <ConnectForm compact />
        </div>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </article>
  );
}
