"use client";

import { useEffect, useSyncExternalStore } from "react";

/*
  Analytics consent gate.

  Nothing that sets a cookie runs until the visitor opts in. The GA tag is
  present from page load (so Google can verify the install) but starts under
  Consent Mode v2 with analytics_storage DENIED, writing no cookie; accepting
  sends the consent "update" that switches it on. Clarity has no equivalent, so
  it is not loaded at all until consent. The choice is remembered in
  localStorage (not a cookie, so the banner itself never sets one) and can be
  changed from the footer.

  Sentry is deliberately NOT gated here — it records errors, sets no tracking
  cookie, and is configured with sendDefaultPii: false.
*/

const STORAGE_KEY = "analytics-consent";
export const CONSENT_CHANGED_EVENT = "analytics-consent-change";

type Consent = "granted" | "denied" | null;

// Fallback when localStorage is blocked, so a choice still sticks for the visit.
let memoryConsent: Consent = null;

function readConsent(): Consent {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    return v === "granted" || v === "denied" ? v : null;
  } catch {
    return memoryConsent; // private mode / storage blocked
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(CONSENT_CHANGED_EVENT, onChange);
  window.addEventListener("storage", onChange); // other tabs
  return () => {
    window.removeEventListener(CONSENT_CHANGED_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** Lets the footer re-open the banner. */
export function openCookieSettings() {
  memoryConsent = null;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new Event(CONSENT_CHANGED_EVENT));
}

export function CookieConsent() {
  // `undefined` on the server and during hydration; avoids a flash of the banner.
  const consent = useSyncExternalStore<Consent | undefined>(
    subscribe,
    readConsent,
    () => undefined,
  );

  // Tell gtag the moment consent changes, both ways.
  useEffect(() => {
    if (consent === undefined) return;
    const gtag = (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag;
    if (!gtag) return;
    gtag("consent", "update", {
      analytics_storage: consent === "granted" ? "granted" : "denied",
    });
  }, [consent]);

  // Start Clarity only once consent is granted.
  useEffect(() => {
    if (consent !== "granted") return;
    const id = process.env.NEXT_PUBLIC_CLARITY_ID;
    if (!id || process.env.NODE_ENV !== "production") return;

    let cancelled = false;
    import("@microsoft/clarity")
      .then(({ default: Clarity }) => {
        if (cancelled) return;
        Clarity.init(id);
        // consentV2 mirrors the GA Consent Mode signal: analytics yes, ads no.
        // Calling it with no argument would grant BOTH, including ad storage.
        Clarity.consentV2({ ad_Storage: "denied", analytics_Storage: "granted" });
      })
      .catch((err) => console.error("[consent] Clarity init failed", err));
    return () => {
      cancelled = true;
    };
  }, [consent]);

  const choose = (value: Exclude<Consent, null>) => {
    memoryConsent = value;
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new Event(CONSENT_CHANGED_EVENT));
  };

  return (
    <>
      {consent === null && (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="cookie-consent-heading"
          className="fixed inset-x-0 bottom-0 z-50 border-t-2 border-foreground bg-background"
        >
          <div className="wrap flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p id="cookie-consent-heading" className="display text-2xl">
                Analytics cookies
              </p>
              <p className="mt-1 max-w-xl font-serif text-base text-muted">
                I use Google Analytics and Microsoft Clarity to see which work
                people actually read. No cookies are stored until you say yes,
                and I never sell or share the data.
              </p>
            </div>
            <div className="flex shrink-0 gap-3">
              <button
                type="button"
                onClick={() => choose("denied")}
                className="btn btn-line"
              >
                Decline
              </button>
              <button
                type="button"
                onClick={() => choose("granted")}
                className="btn btn-solid"
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
