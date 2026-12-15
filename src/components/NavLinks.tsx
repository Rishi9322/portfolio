"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/lib/site";

export function NavLinks() {
  const pathname = usePathname();
  return nav.map((item) => {
    const active =
      pathname === item.href || pathname.startsWith(`${item.href}/`);
    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={active ? "page" : undefined}
        className={`group relative flex min-h-11 shrink-0 items-center gap-1.5 px-2 sm:px-2.5 transition-colors hover:text-accent ${
          active ? "text-accent" : "text-foreground/80"
        }`}
      >
        <span
          aria-hidden="true"
          className={`hidden size-1.5 rounded-full bg-accent transition-transform sm:block ${
            active ? "scale-100" : "scale-0 group-hover:scale-100"
          }`}
        />
        {item.label}
      </Link>
    );
  });
}
