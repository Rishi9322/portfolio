import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getPosts, getPostBySlug } from "@/lib/content";
import { ConnectForm } from "@/components/ConnectForm";
import { ReadingProgress } from "@/components/ReadingProgress";
import { formatDate } from "@/lib/format";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.frontmatter.title,
    description: post.frontmatter.description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      type: "article",
      publishedTime: post.frontmatter.date,
      modifiedTime: post.frontmatter.updated ?? post.frontmatter.date,
      url: `/blog/${slug}`,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const all = getPosts();
  const next = all[(all.findIndex((p) => p.slug === slug) + 1) % all.length];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.frontmatter.title,
    description: post.frontmatter.description,
    author: { "@type": "Person", name: site.author, url: site.url },
    datePublished: post.frontmatter.date,
    dateModified: post.frontmatter.updated ?? post.frontmatter.date,
    url: `${site.url}/blog/${slug}`,
  };

  return (
    <article className="wrap pb-24 pt-10 sm:pt-14">
      <ReadingProgress />
      <Link href="/blog" className="meta inline-flex min-h-11 items-center text-muted hover:text-accent">
        ← All posts
      </Link>
      <header className="border-b border-border pb-10">
        <p className="meta mt-4 flex flex-wrap gap-x-5 text-accent">
          <time dateTime={post.frontmatter.date}>{formatDate(post.frontmatter.date, "long")}</time>
          <span>{post.readingTimeMinutes} min read</span>
          {post.frontmatter.updated && <span>Updated {formatDate(post.frontmatter.updated, "long")}</span>}
        </p>
        <h1 className="display mt-5 max-w-5xl text-[clamp(2.75rem,8.5vw,8rem)] uppercase leading-[0.88]">
          {post.frontmatter.title}
        </h1>
        <p className="aside mt-8 max-w-3xl text-[clamp(1.4rem,2.6vw,2.25rem)] leading-[1.1] text-muted">
          {post.frontmatter.description}
        </p>
      </header>

      <div className="prose mx-auto mt-14 lg:ml-[calc((100%-68ch)/2)] lg:mr-0">
        <MDXRemote source={post.content} />
      </div>

      {next && next.slug !== slug && (
        <Link href={`/blog/${next.slug}`} className="group mt-24 block border-t border-border pt-8">
          <span className="meta text-muted">Keep reading</span>
          <span className="display mt-3 flex items-baseline justify-between gap-6 text-[clamp(2rem,6vw,5rem)] uppercase leading-[0.9] transition-colors group-hover:text-accent">
            {next.frontmatter.title}
            <span aria-hidden="true" className="shrink-0 transition-transform duration-300 group-hover:translate-x-3">
              →
            </span>
          </span>
        </Link>
      )}

      <footer className="mt-20 max-w-2xl rounded-md border border-border bg-subtle p-7">
        <ConnectForm compact />
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </article>
  );
}
