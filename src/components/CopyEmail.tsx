"use client";

import { useState } from "react";

/* The email address, set huge. Click copies it; the mailto link stays for people who want their mail app. */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };
  return (
    <div>
      <button
        type="button"
        onClick={copy}
        className="display group block max-w-full break-all text-left text-[clamp(1.75rem,5.6vw,5.5rem)] leading-[1] transition-colors hover:text-accent"
        aria-label={`Copy email address ${email}`}
      >
        {email}
        <span aria-hidden="true" className="ml-3 inline-block text-accent transition-transform group-hover:-translate-y-1">
          ⧉
        </span>
      </button>
      <p className="meta mt-3 flex flex-wrap items-center gap-x-5 text-muted" role="status">
        <span className="text-accent">{copied ? "Copied to clipboard" : "Click to copy"}</span>
        <a href={`mailto:${email}`} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-foreground hover:underline">
          or open your mail app
        </a>
      </p>
    </div>
  );
}
