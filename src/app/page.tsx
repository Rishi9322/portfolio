import Image from "next/image";
import Link from "next/link";
import { KineticName } from "@/components/KineticName";
import { LocalClock } from "@/components/LocalClock";
import { Marquee } from "@/components/Marquee";
import { ProjectIndex } from "@/components/ProjectIndex";
import { ResumeLink } from "@/components/ResumeLink";
import { ScrollWords } from "@/components/ScrollWords";
import { getWork, getFeedPosts } from "@/lib/content";
import { formatDate } from "@/lib/format";
import { allProjects } from "@/lib/projects";

const STATEMENT =
  "A project doesn’t get a line of code until it has a headline, a promise and a poster. If the poster doesn’t make sense, the product won’t either.";

export default function Home() {
  const work = getWork();
  const featured = work.filter((w) => w.frontmatter.featured);
  const index = (featured.length ? featured : work).map((w) => ({
    slug: w.slug,
    title: w.frontmatter.title,
    outcome: w.frontmatter.outcome,
    tags: w.frontmatter.tags ?? [],
    year: w.frontmatter.date.slice(0, 4),
    live: Boolean(w.frontmatter.live),
    image: w.frontmatter.hero,
    imageAlt: w.frontmatter.heroAlt,
  }));
  const posts = getFeedPosts().slice(0, 3);
  const liveProjects = allProjects.filter((p) => p.live).length;

  const stats = [
    { n: allProjects.length, label: "public projects" },
    { n: liveProjects, label: "live on the web" },
    { n: work.length, label: "full case studies" },
  ];

  return (
    <>
      {/* Hero — the name is the instrument. */}
      <section className="relative flex min-h-[calc(100svh-3.5rem)] flex-col justify-between overflow-hidden">
        <div className="wrap meta flex w-full flex-wrap items-center justify-between gap-x-6 gap-y-2 pt-6 text-muted">
          <span className="flex items-center gap-2.5 text-foreground">
            <span className="relative flex size-2.5">
              <span className="ping absolute inset-0 rounded-full" aria-hidden="true" />
              <span className="relative size-2.5 rounded-full bg-accent" />
            </span>
            Open to work
          </span>
          <LocalClock />
          <span>Portfolio &rsquo;26</span>
        </div>

        <div className="wrap grid w-full items-center gap-10 py-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <KineticName lines={["Rishi", "Poddar"]} />
          </div>

          {/* Two featured studies fill the right side: the poster wall, in screenshots. */}
          <ul className="relative hidden lg:col-span-4 lg:flex lg:flex-col lg:gap-5" aria-label="Featured case studies">
            {index.slice(0, 2).map((it, i) => (
              <li key={it.slug} className={i === 0 ? "-rotate-2" : "ml-8 rotate-2"}>
                <Link
                  href={`/work/${it.slug}`}
                  className="card-lift group block rounded-md border border-border bg-subtle p-2 transition-colors hover:border-accent"
                >
                  <span className="zoom-frame relative block aspect-16/10 overflow-hidden rounded-sm">
                    {it.image && (
                      <Image
                        src={it.image}
                        alt={it.imageAlt ?? ""}
                        fill
                        priority
                        sizes="(min-width: 1024px) 24vw, 0px"
                        className="object-cover object-top"
                      />
                    )}
                  </span>
                  <span className="flex items-baseline justify-between gap-3 px-1 pb-1 pt-3">
                    <span className="display text-2xl uppercase transition-colors group-hover:text-accent">
                      {it.title}
                    </span>
                    <span className="meta shrink-0 text-muted">{it.year}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="wrap grid w-full items-end gap-8 pb-10 lg:grid-cols-12">
          <p className="aside text-[clamp(1.75rem,3.6vw,3.25rem)] leading-[1.02] lg:col-span-7">
            designs the poster, then ships the product.
          </p>
          <div className="flex flex-col gap-6 lg:col-span-5 lg:items-end">
            <p className="max-w-md font-serif text-lg text-muted lg:text-right">
              Software engineer in Mumbai building AI products, from the first sketch to a live URL.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/work" className="btn btn-solid">
                See the work
              </Link>
              <ResumeLink className="btn btn-line">Resume (PDF)</ResumeLink>
            </div>
          </div>
        </div>
      </section>

      <Marquee words={["AI products", "Full-stack", "Machine learning", "Posters", "Photography", "Shipped"]} />

      {/* Statement — the one scroll-linked moment. */}
      <section aria-labelledby="idea-heading" className="wrap py-28 sm:py-40">
        <h2 id="idea-heading" className="meta text-accent">
          The idea
        </h2>
        <ScrollWords
          text={STATEMENT}
          className="display mt-8 max-w-5xl text-[clamp(2.25rem,5.6vw,5.5rem)] leading-[1] normal-case tracking-[-0.025em]"
        />
        <dl className="mt-20 grid gap-10 border-t border-border pt-10 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label}>
              <dd className="display text-[clamp(4rem,9vw,8rem)] leading-[0.85] text-accent">{s.n}</dd>
              <dt className="meta mt-3 text-muted">{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* Selected work — the index. */}
      <section aria-labelledby="work-heading" className="wrap pb-28 sm:pb-40">
        <div className="mb-10 flex items-end justify-between gap-6">
          <h2 id="work-heading" className="display text-[clamp(3rem,9vw,8rem)] uppercase">
            Selected <span className="aside normal-case">work</span>
          </h2>
          <Link href="/work" className="meta inline-flex min-h-11 shrink-0 items-center hover:text-accent">
            All case studies →
          </Link>
        </div>
        <ProjectIndex items={index} />
        <p className="mt-12 font-serif text-lg text-muted">
          Everything else lives in{" "}
          <Link href="/projects" className="link">
            Projects
          </Link>
          : {allProjects.length} public repos, {liveProjects} of them live.
        </p>
      </section>

      {/* Now + writing */}
      <section className="wrap grid gap-16 border-t border-border py-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="meta text-accent">Right now</h2>
          <dl className="mt-6 flex flex-col gap-8">
            <div>
              <dt className="meta text-muted">Working on</dt>
              <dd className="mt-2 font-serif text-xl">
                DentSeg: U-Net ablations and the OralVisionX research workstation.
              </dd>
            </div>
            <div>
              <dt className="meta text-muted">Last shipped</dt>
              <dd className="mt-2 font-serif text-xl">
                SentimentAI, a fine-tuned FinBERT reading Indian market news.
              </dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-8">
          <div className="flex items-end justify-between gap-6">
            <h2 className="display text-[clamp(2.5rem,5vw,4.5rem)] uppercase">
              Latest <span className="aside normal-case">writing</span>
            </h2>
            <Link href="/blog" className="meta inline-flex min-h-11 shrink-0 items-center hover:text-accent">
              All posts →
            </Link>
          </div>
          <ul className="mt-6 divide-y divide-border border-t border-border">
            {posts.map((p) => {
              const inner = (
                <>
                  <p className="meta text-muted sm:pt-2">
                    {formatDate(p.date)}
                    {p.external ? <span className="block">on {p.source}</span> : null}
                  </p>
                  <div>
                    <h3 className="display text-2xl transition-colors group-hover:text-accent sm:text-3xl">
                      {p.title}
                    </h3>
                    <p className="mt-2 font-serif text-lg text-muted">{p.description}</p>
                  </div>
                </>
              );
              const cls = "group grid gap-2 py-7 sm:grid-cols-[9rem_1fr] sm:gap-6";
              return (
                <li key={p.key}>
                  {p.external ? (
                    <a href={p.href} target="_blank" rel="noreferrer" className={cls}>
                      {inner}
                    </a>
                  ) : (
                    <Link href={p.href} className={cls}>
                      {inner}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
