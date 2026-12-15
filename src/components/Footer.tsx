import Link from "next/link";
import { site, nav } from "@/lib/site";
import { CookieSettingsLink } from "./CookieSettingsLink";

/* The closing call to action lives here so every page ends on the same invitation. */
export function Footer() {
  return (
    <footer className="on-accent overflow-hidden bg-accent text-background">
      <div className="wrap pb-10 pt-16 sm:pt-24">
        <p className="meta">Hiring, freelance, or just curious?</p>
        <Link href="/contact" className="group mt-4 block" aria-label="Contact: let's build something">
          <span className="display block text-[clamp(4rem,17vw,17rem)] uppercase leading-[0.8]">
            Let&rsquo;s build
          </span>
          <span className="display flex items-center gap-[0.15em] text-[clamp(4rem,17vw,17rem)] uppercase leading-[0.8]">
            <span className="aside normal-case">something</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 group-hover:translate-x-[0.12em] group-hover:-translate-y-[0.06em]"
            >
              ↗
            </span>
          </span>
        </Link>

        <div className="mt-16 grid gap-10 border-t border-background/30 pt-8 text-sm sm:grid-cols-3">
          <div>
            <p className="meta">Made by Rishi</p>
            <p className="mt-3 max-w-xs font-serif text-lg">
              I take ideas from concept to reality, in whatever medium the idea needs.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-6">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-flex min-h-11 items-center hover:underline">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ul>
            <li>
              <a href={site.social.github} className="inline-flex min-h-11 items-center hover:underline">
                GitHub
              </a>
            </li>
            <li>
              <a href={site.social.linkedin} className="inline-flex min-h-11 items-center hover:underline">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center hover:underline">
                {site.email}
              </a>
            </li>
          </ul>
        </div>

        <p className="meta mt-12 normal-case tracking-normal">
          © {new Date().getFullYear()} Rishi. Built with Next.js. Analytics cookies (Google Analytics,
          Microsoft Clarity) load only if you accept them. <CookieSettingsLink />
        </p>
      </div>
    </footer>
  );
}
