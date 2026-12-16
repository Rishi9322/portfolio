import Link from "next/link";
import { site, nav } from "@/lib/site";
import { CookieSettingsLink } from "./CookieSettingsLink";

/* The closing call to action lives here so every page ends on the same invitation. */
const link = "inline-flex min-h-11 items-center transition-colors hover:text-teal";

export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-border bg-background">
      {/* Teal strip: a quiet ticker of what the invitation is for. */}
      <div className="marquee overflow-hidden bg-teal py-3 text-background" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((k) => (
            <p key={k} className="meta flex shrink-0 items-center whitespace-nowrap">
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i} className="px-6">
                  Open to work ✺ Freelance ✺ Full-time ✺ Mumbai &amp; remote ✺
                </span>
              ))}
            </p>
          ))}
        </div>
      </div>

      <div className="wrap pb-10 pt-16 sm:pt-24">
        <p className="meta flex items-center gap-2.5 text-teal">
          <span className="size-2 rounded-full bg-teal" aria-hidden="true" />
          Hiring, freelance, or just curious?
        </p>
        <Link href="/contact" className="group mt-5 block">
          <span className="display block text-[clamp(4rem,17vw,17rem)] uppercase leading-[0.8] transition-colors duration-300 group-hover:text-accent">
            Let&rsquo;s build
          </span>
          <span className="display flex items-center gap-[0.12em] text-[clamp(4rem,17vw,17rem)] uppercase leading-[0.8]">
            <span className="aside normal-case text-teal transition-colors duration-300 group-hover:text-foreground">
              something
            </span>
            <span
              aria-hidden="true"
              className="inline-grid size-[0.62em] place-items-center rounded-full bg-accent text-background transition-transform duration-300 group-hover:rotate-45 group-hover:scale-110"
            >
              <svg viewBox="0 0 24 24" className="size-[48%]" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 18 18 6M8 6h10v10" />
              </svg>
            </span>
          </span>
        </Link>

        <div className="mt-16 grid gap-10 border-t border-border pt-8 text-sm sm:grid-cols-3">
          <div>
            <p className="meta text-muted">Made by Rishi</p>
            <p className="mt-3 max-w-xs font-serif text-lg">
              I take ideas from concept to reality, in whatever medium the idea needs.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-6">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ul>
            <li>
              <a href={site.social.github} className={link}>
                GitHub
              </a>
            </li>
            <li>
              <a href={site.social.linkedin} className={link}>
                LinkedIn
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className={link}>
                {site.email}
              </a>
            </li>
          </ul>
        </div>

        <div className="mt-12 flex flex-wrap items-end justify-between gap-6">
          <p className="meta max-w-2xl normal-case tracking-normal text-muted">
            © {new Date().getFullYear()} Rishi. Built with Next.js. Analytics cookies (Google Analytics,
            Microsoft Clarity) load only if you accept them. <CookieSettingsLink />
          </p>
          <a href="#top" className="btn btn-line">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
