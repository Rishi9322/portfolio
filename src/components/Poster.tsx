import Image from "next/image";

/*
  The site's signature object: the launch poster that comes before the code.

  If a real poster image is supplied (`src`, from a project's `poster`
  frontmatter) it is shown as-is. Otherwise a typographic poster is composed
  from the project's own data — title, year, status, stack — in one of three
  layouts. Everything sizes off the poster's own width (container units), so
  the same poster works at 120px or 480px.
*/

const VARIANTS = ["stack", "spine", "initial"] as const;
type Variant = (typeof VARIANTS)[number];

// Stable per title, so a project wears the same poster on every page.
function variantFor(title: string): Variant {
  const sum = [...title].reduce((n, ch) => n + ch.charCodeAt(0), 0);
  return VARIANTS[sum % VARIANTS.length];
}

export function Poster({
  title,
  tags = [],
  year,
  status,
  src,
  alt,
  sizes = "20vw",
  className = "",
}: {
  title: string;
  tags?: string[];
  year?: string;
  status?: string;
  src?: string;
  alt?: string;
  sizes?: string;
  className?: string;
}) {
  const base = `relative aspect-3/4 overflow-hidden rounded-sm ${className}`;

  if (src) {
    return (
      <div className={`${base} border border-border bg-subtle`}>
        <Image src={src} alt={alt ?? `${title} launch poster`} fill sizes={sizes} className="object-cover" />
      </div>
    );
  }

  const words = title.split(/\s*\/\s*|\s+/).filter(Boolean);
  const longest = Math.max(...words.map((w) => w.length));
  const variant = variantFor(title);
  const meta = [year, status].filter(Boolean);

  const tone =
    variant === "stack"
      ? "bg-accent text-background"
      : variant === "spine"
        ? "bg-foreground text-background"
        : "border-2 border-foreground bg-background text-accent";

  return (
    <div
      role="img"
      aria-label={`${title} launch poster`}
      className={`${base} ${tone}`}
      style={{ containerType: "inline-size" }}
    >
      {/* Year and status run across the top of every poster. */}
      <div
        className="absolute inset-x-[7cqw] top-[6cqw] z-10 flex justify-between font-semibold"
        style={{ fontSize: "5cqw" }}
      >
        {meta.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>

      {variant === "stack" && (
        <div className="display absolute inset-x-[7cqw] bottom-[17cqw]" style={{ fontSize: `${Math.min(26, 84 / (longest * 0.4))}cqw` }}>
          {words.map((w) => (
            <span key={w} className="block">
              {w}
            </span>
          ))}
        </div>
      )}

      {variant === "spine" && (
        <div
          className="display absolute bottom-[17cqw] left-[7cqw] top-[16cqw] flex gap-[1cqw]"
          style={{
            writingMode: "vertical-rl",
            transform: "rotate(180deg)",
            fontSize: `${Math.min(28, 108 / (longest * 0.4))}cqw`,
            lineHeight: 0.9,
          }}
        >
          {words.map((w) => (
            <span key={w}>{w}</span>
          ))}
        </div>
      )}

      {variant === "initial" && (
        <>
          <span
            aria-hidden="true"
            className="display absolute -bottom-[14cqw] -right-[6cqw] text-accent/90"
            style={{ fontSize: "112cqw", lineHeight: 0.8 }}
          >
            {words[0][0]}
          </span>
          <div
            className="display absolute inset-x-[7cqw] top-[16cqw] text-foreground"
            style={{ fontSize: `${Math.min(18, 70 / (longest * 0.4))}cqw` }}
          >
            {words.map((w) => (
              <span key={w} className="block">
                {w}
              </span>
            ))}
          </div>
        </>
      )}

      {tags.length > 0 && (
        <p
          className="absolute inset-x-[7cqw] bottom-[6cqw] z-10 border-t-2 border-current pt-[2.5cqw] font-semibold"
          style={{ fontSize: "4.6cqw" }}
        >
          {tags.slice(0, 3).join(", ")}
        </p>
      )}
    </div>
  );
}
