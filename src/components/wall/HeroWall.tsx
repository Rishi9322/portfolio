"use client";

import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { WallItem } from "./WallScene";

/* three.js loads only in the browser. Cards open their case study; a plain link list backs it for keyboards and screen readers. */
const Scene = dynamic(() => import("./WallScene").then((m) => m.WallScene), { ssr: false });

export function HeroWall({ items }: { items: WallItem[] }) {
  const router = useRouter();
  return (
    <>
      <div aria-hidden="true" className="absolute inset-0 hidden lg:block">
        <Scene items={items} onOpen={(slug) => router.push(`/work/${slug}`)} />
      </div>
      <ul className="sr-only" aria-label="Featured case studies">
        {items.map((it) => (
          <li key={it.slug}>
            <Link href={`/work/${it.slug}`}>{it.title}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}
