import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[70svh] flex-col justify-center pb-24 pt-14">
      <p className="meta text-accent">Error 404</p>
      <h1 className="display mt-4 text-[clamp(5rem,26vw,24rem)] uppercase leading-[0.8]">
        Lost<span className="aside normal-case text-accent">?</span>
      </h1>
      <p className="mt-8 max-w-xl font-serif text-xl text-muted sm:text-2xl">
        That page doesn&rsquo;t exist, or it moved. The work is easier to find than this page was.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-solid">
          Back home
        </Link>
        <Link href="/work" className="btn btn-line">
          See the work
        </Link>
      </div>
    </div>
  );
}
