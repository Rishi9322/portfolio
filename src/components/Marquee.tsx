/* Endless word strip. Duplicated once so the -50% loop is seamless; the copy is hidden from assistive tech. */
export function Marquee({ words }: { words: string[] }) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {words.map((w, i) => (
        <li key={`${w}-${i}`} className="flex items-center">
          <span
            className={`display px-8 text-[clamp(2.5rem,7vw,6rem)] uppercase ${
              i % 2 ? "outline-type" : ""
            }`}
          >
            {w}
          </span>
          <span aria-hidden="true" className="text-3xl text-accent">
            ✺
          </span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee overflow-hidden border-y border-border py-5">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
