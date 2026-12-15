import Link from "next/link";
import { NavLinks } from "./NavLinks";
import { ResumeLink } from "./ResumeLink";

/*
  Recruiter Fast Lane — PRD §2 (P0):
  Work · Blog · About · Resume · Contact always visible from any page.
  No hamburger, no hidden navigation. On phones the logo and Resume share the
  first row and the links drop to a second row beneath them.
*/
export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="wrap flex flex-wrap items-center gap-x-6 gap-y-1 py-2.5">
        <Link href="/" className="display mr-auto text-[1.5rem] uppercase" aria-label="Made by Rishi, home">
          Made by Rishi<span className="text-accent">®</span>
        </Link>
        <nav
          aria-label="Primary"
          className="meta order-last -mx-1.5 flex w-full items-center overflow-x-auto md:order-none md:w-auto"
        >
          <NavLinks />
        </nav>
        <ResumeLink className="btn btn-solid px-4 py-2 text-sm">Resume</ResumeLink>
      </div>
    </header>
  );
}
