import type { Metadata } from "next";
import { ConnectForm } from "@/components/ConnectForm";
import { CopyEmail } from "@/components/CopyEmail";
import { site, booking } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Rishi — hiring, freelance projects, collaborations, or just to say hi.",
};

export default function ContactPage() {
  return (
    <div className="wrap pb-24 pt-14">
      <header>
        <p className="meta text-accent">Contact</p>
        <h1 className="display mt-4 text-[clamp(4rem,15vw,15rem)] uppercase leading-[0.82]">
          Let&rsquo;s <span className="aside normal-case text-accent">talk</span>
        </h1>
        <p className="mt-8 max-w-2xl font-serif text-xl text-muted sm:text-2xl">
          Hiring, a project, a collaboration, or just a hello — all welcome. I reply within 48
          hours. Write below, or skip the back-and-forth and put time straight on my calendar.
        </p>
        <div className="mt-12 border-y border-border py-10">
          <CopyEmail email={site.email} />
        </div>
      </header>

      <div className="mt-16 grid gap-16 lg:grid-cols-12">
        <section aria-labelledby="write" className="lg:col-span-7">
          <h2 id="write" className="display text-[clamp(2.25rem,5vw,4rem)] uppercase">
            Write <span className="aside normal-case">to me</span>
          </h2>
          <div className="mt-8 max-w-xl">
            <ConnectForm />
          </div>
        </section>

        {/* Never trap people in a form — PRD §5.6 */}
        <aside className="flex flex-col gap-14 lg:col-span-4 lg:col-start-9">
          <section aria-labelledby="book">
            <h2 id="book" className="display text-[clamp(2.25rem,5vw,4rem)] uppercase">
              Book <span className="aside normal-case">a slot</span>
            </h2>
            <p className="mt-4 font-serif text-lg text-muted">
              Pick a time — you get a confirmation by email straight away.
            </p>
            <ul className="mt-6 flex flex-col gap-4">
              {booking.options.map((slot) => (
                <li key={slot.url}>
                  <a
                    href={slot.url}
                    target="_blank"
                    rel="noreferrer"
                    className="card-lift group block rounded-md border border-border p-5 transition-colors hover:border-accent hover:bg-subtle"
                  >
                    <span className="flex items-baseline justify-between gap-3">
                      <span className="display text-3xl uppercase group-hover:text-accent">
                        {slot.label}
                      </span>
                      <span className="meta text-accent">{slot.minutes} min</span>
                    </span>
                    <span className="mt-2 block font-serif text-base text-muted">{slot.note}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="elsewhere">
            <h2 id="elsewhere" className="meta text-muted">
              Elsewhere
            </h2>
            <ul className="mt-3 divide-y divide-border border-y border-border">
              {[
                ["LinkedIn", site.social.linkedin, "/in/rishi-poddar"],
                ["GitHub", site.social.github, "@Rishi9322"],
              ].map(([label, href, handle]) => (
                <li key={label}>
                  <a href={href} className="group flex min-h-14 items-center justify-between gap-4 hover:text-accent">
                    <span className="text-lg font-semibold">{label}</span>
                    <span className="meta text-muted group-hover:text-accent">{handle} ↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </div>
  );
}
