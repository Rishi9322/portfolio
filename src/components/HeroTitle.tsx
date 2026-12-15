/*
  The one orchestrated moment — PRD §5.1. Each line of the headline rises out
  of its own mask, top to bottom, once, on load. Pure CSS (see .rise), so the
  text is never held hostage by JavaScript; reduced-motion users get it static.
*/
export function HeroTitle({ lines }: { lines: string[] }) {
  return (
    <h1 className="display text-[clamp(3rem,10.5vw,8.5rem)]">
      {lines.map((line, i) => (
        <span key={line} className="my-[-0.05em] block overflow-hidden py-[0.05em]">
          <span
            className="rise block"
            style={{ "--i": i } as React.CSSProperties}
          >
            {line}
          </span>
        </span>
      ))}
    </h1>
  );
}
