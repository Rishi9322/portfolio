import Image from "next/image";

/*
  Project cover: the real screenshot when there is one, otherwise a plain wash
  carrying the title so a missing image never leaves a hole in the layout.
*/
export function Cover({
  src,
  alt,
  title,
  sizes,
  priority,
  className = "aspect-16/10",
}: {
  src?: string;
  alt?: string;
  title: string;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-md border border-border bg-subtle ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt={alt ?? ""}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-top"
        />
      ) : (
        <span
          aria-hidden="true"
          className="display absolute inset-0 flex items-end p-5 text-4xl text-accent"
        >
          {title}
        </span>
      )}
    </div>
  );
}
