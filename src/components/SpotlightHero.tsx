import Image from "next/image";

/*
  Hero backdrop: tilted rows of the latest screenshots sliding in opposite
  directions behind a fully visible name. No pointer tricks.
*/
type Item = { slug: string; title: string; image: string };

function letters(word: string, offset: number) {
  return [...word].map((c, i) => (
    <span key={i} className="letter inline-block" style={{ animationDelay: `${(offset + i) * 70}ms` }}>
      {c}
    </span>
  ));
}

export function SpotlightHero({ items }: { items: Item[] }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <h1 className="sr-only">Rishi Poddar</h1>

      <div aria-hidden="true" className="absolute -inset-[20%] flex -rotate-6 flex-col justify-center gap-4">
        {[0, 1, 2].map((row) => {
          const list = items.map((_, i) => items[(i + row) % items.length]);
          return (
            <div key={row} className="overflow-hidden">
              <div
                className="row-track flex w-max gap-4"
                style={{ animationDuration: `${42 + row * 9}s`, animationDirection: row % 2 ? "reverse" : "normal" }}
              >
                {[...list, ...list].map((it, i) => (
                  <div key={i} className="relative aspect-16/10 w-[62vw] shrink-0 overflow-hidden rounded-md sm:w-[34vw] lg:w-[24vw]">
                    <Image
                      src={it.image}
                      alt=""
                      fill
                      sizes="(min-width:1024px) 24vw, 62vw"
                      priority={row === 1 && i < 2}
                      className="object-cover object-top"
                    />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-background/72" />

      <div aria-hidden="true" className="wrap absolute inset-x-0 top-[13svh]">
        <p className="display select-none text-[clamp(4.5rem,min(32vw,31svh),21rem)] uppercase leading-[0.82] tracking-[-0.02em]">
          <span className="block">{letters("Rishi", 0)}</span>
          <span className="block pl-[6vw] text-accent">{letters("Poddar", 5)}</span>
        </p>
      </div>
    </div>
  );
}
