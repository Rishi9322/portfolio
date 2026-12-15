/* Shared page opener: oversized uppercase title, a rule, one intro line. */
export function PageHead({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <header className="border-b border-border pb-10">
      <h1 className="display text-[clamp(4rem,14vw,12rem)] uppercase leading-[0.85]">
        {title}
        <span className="text-accent">.</span>
      </h1>
      {children && (
        <p className="mt-6 max-w-2xl font-serif text-xl text-muted">{children}</p>
      )}
    </header>
  );
}
