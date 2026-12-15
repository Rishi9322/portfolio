import type { Metadata } from "next";
import Link from "next/link";
import { getFeedPosts } from "@/lib/content";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Build-in-public engineering and creative process — case-study breakdowns, tutorials, and essays on design, code, and photography.",
};

export default function BlogPage() {
  const posts = getFeedPosts();
  return (
    <div className="wrap pb-24 pt-14">
      <header className="border-b border-border pb-10">
        <p className="meta text-accent">Blog · {posts.length} posts</p>
        <h1 className="display mt-4 text-[clamp(4rem,15vw,15rem)] uppercase leading-[0.82]">
          Field <span className="aside normal-case text-accent">notes</span>
        </h1>
        <p className="mt-8 max-w-2xl font-serif text-xl text-muted sm:text-2xl">
          Build-in-public engineering, design decisions, and the creative process behind the work.
          Posts marked Medium live on{" "}
          <a href="https://medium.com/@rishipoddarr" target="_blank" rel="noreferrer" className="link">
            my Medium
          </a>{" "}
          and open there.
        </p>
      </header>

      <ol>
        {posts.map((p, i) => {
          const inner = (
            <>
              <span aria-hidden="true" className="display text-[clamp(3rem,7vw,6rem)] leading-none text-foreground/40 transition-colors group-hover:text-accent">
                {String(posts.length - i).padStart(2, "0")}
              </span>
              <span className="block">
                <span className="meta flex flex-wrap gap-x-4 text-muted">
                  <time dateTime={p.date}>{formatDate(p.date, "long")}</time>
                  <span>{p.readingTimeMinutes} min read</span>
                  {p.external && <span className="text-accent">on {p.source} ↗</span>}
                </span>
                <span className="display mt-3 block text-[clamp(2rem,4.6vw,4.25rem)] leading-[0.98] transition-colors group-hover:text-accent">
                  {p.title}
                </span>
                <span className="mt-4 block max-w-2xl font-serif text-lg text-muted">{p.description}</span>
              </span>
            </>
          );
          const cls =
            "group grid grid-cols-[4.25rem_1fr] items-start gap-x-4 py-10 sm:grid-cols-[8.5rem_1fr] transition-[padding] duration-300 hover:pl-3";
          return (
            <li key={p.key} className="border-b border-border">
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
      </ol>
    </div>
  );
}
